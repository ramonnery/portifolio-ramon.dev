"use client";

import { memo } from "react";

const EMBERS = [
  { left: "12%", bottom: "14%", size: 4, duration: "10s", delay: "0s" },
  { left: "28%", bottom: "8%", size: 3, duration: "12s", delay: "2.4s" },
  { left: "54%", bottom: "18%", size: 5, duration: "11s", delay: "1.1s" },
  { left: "73%", bottom: "10%", size: 3, duration: "9.5s", delay: "3.6s" },
  { left: "86%", bottom: "22%", size: 4, duration: "13s", delay: "0.7s" },
  { left: "41%", bottom: "6%", size: 2, duration: "8.5s", delay: "4.2s" },
];

export const AmbientEmbers = memo(function AmbientEmbers() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {EMBERS.map((ember, idx) => (
        <span
          key={idx}
          className="ember-particle absolute rounded-[1px] bg-ember-bright blur-[1px]"
          style={
            {
              left: ember.left,
              bottom: ember.bottom,
              width: `${ember.size}px`,
              height: `${ember.size}px`,
              "--drift-duration": ember.duration,
              "--drift-delay": ember.delay,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
});
