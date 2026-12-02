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

const INK = "#4a3a30";
const SANS_FONT = "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const GANG_OF_THREE_FONT = "'Gang of Three', fantasy, cursive";
const MONO_FONT = "'IBM Plex Mono', monospace";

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
      <style
        dangerouslySetInnerHTML={{
          __html: `
            #Freezer .aisle-icecream-label {
              color: #FFFDF7 !important;
              -webkit-text-fill-color: #FFFDF7 !important;
            }
            #Freezer h2.wemart-freezer-heading {
              font-family: 'Gang of Three', fantasy, cursive !important;
            }
          `,
        }}
      />
      <div
        className="freezer-head"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: "clamp(16px, 2.6vw, 40px)",
          color: INK,
        }}
      >
        {/* Aisle badge matching Magazines.tsx in #EFB5D5 */}
        <div
          className="freezer-tag"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "clamp(10px, 1vw, 16px)",
            background: "#EFB5D5",
            padding: "clamp(8px, .9vw, 14px) clamp(14px, 1.5vw, 24px)",
            borderRadius: 8,
            border: `1.8px solid ${INK}`,
            boxShadow: "0 4px 7px rgba(74, 58, 48, .28)",
          }}
        >
          <span
            className="freezer-tag-aisle"
            style={{
              fontFamily: MONO_FONT,
              fontWeight: 500,
              fontSize: "clamp(10px, .85vw, 14px)",
              background: "#fff",
              color: "#76aecc",
              padding: "3px 7px",
              borderRadius: 3,
              textTransform: "uppercase",
            }}
          >
            AISLE 02
          </span>
          <span
            className="aisle-icecream-label"
            style={{
              fontFamily: SANS_FONT,
              fontWeight: 800,
              fontSize: "clamp(16px, 1.6vw, 26px)",
              letterSpacing: "0.03em",
              textTransform: "uppercase",
              color: "#FFFDF7",
            }}
          >
            ICE CREAM
          </span>
        </div>

        {/* Heading in Japanese brush display style ("Gang of Three") */}
        <h2
          className="freezer-title wemart-freezer-heading"
          style={{
            margin: 0,
            fontFamily: GANG_OF_THREE_FONT,
            fontWeight: 400,
            fontSize: "clamp(36px, 6.6vw, 112px)",
            lineHeight: 1.05,
            color: INK,
          }}
        >
          Freshly Frozen Memories
        </h2>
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
          <span
            className="freezer-label wemart-freezer-brand"
            style={{
              fontFamily: GANG_OF_THREE_FONT,
              letterSpacing: "0.05em",
            }}
          >
            WEHACK
          </span>
          <span className="freezer-temp">-18°C · KEEP FROZEN</span>
        </div>
      </div>
    </section>
  );
}

export default Freezer;