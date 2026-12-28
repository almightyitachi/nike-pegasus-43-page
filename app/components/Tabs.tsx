"use client";

import { useState, type KeyboardEvent } from "react";

const TABS = ["Details", "Reviews"] as const;

// Our own wording of the features listed for Nike Pegasus Premium (HQ2592-110) on nike.in.
const FEATURES = [
  ["Engineered mesh upper", "Light and breathable, while holding the foot in place."],
  ["ZoomX foam", "Full-length layer under the foot that gives back energy with each stride."],
  ["Air Zoom unit", "Full-length unit that adds spring for faster miles."],
  ["ReactX foam base", "Bottom layer for a smooth, balanced ride. Nike rates it 13% more responsive than earlier React foam."],
  ["Waffle-pattern outsole", "Hard-wearing rubber for grip."],
];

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
        <p>Style: {styleCode}</p>
        <p className="note">
          Reference content from the Nike Pegasus Premium page on nike.in. Pegasus 43 details are not confirmed.
        </p>
        <p>
          A road running shoe built for a springy, fast ride, with three layers of cushioning under a light,
          breathable upper.
        </p>
        <h3>Features</h3>
        <ul>
          {FEATURES.map(([name, text]) => (
            <li key={name}>
              <strong>{name}.</strong> {text}
            </li>
          ))}
        </ul>
        <h3>Specifications</h3>
        <ul>
          <li>Weight: about 325 g (men&apos;s UK 9)</li>
          <li>Heel-to-toe drop: 10 mm</li>
          <li>Not for use as personal protective equipment</li>
        </ul>
        <h3>Delivery and returns</h3>
        <p>
          The nike.in page lists free delivery and a 14-day window for returns and size exchanges. Terms for this
          page are not confirmed.
        </p>
      </div>
      <div role="tabpanel" id="panel-Reviews" aria-labelledby="tab-Reviews" hidden={active !== "Reviews"}>
        <p>No reviews yet</p>
        <p className="note">
          The Nike Pegasus Premium page used as reference showed no customer reviews on 28 December 2026.
        </p>
      </div>
    </section>
  );
}
