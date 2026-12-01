"use client";
import React, { useEffect, useRef } from "react";
import "./Freezer.css";

const IMG = "/img/static/images/freezer";

// 10 tubs, one photo each
const PICS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => `${IMG}/pic-${n}.webp`);

// tub centres as % of the freezer image (5 columns, 2 rows); tubs touch: spacing equals the tub width
const COLS = [13.68, 31.84, 50, 68.16, 86.32];
const ROWS = [28.7, 71.3]; // rows touch too: tub height is 42.6% of the (shorter) window

const smooth = (x: number) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};

function Freezer() {
  const win = useRef<HTMLDivElement>(null);

  const setLids = (v: number) => win.current?.style.setProperty("--open", String(v));

  // lids open as the freezer scrolls into view and shut again as it scrolls out
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLids(1); // no scroll animation: leave the lids open so the photos are visible
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      if (!win.current) return;
      const r = win.current.getBoundingClientRect();
      const vh = window.innerHeight;
      const opening = smooth((vh * 0.8 - r.top) / (vh * 0.35)); // shut until the top reaches 80% down the screen, open by 45%
      const closing = smooth((r.bottom - vh * 0.25) / (vh * 0.35)); // shut again by the time the bottom is 25% down
      setLids(Math.min(opening, closing));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="freezer-section" id="Freezer">
      <div className="freezer-head">
        <span className="freezer-tag">
          <span className="freezer-tag-aisle">Aisle 02</span>
          Ice Cream <span className="freezer-jp">アイス</span>
        </span>
        <h2 className="freezer-title">Freshly frozen memories</h2>
      </div>

      <div className="freezer-cabinet">
        <div ref={win} className="freezer-window">
          <img src={`${IMG}/freezer-body.png`} alt="" className="freezer-layer" draggable={false} />

          {PICS.map((src, i) => (
            <div
              key={i}
              className="freezer-tub"
              style={{ left: `${COLS[i % 5]}%`, top: `${ROWS[Math.floor(i / 5)]}%` }}
            >
              <img src={`${IMG}/tub-${(i % 8) + 1}.png`} alt="" className="freezer-tub-img" draggable={false} />
              <div className="freezer-photo">
                <img src={src} alt={`Photo from WEHack 2026, ${i + 1} of ${PICS.length}`} loading="lazy" decoding="async" />
              </div>
            </div>
          ))}

          {/* the single lids image is split down the middle: left half slides left, right half slides right */}
          <img
            src={`${IMG}/freezer-lids.png`}
            alt=""
            className="freezer-lid freezer-lid-left"
            draggable={false}
          />
          <img
            src={`${IMG}/freezer-lids.png`}
            alt=""
            className="freezer-lid freezer-lid-right"
            draggable={false}
          />
        </div>

        <div className="freezer-bar">
          <span className="freezer-label">アイスクリーム</span>
          <span className="freezer-temp">-18°C · KEEP FROZEN</span>
        </div>
      </div>
    </section>
  );
}

export default Freezer;