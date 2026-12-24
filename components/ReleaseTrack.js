"use client";
import { useEffect, useRef } from "react";

// The app icon travels along the line as the section scrolls past.
export default function ReleaseTrack({ steps }) {
  const track = useRef(null);

  useEffect(() => {
    const el = track.current;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", 1);
      el.querySelectorAll("li").forEach((li) => (li.dataset.done = "true"));
      return;
    }
    let frame = 0;
    const draw = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const start = innerHeight * 0.85;
      const end = innerHeight * 0.35;
      const tall = box.height > 420; // stacked layout on phones
      const p = tall ? (innerHeight * 0.6 - box.top) / box.height : (start - box.top) / (start - end);
      const v = Math.min(1, Math.max(0, p));
      el.style.setProperty("--p", v);
      [...el.querySelectorAll("li")].forEach((li, i, all) => {
        li.dataset.done = v >= (tall ? i / all.length : i / (all.length - 1)) - 0.01;
      });
    };
    const ask = () => { frame ||= requestAnimationFrame(draw); };
    draw();
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", ask);
    return () => { cancelAnimationFrame(frame); removeEventListener("scroll", ask); removeEventListener("resize", ask); };
  }, []);

  return (
    <section className="release">
      <div className="wrap block">
        <h2 data-reveal>From first build <em>to the store.</em></h2>
        <div className="track" ref={track}>
          <div className="rail" aria-hidden="true"><i className="fill" /><i className="cargo" /></div>
          <ol>
            {steps.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>)}
          </ol>
        </div>
      </div>
    </section>
  );
}
