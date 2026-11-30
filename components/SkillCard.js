"use client";
import { useState } from "react";

// Hover (mouse) or tap (phone) to open the detail.
export default function SkillCard({ tag, name, detail, delay = 0 }) {
  const [open, setOpen] = useState(false);
  return (
    <button
      type="button"
      className="skill tilt"
      data-tilt
      data-reveal
      style={{ "--d": `${delay}ms` }}
      aria-expanded={open}
      onClick={() => setOpen((o) => !o)}
    >
      <span className="badge" aria-hidden="true">{tag}</span>
      <span className="skill-main">
        <strong>{name}</strong>
        <span className="detail"><span>{detail}</span></span>
      </span>
    </button>
  );
}
