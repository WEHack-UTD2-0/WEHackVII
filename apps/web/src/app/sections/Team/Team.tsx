"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Pacifico } from "next/font/google";

const pacifico = Pacifico({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pacifico",
  display: "swap",
});
import "./Team.css";

interface ReceiptMember {
  id: string;
  name: string;
  role: string;
  team: string;
  rating: string;
  photo?: string;
  art: string;
  ratio: string;
  titleBottom: string;
  bodyTop: string;
  bodyBottom: string;
  teamTop: string;
  teamHeight: string;
  tilt: number;
  offsetX: number;
  offsetY: number;
}

const BASKET_IMG = "/img/static/images/team/basket.png";

const RECEIPTS: ReceiptMember[] = [
  {
    id: "member-1",
    name: "Staff #1",
    role: "Organizer",
    team: "DEV",
    rating: "★★★★★",
    art: "/img/static/images/team/receipt-1.png",
    ratio: "500 / 806",
    titleBottom: "82%",
    bodyTop: "21%",
    bodyBottom: "24%",
    teamTop: "77%",
    teamHeight: "8%",
    tilt: -8,
    offsetX: -70,
    offsetY: 420,
  },
  {
    id: "member-2",
    name: "Staff #2",
    role: "Organizer",
    team: "DESIGN",
    rating: "★★★★★",
    art: "/img/static/images/team/receipt-2.png",
    ratio: "500 / 806",
    titleBottom: "82%",
    bodyTop: "21%",
    bodyBottom: "24%",
    teamTop: "77%",
    teamHeight: "8%",
    tilt: 6,
    offsetX: 90,
    offsetY: 390,
  },
  {
    id: "member-3",
    name: "Staff #3",
    role: "Organizer",
    team: "OPS",
    rating: "★★★★★",
    art: "/img/static/images/team/receipt-3.png",
    ratio: "500 / 806",
    titleBottom: "82%",
    bodyTop: "21%",
    bodyBottom: "24%",
    teamTop: "77%",
    teamHeight: "8%",
    tilt: -4,
    offsetX: 15,
    offsetY: 350,
  },
  {
    id: "member-4",
    name: "Staff #4",
    role: "Organizer",
    team: "SPONSORS",
    rating: "★★★★★",
    art: "/img/static/images/team/receipt-4.png",
    ratio: "500 / 806",
    titleBottom: "82%",
    bodyTop: "21%",
    bodyBottom: "24%",
    teamTop: "77%",
    teamHeight: "8%",
    tilt: 9,
    offsetX: 145,
    offsetY: 320,
  },
  {
    id: "member-5",
    name: "Staff #5",
    role: "Organizer",
    team: "MARKETING",
    rating: "★★★★★",
    art: "/img/static/images/team/receipt-5.png",
    ratio: "500 / 806",
    titleBottom: "82%",
    bodyTop: "21%",
    bodyBottom: "24%",
    teamTop: "77%",
    teamHeight: "8%",
    tilt: -11,
    offsetX: -120,
    offsetY: 295,
  },
];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const ReceiptCard: React.FC<{ member: ReceiptMember }> = ({ member }) => (
  <div
    className="tm-receipt"
    style={
      {
        "--ratio": member.ratio,
        "--title-b": member.titleBottom,
        "--body-t": member.bodyTop,
        "--body-b": member.bodyBottom,
        "--team-t": member.teamTop,
        "--team-h": member.teamHeight,
      } as React.CSSProperties
    }
  >
    <img src={member.art} alt="" className="tm-receipt-art" draggable={false} />

    <div className="tm-r-title">{member.name}</div>

    <div className="tm-r-body">
      <div className="tm-row">
        <span>{member.role}</span>
        <span className="tm-stars">{member.rating}</span>
      </div>
      <div className="tm-photo">
        {member.photo ? (
          <img src={member.photo} alt={member.name} loading="lazy" decoding="async" />
        ) : (
          <div className="tm-photo-empty">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            <span>PHOTO SOON</span>
          </div>
        )}
      </div>
    </div>

    <div className="tm-r-team">
      <span>DEPT</span>
      <span>{member.team}</span>
    </div>
  </div>
);

