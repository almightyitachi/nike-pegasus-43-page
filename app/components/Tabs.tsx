"use client";

import { useState, type KeyboardEvent } from "react";

const TABS = ["Details", "Reviews"] as const;

export default function Tabs({ styleCode }: { styleCode: string }) {
  const [active, setActive] = useState<(typeof TABS)[number]>("Details");

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const next = active === "Details" ? "Reviews" : "Details";
    setActive(next);
    event.currentTarget.querySelector<HTMLButtonElement>(`#tab-${next}`)?.focus();
  }

  return (
    <section className="tabs">
      <div role="tablist" aria-label="Product information" onKeyDown={onKeyDown}>
        {TABS.map((tab) => (
          <button
            key={tab}
            id={`tab-${tab}`}
            type="button"
            role="tab"
            aria-selected={active === tab}
            aria-controls={`panel-${tab}`}
            tabIndex={active === tab ? 0 : -1}
            onClick={() => setActive(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div role="tabpanel" id="panel-Details" aria-labelledby="tab-Details" hidden={active !== "Details"}>
        <p className="placeholder">[PLACEHOLDER: product description]</p>
        <p className="placeholder">[PLACEHOLDER: key features]</p>
        <p>Style: {styleCode}</p>
        <p className="placeholder">[PLACEHOLDER: shipping and returns]</p>
      </div>
      <div role="tabpanel" id="panel-Reviews" aria-labelledby="tab-Reviews" hidden={active !== "Reviews"}>
        <p>No reviews yet</p>
      </div>
    </section>
  );
}
