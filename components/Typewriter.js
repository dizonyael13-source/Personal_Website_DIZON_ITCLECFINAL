"use client";
import { useEffect, useState } from "react";

export default function Typewriter({ words }) {
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let w = 0, i = words[0].length, deleting = true, t;
    const tick = () => {
      const word = words[w];
      if (!deleting) {
        i++;
        setText(word.slice(0, i));
        if (i === word.length) { deleting = true; t = setTimeout(tick, 1700); return; }
        t = setTimeout(tick, 85);
      } else {
        i--;
        setText(word.slice(0, i));
        if (i === 0) { deleting = false; w = (w + 1) % words.length; t = setTimeout(tick, 300); return; }
        t = setTimeout(tick, 45);
      }
    };
    t = setTimeout(tick, 1800);
    return () => clearTimeout(t);
  }, [words]);

  return (
    <>
      <span aria-hidden="true" className="typed-text">{text}</span>
      <span aria-hidden="true" className="caret" />
      <span className="sr-only">{words.join(", ")}</span>
    </>
  );
}
