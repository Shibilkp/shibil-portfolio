"use client";
import { useEffect } from "react";

// Elements with data-reveal come in once, when they are first scrolled to.
export default function Reveal() {
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("seen");
        seen.unobserve(e.target);
      }),
      { rootMargin: "0px 0px -12% 0px" }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, []);
  return null;
}
