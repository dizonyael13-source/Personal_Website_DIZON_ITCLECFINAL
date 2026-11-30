"use client";
import { useEffect, useState } from "react";

export default function Navbar({ links }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="topbar">
      <nav className="nav" aria-label="Main">
        <a href="#home" className="brand" onClick={() => setOpen(false)}>
          Yael<span>.</span>
        </a>

        <ul className="nav-desktop">
          {links.map(([t, h]) => (
            <li key={h}><a href={h}>{t}</a></li>
          ))}
        </ul>

        <button
          type="button"
          className="burger"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Toggle navigation menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className={open ? "open" : ""} />
        </button>
      </nav>

      <div id="mobile-menu" className={`drawer ${open ? "open" : ""}`}>
        <ul>
          {links.map(([t, h]) => (
            <li key={h}>
              <a href={h} onClick={() => setOpen(false)}>{t}</a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
