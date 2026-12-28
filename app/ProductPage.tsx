"use client";

import { useRef, useState } from "react";
import type { Bag, SizeRecord, Unit } from "@/lib/types";
import AddToBag from "./components/AddToBag";
import Photo from "./components/Photo";
import SizePicker from "./components/SizePicker";
import Tabs from "./components/Tabs";
import TitleBlock from "./components/TitleBlock";

export default function ProductPage({ sizes, isNew }: { sizes: SizeRecord[]; isNew: boolean }) {
  const [selectedSku, setSelectedSku] = useState<string | null>(null);
  const [unit, setUnit] = useState<Unit>("men");
  const [bag, setBag] = useState<Bag>({});
  const [needsSize, setNeedsSize] = useState(false);
  const [added, setAdded] = useState(false);
  const sizesRef = useRef<HTMLElement>(null);

  const product = sizes[0];
  // A size that has sold out since it was picked no longer counts as selected.
  const selected = sizes.find((s) => s.sku === selectedSku && s.stock_status !== "sold_out") ?? null;
  const bagCount = Object.values(bag).reduce((total, qty) => total + qty, 0);

  function select(sku: string) {
    setSelectedSku(sku);
    setNeedsSize(false);
    setAdded(false);
  }

  function addToBag() {
    if (!selected) {
      setNeedsSize(true);
      sizesRef.current?.scrollIntoView({ block: "center" });
      return;
    }
    setBag((current) => ({
      ...current,
      [selected.sku]: Math.min((current[selected.sku] ?? 0) + 1, selected.stock_quantity),
    }));
    setAdded(true);
  }

  return (
    <main className="page">
      <header className="header">
        <button type="button" className="icon" aria-label="Back">
          ←
        </button>
        <span className="bag" aria-live="polite" data-bag={JSON.stringify(bag)}>
          Bag ({bagCount})
        </span>
      </header>
      <Photo />
      <TitleBlock product={product} isNew={isNew} />
      <SizePicker
        ref={sizesRef}
        sizes={sizes}
        unit={unit}
        onUnitChange={setUnit}
        selected={selected}
        onSelect={select}
        needsSize={needsSize}
      />
      <Tabs styleCode={product.style_code} />
      <AddToBag
        soldOut={sizes.every((s) => s.stock_status === "sold_out")}
        maxed={selected !== null && (bag[selected.sku] ?? 0) >= selected.stock_quantity}
        added={added}
        onAdd={addToBag}
      />
    </main>
  );
}
