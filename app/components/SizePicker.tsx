import type { KeyboardEvent, Ref } from "react";
import type { SizeRecord, Unit } from "@/lib/types";

const UNITS: { id: Unit; label: string }[] = [
  { id: "men", label: "US M" },
  { id: "women", label: "US W" },
  { id: "eu", label: "EU" },
];

function buttonText(size: SizeRecord, unit: Unit): string {
  if (unit === "eu") return size.size_eu;
  return String(unit === "men" ? size.size_us_men : size.size_us_women);
}

function spokenName(size: SizeRecord): string {
  const base = `Men's ${size.size_us_men}, women's ${size.size_us_women}, EU ${size.size_eu}`;
  if (size.stock_status === "sold_out") return `${base}, sold out, unavailable`;
  if (size.stock_status === "low_stock") return `${base}, low stock, ${size.stock_quantity} left`;
  return base;
}

type Props = {
  ref: Ref<HTMLElement>;
  sizes: SizeRecord[];
  unit: Unit;
  onUnitChange: (unit: Unit) => void;
  selected: SizeRecord | null;
  onSelect: (sku: string) => void;
  needsSize: boolean;
};

export default function SizePicker({ ref, sizes, unit, onUnitChange, selected, onSelect, needsSize }: Props) {
  const available = sizes.filter((s) => s.stock_status !== "sold_out");
  // Only one button in the group is in the tab order.
  const tabStop = selected?.sku ?? available[0]?.sku;

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const from = available.findIndex((s) => s.sku === (event.target as HTMLElement).dataset.sku);
    const next = available[(from + step + available.length) % available.length];
    onSelect(next.sku);
    event.currentTarget.querySelector<HTMLButtonElement>(`[data-sku="${next.sku}"]`)?.focus();
  }

  return (
    <section ref={ref} className={needsSize ? "sizes error" : "sizes"}>
      <div className="sizes-head">
        <h2 id="size-heading">Select size</h2>
        <div className="units" role="group" aria-label="Size unit">
          {UNITS.map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={unit === id} onClick={() => onUnitChange(id)}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid" data-testid="size-grid" role="radiogroup" aria-labelledby="size-heading" onKeyDown={onKeyDown}>
        {sizes.map((size) => (
          <button
            key={size.sku}
            type="button"
            role="radio"
            className={`size ${size.stock_status}`}
            data-sku={size.sku}
            data-testid={size.stock_status === "sold_out" ? "size-button-sold-out" : "size-button"}
            aria-checked={selected?.sku === size.sku}
            aria-label={spokenName(size)}
            disabled={size.stock_status === "sold_out"}
            tabIndex={size.sku === tabStop ? 0 : -1}
            onClick={() => onSelect(size.sku)}
          >
            {buttonText(size, unit)}
          </button>
        ))}
      </div>

      <div className="status" aria-live="polite">
        {needsSize && <p className="warn">Select a size</p>}
        {selected && (
          <p>
            Selected: {selected.size_label} (EU {selected.size_eu})
          </p>
        )}
        {selected?.stock_status === "low_stock" && <p className="warn">Only {selected.stock_quantity} left</p>}
      </div>
    </section>
  );
}
