"use client";
import { useEffect, useRef, useState } from "react";
import { me } from "@/data/site";

// The 3D code is loaded after the page, so the text is readable straight away.
export default function Hero3D({ names }) {
  const canvas = useRef(null);
  const scene = useRef(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [state, setState] = useState("loading");

  useEffect(() => {
    let live = true;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPaused(still);
    import("./heroScene")
      .then(({ createScene }) => {
        if (!live) return;
        scene.current = createScene(canvas.current, { names, still, onChange: setIndex });
        setState("ready");
      })
      .catch(() => live && setState("failed"));
    return () => { live = false; scene.current?.dispose(); scene.current = null; };
  }, [names]);

  const togglePause = () => {
    scene.current?.setPaused(!paused);
    setPaused(!paused);
  };

  return (
    <div className="stage3d" data-state={state}>
      <div className="stage-inner">
        <p className="stage-word" aria-hidden="true" key={index}>{names[index]}</p>
        <canvas ref={canvas} aria-hidden="true" onClick={() => scene.current?.next()} />
        {state === "ready" && (
          <div className="stage-bar">
            <button type="button" onClick={() => scene.current?.next()}>Next app</button>
            <button type="button" onClick={togglePause}>{paused ? "Play motion" : "Pause motion"}</button>
          </div>
        )}
      </div>
      <a className="badge" href={`mailto:${me.email}`} aria-label="Hire me, by email">
        <svg viewBox="0 0 140 140" aria-hidden="true">
          <defs><path id="ring" d="M70 70m-53 0a53 53 0 1 1 106 0a53 53 0 1 1-106 0" /></defs>
          <text textLength="326"><textPath href="#ring">React Native developer, iPhone and Android, </textPath></text>
        </svg>
        <span>Hire me</span>
      </a>
    </div>
  );
}
