"use client";
import { useState } from "react";

export default function EducationAccordion({ items }) {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <ol className="timeline">
      {items.map((e, i) => {
        const isOpen = openIdx === i;
        return (
          <li
            key={e.school}
            className={`${e.current ? "current" : ""} ${isOpen ? "expanded" : ""}`}
            data-reveal
            style={{ "--d": `${i * 90}ms` }}
          >
            <button
              type="button"
              className="tl-trigger"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? -1 : i)}
            >
              <div>
                <span className="period">{e.period}</span>
                <h3>{e.school}</h3>
                <p className="level">{e.detail}</p>
              </div>
              <span className="tl-icon" aria-hidden="true">{isOpen ? "−" : "+"}</span>
            </button>

            <div className="tl-panel">
              <div>
                <ul className="tl-highlights">
                  {e.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
