"use client";

import Image from "next/image";
import { useState } from "react";

// Nike Pegasus Premium (HQ2592-110) photos from nike.in, saved in public/shoes.
const SHOTS = [1, 2, 3, 4, 5, 6, 7, 8, 9];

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
            <Image
              src={`/shoes/${shot}.jpg`}
              alt={`Nike Pegasus running shoe, photo ${shot} of ${SHOTS.length}`}
              width={375}
              height={375}
              sizes="375px"
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "auto"}
            />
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
