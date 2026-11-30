"use client";
import { useState } from "react";

export default function AboutShowcase({ tabs, hobbies }) {
  const [tab, setTab] = useState(tabs[0].id);
  const [slide, setSlide] = useState(0);

  const activeTab = tabs.find((t) => t.id === tab) || tabs[0];
  const prev = () => setSlide((s) => (s - 1 + hobbies.length) % hobbies.length);
  const next = () => setSlide((s) => (s + 1) % hobbies.length);

  return (
    <div className="about-grid">
      <div className="about-card" data-reveal>
        <div className="tablist" role="tablist" aria-label="About sections">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              className={`tab-btn ${tab === t.id ? "active" : ""}`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="tab-body" role="tabpanel" key={activeTab.id}>
          {activeTab.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>

      <div className="hobby-slider" data-reveal style={{ "--d": "120ms" }}>
        <div className="slider-head">
          <h3>Interests &amp; Hobbies</h3>
          <div className="slider-controls">
            <button type="button" onClick={prev} aria-label="Previous hobby">←</button>
            <button type="button" onClick={next} aria-label="Next hobby">→</button>
          </div>
        </div>

        <div className="slide-viewport">
          <article className="slide-card" key={hobbies[slide].title}>
            <span className="badge">{hobbies[slide].tag}</span>
            <h4>{hobbies[slide].title}</h4>
            <p>{hobbies[slide].desc}</p>
          </article>
        </div>

        <div className="slider-dots" role="tablist" aria-label="Hobby slides">
          {hobbies.map((h, i) => (
            <button
              key={h.title}
              type="button"
              aria-label={`Show ${h.title}`}
              aria-current={slide === i}
              className={slide === i ? "active" : ""}
              onClick={() => setSlide(i)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
