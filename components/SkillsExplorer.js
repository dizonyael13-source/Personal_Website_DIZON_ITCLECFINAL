"use client";
import { useMemo, useState } from "react";
import SkillCard from "./SkillCard";

export default function SkillsExplorer({ items }) {
  const [cat, setCat] = useState("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(items.map((i) => i.category)))],
    [items]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchCat = cat === "All" || item.category === cat;
      const matchQ =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.detail.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [items, cat, query]);

  return (
    <div className="skills-explorer">
      <div className="filter-bar" data-reveal>
        <div className="filter-pills" role="group" aria-label="Filter skills by category">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              className={`pill-btn ${cat === c ? "active" : ""}`}
              onClick={() => setCat(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <input
          type="search"
          className="skill-search"
          placeholder="Search skills (e.g. C#, CSS, Git)..."
          aria-label="Search skills"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <p className="empty-state">No matching skills found for &ldquo;{query}&rdquo;.</p>
      ) : (
        <div className="skills-grid">
          {filtered.map((it, i) => (
            <SkillCard key={it.name} {...it} delay={i * 55} />
          ))}
        </div>
      )}
    </div>
  );
}
