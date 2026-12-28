// Mobile Lighthouse check against speed-budget.json.
// Settings match the Web Platform Slow 4G Mobile Check Profile.
// Needs the app running and Google Chrome installed.
// Usage: npm run test:lighthouse      (defaults to http://localhost:3100)
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";

const url = process.env.URL ?? "http://localhost:3100";
const budget = JSON.parse(readFileSync(new URL("../speed-budget.json", import.meta.url), "utf8"));
const RUNS = 3;
mkdirSync("lighthouse-reports", { recursive: true });

const results = [];
for (let run = 1; run <= RUNS; run++) {
  const file = `lighthouse-reports/run${run}.json`;
  execFileSync(
    "npx",
    [
      "--yes",
      "lighthouse@13.9.1",
      url,
      "--config-path=test/lighthouse.config.mjs",
      "--output=json",
      `--output-path=${file}`,
      "--chrome-flags=--headless=new",
      "--quiet",
    ],
    { stdio: "inherit" },
  );
  const report = JSON.parse(readFileSync(file, "utf8"));
  const result = {
    score: Math.round(report.categories.performance.score * 100),
    lcp: Math.round(report.audits["largest-contentful-paint"].numericValue),
    cls: report.audits["cumulative-layout-shift"].numericValue,
    tbt: Math.round(report.audits["total-blocking-time"].numericValue),
  };
  console.log(`run ${run}: score ${result.score}, LCP ${result.lcp} ms, CLS ${result.cls}, TBT ${result.tbt} ms`);
  results.push(result);
}

const score = results.map((r) => r.score).sort((a, b) => a - b)[Math.floor(RUNS / 2)];
const shift = Math.max(...results.map((r) => r.cls));
const checks = [
  [score >= budget.performance_score_min, `median performance score ${score} (needs ${budget.performance_score_min})`],
  [shift === 0, `largest layout shift score ${shift} (needs 0)`],
];
for (const [ok, text] of checks) console.log(`${ok ? "PASS" : "FAIL"}  ${text}`);
process.exit(checks.every(([ok]) => ok) ? 0 : 1);
