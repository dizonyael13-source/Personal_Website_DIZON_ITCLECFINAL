"use client";
import { useEffect, useState } from "react";

export default function QuickModal({ profile }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button type="button" className="btn" onClick={() => setOpen(true)}>
        Quick snapshot
      </button>

      {open && (
        <div className="modal-backdrop" onClick={() => setOpen(false)}>
          <div
            className="modal-box"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-head">
              <h3 id="modal-title">{profile.name}</h3>
              <button
                type="button"
                className="modal-close"
                aria-label="Close modal"
                onClick={() => setOpen(false)}
              >
                ✕
              </button>
            </div>
            <p className="modal-sub">{profile.role} · {profile.school}</p>
            <ul className="modal-list">
              <li><strong>Location:</strong> {profile.location}</li>
              <li><strong>Core Stack:</strong> HTML5, CSS3, JavaScript, React / Next.js, C#</li>
              <li><strong>Status:</strong> {profile.status}</li>
            </ul>
            <div className="modal-actions">
              <a href="#contact" className="btn primary" onClick={() => setOpen(false)}>
                Message me
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
