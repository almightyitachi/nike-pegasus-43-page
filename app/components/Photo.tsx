"use client";

import { useState } from "react";

const SHOTS = ["Side", "Top", "Sole", "Heel", "Pair", "On foot"];

export default function Photo() {
  const [index, setIndex] = useState(0);

  return (
    <section className="photo" aria-label="Product photos">
      <div
        className="track"
        tabIndex={0}
        onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
      >
        {SHOTS.map((shot, i) => (
          <div className="slide" key={shot} data-testid={i === 0 ? "main-photo" : undefined}>
            <strong>PHOTO PLACEHOLDER</strong>
            <span>{shot} view</span>
          </div>
        ))}
      </div>
      <div className="dots" aria-hidden="true">
        {SHOTS.map((shot, i) => (
          <span key={shot} className={i === index ? "on" : undefined} />
        ))}
      </div>
    </section>
  );
}
