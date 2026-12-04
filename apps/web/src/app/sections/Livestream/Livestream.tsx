import React from "react";
import { Dela_Gothic_One } from "next/font/google";
import "./Livestream.css";

const delaGothicOne = Dela_Gothic_One({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

function LiveStream() {
  return (
    <div className="livestream-container" id="LiveStream">
      {/* Aisle Sign matching the other sections */}
      <div className="title-container">
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "clamp(10px, 1vw, 16px)",
            background: "#538FDD",
            padding: "clamp(8px, .9vw, 14px) clamp(14px, 1.5vw, 24px)",
            borderRadius: 8,
            border: "1.8px solid #4a3a30",
            boxShadow: "0 4px 7px rgba(74, 58, 48, .28)",
            color: "#FFFDF7",
          }}
        >
          <span
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontWeight: 500,
              fontSize: "clamp(10px, .85vw, 14px)",
              background: "#fff",
              color: "#538FDD",
              padding: "3px 7px",
              borderRadius: 3,
            }}
          >
            AISLE 05
          </span>
          <span
            style={{
              fontFamily:
                "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(16px, 1.6vw, 26px)",
              letterSpacing: "0.03em",
            }}
          >
            LIVE STREAM
          </span>
        </div>
      </div>

      <div className="livestream-content">
        <div className="checkout">
          <div className="checkout-tv">
            <span
              className={`recap-sign ${delaGothicOne.className}`}
              style={{ fontWeight: 400 }}
            >
              Recap
            </span>
            {/* iframe is positioned over the screen area of the TV png (1216x1181) */}
            <img
              src="/img/static/images/wemart-tv.png"
              alt=""
              className="block h-auto w-full"
            />
            <iframe
              className="absolute bg-black"
              style={{
                left: "5.6%",
                top: "20.4%",
                width: "82.5%",
                height: "42.6%",
              }}
              src="https://www.youtube.com/embed/HMght4Po7KM"
              title="WEHack live stream"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>

          {/* conveyor: items slide right to left toward the register under the TV; swap the `belt-move` left values to reverse */}
          <div className="belt" aria-hidden="true">
            <img
              src="/img/static/images/conveyor/belt.png"
              alt=""
              className="belt-img"
            />
            {[1, 2, 3, 4, 5, 6, 7].map((n) => (
              <img
                key={n}
                src={`/img/static/images/conveyor/item-${n}.png`}
                alt=""
                className="belt-item"
                style={{ animationDelay: `${-(n - 1) * 3.5}s` }}
              />
            ))}
          </div>
        </div>

        <a
          href="https://www.youtube.com/@wehackutd7730/streams"
          target="_blank"
          rel="noopener noreferrer"
          className="watch-btn"
        >
          <span className="watch-btn-inner">
            <svg className="h-5 w-5 shrink-0 fill-current" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
            Watch Live on YouTube
            <svg
              className="h-4 w-4 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </a>
      </div>
    </div>
  );
}

export default LiveStream;