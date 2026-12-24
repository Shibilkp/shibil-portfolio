"use client";
import { screens } from "./screens";

export default function Phone({ app, rtl }) {
  const lang = rtl ? "ar" : "en";
  const Screen = screens[app.id];
  return (
    <div className="phone" role="group" aria-label={`${app.name} demo`}>
      {/* The key restarts the turn animation when the direction changes. */}
      <div className="screen" key={lang} dir={rtl ? "rtl" : "ltr"} lang={lang}>
        <div className="status" aria-hidden="true"><span>9:41</span><span className="battery" /></div>
        <div className="view" style={{ "--app": app.app }}><Screen lang={lang} name={app.name} /></div>
      </div>
    </div>
  );
}