export default function Team() {
  const sectionRef = useRef<HTMLElement>(null);
  const basketRef = useRef<HTMLDivElement>(null);
  const cardPosRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const updateBasketScale = useCallback(() => {
    const basket = basketRef.current;
    if (!basket) return;
    const isMobile = window.innerWidth <= 767;
    const scale = isMobile
      ? Math.min(0.62, (window.innerWidth - 24) / 572)
      : Math.min(0.88, (window.innerHeight * 0.78) / 953, (window.innerWidth * 0.44) / 572);
    basket.style.setProperty("--bs", scale.toFixed(4));
  }, []);

  useEffect(() => {
    updateBasketScale();
    window.addEventListener("resize", updateBasketScale);
    return () => window.removeEventListener("resize", updateBasketScale);
  }, [updateBasketScale]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const applyPositions = () => {
      raf = 0;
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = reduced ? 1 : clamp01(-rect.top / scrollable);

      RECEIPTS.forEach((member, i) => {
        const el = cardPosRefs.current[i];
        if (!el) return;
        const start = i * 0.14;
        const localT = reduced ? 1 : clamp01((progress - start) / 0.35);
        const eased = 1 - Math.pow(1 - localT, 3);
        const y = (1 - eased) * -420 + member.offsetY;
        const x = member.offsetX + (1 - eased) * (i % 2 === 0 ? -35 : 35);
        const rot = member.tilt + (1 - eased) * (i % 2 === 0 ? -12 : 12);
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg)`;
      });
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(applyPositions);
    };

    applyPositions();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      else if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % RECEIPTS.length));
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev - 1 + RECEIPTS.length) % RECEIPTS.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex]);

  const stepActive = (delta: number) => {
    setActiveIndex((prev) => {
      if (prev === null) return 0;
      return (prev + delta + RECEIPTS.length) % RECEIPTS.length;
    });
  };

  const activeMember = activeIndex !== null ? RECEIPTS[activeIndex] : null;

  return (
    <section ref={sectionRef} id="Team" className={`tm-section ${pacifico.variable}`}>
      <div className="tm-sticky">
        <div className="tm-copy">
          <h2 className={`tm-title ${pacifico.className}`}>Meet the staff!</h2>

          <div className="tm-chip">
            <span className="tm-chip-tag">BASKET</span>
            <span className="tm-chip-label">THE TEAMS</span>
          </div>

          <div className="tm-pager">
            <button
              type="button"
              className="tm-btn"
              onClick={() => stepActive(-1)}
              aria-label="Previous staff receipt"
            >
              ← Prev
            </button>
            <span className="tm-count">
              {activeIndex !== null ? `${activeIndex + 1} / ${RECEIPTS.length}` : `-- / ${RECEIPTS.length}`}
            </span>
            <button
              type="button"
              className="tm-btn tm-btn-next"
              onClick={() => stepActive(1)}
              aria-label="Next staff receipt"
            >
              Next →
            </button>
          </div>
        </div>

        <div ref={basketRef} className="tm-basket">
          <img
            src={BASKET_IMG}
            alt=""
            className="tm-basket-img"
            draggable={false}
          />

          <div style={{ position: "relative", width: "100%", height: "100%", zIndex: 20 }}>
            {RECEIPTS.map((member, i) => (
              <div
                key={member.id}
                ref={(node) => {
                  cardPosRefs.current[i] = node;
                }}
                className="tm-card-pos"
              >
                <div
                  role="button"
                  tabIndex={0}
                  className="tm-card"
                  style={{ "--tilt": `${member.tilt}deg` } as React.CSSProperties}
                  aria-label={`Inspect ${member.name}`}
                  onClick={() => setActiveIndex(i)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveIndex(i);
                    }
                  }}
                >
                  <ReceiptCard member={member} />
                </div>
              </div>
            ))}
          </div>

          <img
            src={BASKET_IMG}
            alt=""
            className="tm-basket-img tm-basket-front"
            draggable={false}
          />
        </div>

        {activeMember && (
          <>
            <div
              className="tm-backdrop"
              onClick={() => setActiveIndex(null)}
              aria-hidden="true"
            />
            <div
              className="tm-zoom"
              role="dialog"
              aria-modal="true"
              aria-label={`${activeMember.name} receipt details`}
            >
              <button
                type="button"
                className="tm-zoom-close"
                onClick={() => setActiveIndex(null)}
                aria-label="Close receipt view"
              >
                ✕
              </button>
              <div
                className="tm-zoom-card"
                style={{ "--tilt": `${activeMember.tilt}deg` } as React.CSSProperties}
              >
                <ReceiptCard member={activeMember} />
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}