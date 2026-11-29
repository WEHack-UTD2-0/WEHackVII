"use client";
import { useEffect } from "react";
import "./cursors.css";

/**
 * Site cursors:
 *  - pink bunny arrow from the top of the page until "Meet the staff!"
 *  - checkout scanner once the "Meet the staff!" section (id="teams") reaches the
 *    middle of the screen, and for everything after it
 *    (switches back to pink if you scroll up again)
 *
 * Works with both Team.tsx and TeamComingSoon.tsx, which already have id="teams".
 * Render <CursorZones /> once, e.g. at the top of app/page.tsx.
 */
export default function CursorZones() {
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;

    const update = () => {
      raf = 0;
      const staff = document.getElementById("teams");
      const scanner = !!staff && staff.getBoundingClientRect().top < window.innerHeight * 0.5;
      if (scanner) root.setAttribute("data-cursor", "scanner");
      else root.removeAttribute("data-cursor");
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    // capture:true also catches scrolling inside .App (the site scrolls there, not on window)
    window.addEventListener("scroll", schedule, { passive: true, capture: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      window.removeEventListener("scroll", schedule, { capture: true });
      window.removeEventListener("resize", schedule);
      if (raf) cancelAnimationFrame(raf);
      root.removeAttribute("data-cursor");
    };
  }, []);

  return null;
}