import { readFile } from "node:fs/promises";
import path from "node:path";
import type { SizeRecord } from "./types";

const DATA_FILE = path.join(process.cwd(), "data", "stock.json");
const STATUSES = ["in_stock", "low_stock", "sold_out"];
const TEXT_FIELDS = ["sku", "style_code", "product_name", "colorway", "size_label", "size_eu", "launch_date"];
const NUMBER_FIELDS = ["price", "size_us_men", "size_us_women", "display_order", "stock_quantity"];
const NEW_BADGE_DAYS = 30;

function isSizeRecord(value: unknown): value is SizeRecord {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return (
    TEXT_FIELDS.every((key) => typeof record[key] === "string") &&
    NUMBER_FIELDS.every((key) => Number.isFinite(record[key])) &&
    STATUSES.includes(record.stock_status as string)
  );
}

export async function loadSizes(): Promise<SizeRecord[]> {
  const parsed: unknown = JSON.parse(await readFile(DATA_FILE, "utf8"));
  if (!Array.isArray(parsed) || parsed.length === 0 || !parsed.every(isSizeRecord)) {
    throw new Error("Stock data is missing or has an unexpected shape");
  }
  return [...parsed].sort((a, b) => a.display_order - b.display_order);
}

export function isNewRelease(launchDate: string, now = Date.now()): boolean {
  const days = (now - Date.parse(launchDate)) / 86_400_000;
  return days >= 0 && days <= NEW_BADGE_DAYS;
}
