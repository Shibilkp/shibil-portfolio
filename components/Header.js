"use client";
import { useEffect, useState } from "react";
import { me } from "@/data/site";
import ThemeToggle from "./ThemeToggle";

const links = [
  { id: "work", label: "Work", icon: "M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM10 18h4" },
  { id: "about", label: "About", icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4.500 3.500-7 8-7s8 2.500 8 7" },
  { id: "skills", label: "Skills", icon: "M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" },
  { id: "play", label: "Play", icon: "M7 4l13 8-13 8z" },
  { id: "contact", label: "Contact", icon: "M3 6h18v12H3zM3 7l9 6 9-6" },
];

export default function Header() {
  const [active, setActive] = useState("");
  const [floating, setFloating] = useState(false);

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["top", ...links.map((l) => l.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) seen.observe(el);
    });
    const onScroll = () => setFloating(scrollY > 40);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => { seen.disconnect(); removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <>
      <header className="header" data-floating={floating}>
        <a className="brand" href="#top">{me.name}</a>
        <Nav active={active} className="nav top-nav" label="Main" />
        <ThemeToggle />
        <a className="button solid small" href="#contact">Hire me</a>
      </header>
      {/* On phones the links live in a tab bar at the bottom, like an app. */}
      <Nav active={active} className="nav tab-bar" label="Sections" />
    </>
  );
}

function Nav({ active, className, label }) {
  return (
    <nav className={className} aria-label={label}>
      {links.map((l) => (
        <a key={l.id} href={`#${l.id}`} aria-current={active === l.id ? "true" : undefined}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={l.icon} /></svg>
          {l.label}
        </a>
      ))}
    </nav>
  );
}
