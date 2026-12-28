// Checks that fonts and price text cannot move the size grid,
// and that every size button meets size_button_min_px in speed-budget.json.
// Needs the app running and Google Chrome installed (set CHROME to override the path).
// Usage: npm run test:grid            (defaults to http://localhost:3100)
//        URL=http://localhost:3000 npm run test:grid
import { spawn } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const URL_UNDER_TEST = process.env.URL ?? "http://localhost:3100";
const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const budget = JSON.parse(readFileSync(new URL("../speed-budget.json", import.meta.url), "utf8"));
const profile = mkdtempSync(path.join(tmpdir(), "grid-test-"));
const chrome = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "about:blank"]);

const endpoint = await new Promise((resolve, reject) => {
  chrome.on("error", reject);
  chrome.stderr.on("data", (chunk) => {
    const match = String(chunk).match(/ws:\/\/[^\s]+/);
    if (match) resolve(match[0]);
  });
});

const socket = new WebSocket(endpoint);
await new Promise((resolve) => (socket.onopen = resolve));
const pending = new Map();
let id = 0;
socket.onmessage = ({ data }) => {
  const message = JSON.parse(data);
  pending.get(message.id)?.(message);
};
function send(method, params = {}, sessionId) {
  return new Promise((resolve, reject) => {
    pending.set(++id, (m) => (m.error ? reject(new Error(m.error.message)) : resolve(m.result)));
    socket.send(JSON.stringify({ id, method, params, sessionId }));
  });
}

let failed = 0;
try {
  const { targetId } = await send("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
  await send("Emulation.setDeviceMetricsOverride", { width: 375, height: 812, deviceScaleFactor: 3, mobile: true }, sessionId);
  await send("Page.enable", {}, sessionId);
  await send("Page.navigate", { url: URL_UNDER_TEST }, sessionId);

  const evaluate = async (expression) =>
    (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true }, sessionId)).result.value;

  const ready = await evaluate(`new Promise((done) => {
    const wait = () => document.readyState === "complete" && document.querySelector(".grid")
      ? done(true) : setTimeout(wait, 50);
    setTimeout(() => done(false), 10000);
    wait();
  })`);
  if (!ready) throw new Error(`Size grid not found at ${URL_UNDER_TEST}`);

  const gridTop = () => evaluate(`document.querySelector(".grid").getBoundingClientRect().top + scrollY`);
  const start = await gridTop();

  const smallest = await evaluate(`Math.min(...[...document.querySelectorAll('[data-testid^="size-button"]')]
    .map((el) => el.getBoundingClientRect()).map((r) => Math.min(r.width, r.height)))`);
  const bigEnough = Number.isFinite(smallest) && smallest >= budget.size_button_min_px;
  if (!bigEnough) failed++;
  console.log(`${bigEnough ? "PASS" : "FAIL"}  smallest size button: ${smallest}px (needs ${budget.size_button_min_px}px)`);

  const cases = {
    "title and price in a serif font": `for (const el of document.querySelectorAll(".title, .title *")) el.style.fontFamily = "Times New Roman"`,
    "title and price in a wide monospace font": `for (const el of document.querySelectorAll(".title, .title *")) el.style.fontFamily = "Courier New"`,
    "very long price text": `document.querySelector(".price").textContent = "$1,140.00 was $1,400.00, members save $260.00 today"`,
  };

  for (const [name, change] of Object.entries(cases)) {
    await evaluate(change);
    const top = await gridTop();
    const ok = Math.abs(top - start) <= budget.size_grid_shift_px_max;
    if (!ok) failed++;
    console.log(`${ok ? "PASS" : "FAIL"}  ${name}: grid moved ${(top - start).toFixed(2)}px`);
  }
} finally {
  socket.close();
  chrome.kill();
  await new Promise((resolve) => chrome.on("exit", resolve));
  rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
}
process.exit(failed ? 1 : 0);
