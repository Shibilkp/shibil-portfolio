"use client";
import { useEffect, useState } from "react";
import { me } from "@/data/site";

function sinceStart() {
  const now = new Date();
  const months = (now.getFullYear() - me.startedYear) * 12 + now.getMonth() + 1 - me.startedMonth;
  const y = Math.floor(months / 12);
  const m = months % 12;
  return `${y} years${m ? ` and ${m} month${m > 1 ? "s" : ""}` : ""}`;
}

// The first render comes from build time; the effect brings it up to today.
export default function Experience() {
  const [text, setText] = useState(sinceStart);
  useEffect(() => setText(sinceStart()), []);
  return <span suppressHydrationWarning>{text}</span>;
}
