"use client";
import { useEffect, useRef, useState } from "react";

const CELLS = 12, SECONDS = 20, GOAL = 15;

const Bug = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <path d="M10 14l7 6M38 14l-7 6M6 27h9M42 27h-9M10 40l7-6M38 40l-7-6M19 11l-3-6M29 11l3-6" fill="none" stroke="#2a0a14" strokeWidth="3.500" strokeLinecap="round" />
    <ellipse cx="24" cy="28" rx="12" ry="14" fill="#ff5470" /><path d="M24 15v27" stroke="#2a0a14" strokeWidth="2.500" />
    <circle cx="24" cy="13" r="7" fill="#2a0a14" /><circle cx="19" cy="25" r="2.500" fill="#2a0a14" /><circle cx="29" cy="31" r="2.500" fill="#2a0a14" />
  </svg>
);
const Feature = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <rect x="8" y="8" width="32" height="32" rx="10" fill="#4fe0a8" /><path d="M16 25l6 6 11-13" fill="none" stroke="#05352b" strokeWidth="4.500" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Game() {
  const [phase, setPhase] = useState("ready");
  const [left, setLeft] = useState(SECONDS);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [spot, setSpot] = useState(null);
  const [hit, setHit] = useState(null);
  const latest = useRef(0);
  latest.current = score;

  useEffect(() => {
    try { setBest(Number(localStorage.getItem("bugs-best")) || 0); } catch {}
  }, []);

  useEffect(() => {
    if (phase !== "playing") return;
    const clock = setInterval(() => setLeft((t) => Math.max(0, t - 1)), 1000);
    return () => clearInterval(clock);
  }, [phase]);

  useEffect(() => {
    if (phase !== "playing" || left > 0) return;
    setPhase("over");
    setSpot(null);
    if (latest.current > best) {
      setBest(latest.current);
      try { localStorage.setItem("bugs-best", latest.current); } catch {}
    }
  }, [left, phase, best]);

  // Something new pops up each time; it gets quicker as time runs out.
  useEffect(() => {
    if (phase !== "playing" || spot) return;
    const id = setTimeout(() => {
      setSpot({ cell: Math.floor(Math.random() * CELLS), bug: Math.random() < 0.78, id: Math.random() });
    }, 110);
    return () => clearTimeout(id);
  }, [phase, spot]);
  useEffect(() => {
    if (!spot) return;
    const id = setTimeout(() => setSpot(null), 620 + left * 22);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [spot]);

  const start = () => { setScore(0); setLeft(SECONDS); setSpot(null); setPhase("playing"); };
  const tap = (cell) => {
    if (phase !== "playing" || spot?.cell !== cell) return;
    setScore((s) => Math.max(0, s + (spot.bug ? 1 : -1)));
    setHit({ cell, bug: spot.bug, id: spot.id });
    setSpot(null);
  };

  return (
    <section className="play" id="play">
      <div className="wrap block play-grid">
        <div>
          <h2 data-reveal>Fix the bugs, <em>ship the build.</em></h2>
          <p className="big" data-reveal>Release is in {SECONDS} seconds. Tap the bugs and leave the green features alone. Squash {GOAL} to get the build approved.</p>
          <dl className="score">
            <div><dt>Squashed</dt><dd>{score}</dd></div>
            <div><dt>Seconds</dt><dd>{left}</dd></div>
            <div><dt>Best</dt><dd>{best}</dd></div>
          </dl>
        </div>
        <div className="board" data-reveal="pop">
          <div className="holes">
            {Array.from({ length: CELLS }, (_, i) => {
              const here = spot?.cell === i;
              return (
                <button key={i} type="button" disabled={phase !== "playing"} onPointerDown={() => tap(i)}
                  onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && tap(i)}
                  aria-label={here ? (spot.bug ? "Bug" : "Feature") : "Empty"}>
                  {here && <span className="pop" key={spot.id}>{spot.bug ? <Bug /> : <Feature />}</span>}
                  {hit?.cell === i && <b className="plus" key={hit.id} aria-hidden="true">{hit.bug ? "+1" : "-1"}</b>}
                </button>
              );
            })}
          </div>
          <div className="progress" aria-hidden="true"><i style={{ transform: `scaleX(${Math.min(1, score / GOAL)})` }} /></div>
          {phase !== "playing" && (
            <div className="curtain" role="status">
              {phase === "over" && <p>{score >= GOAL ? `Approved. ${score} bugs squashed.` : `Rejected. ${score} squashed, ${GOAL - score} short.`}</p>}
              <button type="button" className="button solid" onClick={start}>{phase === "over" ? "Play again" : "Start"}</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
