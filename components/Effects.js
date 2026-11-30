"use client";
import { useEffect, useRef, useState } from "react";

// Scroll progress bar, cursor glow + ring, reveal-on-scroll, active nav/dots,
// timeline line, 3D card tilt, avatar parallax and back-to-top button.
export default function Effects() {
  const bar = useRef(null);
  const glow = useRef(null);
  const ring = useRef(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cleanups = [];

    // scroll progress + timeline + back to top
    const timeline = document.querySelector(".timeline");
    const onScroll = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? el.scrollTop / max : 0})`;
      setShowTop(el.scrollTop > 600);
      if (timeline && !reduce) {
        const r = timeline.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (window.innerHeight * 0.75 - r.top) / r.height));
        timeline.style.setProperty("--tl", p);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    cleanups.push(() => window.removeEventListener("scroll", onScroll));

    // reveal on scroll
    if (!reduce) {
      const items = document.querySelectorAll("[data-reveal]");
      const io = new IntersectionObserver(
        (entries) => entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
        }),
        { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
      );
      items.forEach((el) => { el.classList.add("reveal-pre"); io.observe(el); });
      cleanups.push(() => io.disconnect());
    }

    // active nav link + side dots
    const links = [...document.querySelectorAll(".nav ul a, .dots a")];
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          links.forEach((a) => a.setAttribute("data-active", String(a.getAttribute("href") === "#" + e.target.id)));
        }
      }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));
    cleanups.push(() => spy.disconnect());

    // cursor glow, cursor ring, avatar parallax, card tilt
    if (fine && !reduce) {
      const avatar = document.querySelector(".avatar");
      const ringEl = ring.current;
      let tx = -100, ty = -100, cx = -100, cy = -100, raf;
      const loop = () => {
        cx += (tx - cx) * 0.18;
        cy += (ty - cy) * 0.18;
        if (ringEl) ringEl.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
        raf = requestAnimationFrame(loop);
      };
      loop();

      const onMove = (e) => {
        tx = e.clientX; ty = e.clientY;
        if (ringEl) {
          ringEl.classList.add("on");
          ringEl.classList.toggle("big", e.target instanceof Element && !!e.target.closest("a, button, [data-tilt]"));
        }
        if (glow.current) {
          glow.current.style.setProperty("--mx", e.clientX + "px");
          glow.current.style.setProperty("--my", e.clientY + "px");
        }
        if (avatar) {
          avatar.style.setProperty("--px", (e.clientX / window.innerWidth - 0.5) * 2);
          avatar.style.setProperty("--py", (e.clientY / window.innerHeight - 0.5) * 2);
        }
      };
      const onLeave = () => ringEl && ringEl.classList.remove("on");
      window.addEventListener("pointermove", onMove);
      document.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        cancelAnimationFrame(raf);
        window.removeEventListener("pointermove", onMove);
        document.removeEventListener("pointerleave", onLeave);
      });

      document.querySelectorAll("[data-tilt]").forEach((card) => {
        const move = (e) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          card.style.setProperty("--ry", `${x * 8}deg`);
          card.style.setProperty("--rx", `${-y * 8}deg`);
        };
        const out = () => { card.style.setProperty("--rx", "0deg"); card.style.setProperty("--ry", "0deg"); };
        card.addEventListener("pointermove", move);
        card.addEventListener("pointerleave", out);
        cleanups.push(() => { card.removeEventListener("pointermove", move); card.removeEventListener("pointerleave", out); });
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <>
      <div ref={bar} className="progress" aria-hidden="true" />
      <div ref={glow} className="glow" aria-hidden="true" />
      <div ref={ring} className="cursor" aria-hidden="true" />
      <button
        type="button"
        className={`to-top ${showTop ? "show" : ""}`}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ↑
      </button>
    </>
  );
}