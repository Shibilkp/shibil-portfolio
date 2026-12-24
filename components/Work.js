"use client";
import { useState } from "react";
import Phone from "./Phone";

const lean = (e) => {
  if (e.pointerType === "touch") return;
  const b = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", ((e.clientX - b.left) / b.width - 0.5).toFixed(3));
  e.currentTarget.style.setProperty("--y", ((e.clientY - b.top) / b.height - 0.5).toFixed(3));
};
const rest = (e) => { e.currentTarget.style.setProperty("--x", 0); e.currentTarget.style.setProperty("--y", 0); };

export default function Work({ apps }) {
  const [rtl, setRtl] = useState(false);
  return (
    <section className="wrap block" id="work">
      <div className="work-head">
        <h2 data-reveal>Apps I have <em>worked on.</em></h2>
        <div data-reveal>
          <p>These phones are small demos I made for this site, not screenshots. Tap them, or switch to Arabic and watch every layout turn around.</p>
          <div className="lang" role="group" aria-label="Demo language">
            <button type="button" aria-pressed={!rtl} onClick={() => setRtl(false)}>English</button>
            <button type="button" aria-pressed={rtl} onClick={() => setRtl(true)} lang="ar">العربية</button>
          </div>
        </div>
      </div>
      <div className="work">
        {apps.map((app) => (
          <article key={app.id} data-reveal="tile" style={{ "--tile": app.tile, "--tile-ink": app.ink }}>
            <div className="tile" onPointerMove={lean} onPointerLeave={rest}>
              <h3>{app.name}</h3>
              <Phone app={app} rtl={rtl} />
            </div>
            <div className="app-copy">
              <p className="kind">{app.kind}</p>
              <p>{app.about}</p>
              {app.work.length > 0 && <ul className="points">{app.work.map((w) => <li key={w}>{w}</li>)}</ul>}
              <ul className="tech" aria-label="Built with">{app.tech.map((t) => <li key={t}>{t}</li>)}</ul>
              <div className="actions">
                <a className="button" href={app.appStore} target="_blank" rel="noreferrer">
                  App Store<span className="sr"> page for {app.name}</span>
                </a>
                {app.playStore && (
                  <a className="button" href={app.playStore} target="_blank" rel="noreferrer">
                    Google Play<span className="sr"> page for {app.name}</span>
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
