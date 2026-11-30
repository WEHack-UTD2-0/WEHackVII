"use client";

import React, { useEffect, useRef } from "react";
import "./Jumbotron.css";

const clamp01 = (val: number) => Math.min(1, Math.max(0, val));
const easeInOut = (t: number) =>
  t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

interface WEMartScrollExperienceProps {
  children?: React.ReactNode;
}

export default function WEMartScrollExperience({
  children,
}: WEMartScrollExperienceProps) {
  const entryRef = useRef<HTMLElement>(null);
  const contentWrapperRef = useRef<HTMLDivElement>(null);
  const exitRef = useRef<HTMLElement>(null);

  // Fixed stage layers
  const stageRef = useRef<HTMLDivElement>(null);
  const exteriorRef = useRef<HTMLDivElement>(null);
  const interiorLightRef = useRef<HTMLDivElement>(null);
  const interiorDarkRef = useRef<HTMLDivElement>(null);
  const yellowVeilRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const leftPosterRef = useRef<HTMLDivElement>(null);
  const rightPosterRef = useRef<HTMLDivElement>(null);
  const whiteFlashRef = useRef<HTMLDivElement>(null);
  const exitMessageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId: number | null = null;
    let ticking = false;

    const applyScrollFrame = () => {
      ticking = false;
      const vh = window.innerHeight;
      if (!entryRef.current || !exitRef.current || vh <= 0) return;

      const entryRect = entryRef.current.getBoundingClientRect();
      const exitRect = exitRef.current.getBoundingClientRect();

      const entryScrollable = Math.max(1, entryRect.height - vh);
      const exitScrollable = Math.max(1, exitRect.height - vh);

      // Determine whether we are in Entry, Content, or Exit
      const inExit = exitRect.top <= 0;

      if (!inExit) {
        // ============================================================
        // ENTRY SEQUENCE (0 -> 1 across 420vh)
        // ============================================================
        const p = clamp01(-entryRect.top / entryScrollable);

        // Phase 1 (0.00 -> 0.30): Zoom into double doors
        const approachT = easeInOut(clamp01(p / 0.3));
        // Phase 3 (0.52 -> 0.78): Posters slide apart + push in
        const doorOpenT = easeInOut(clamp01((p - 0.52) / 0.26));

        const exteriorScale = 1 + approachT * 2.1 + doorOpenT * 0.75;
        const heroOpacity = clamp01(1 - p / 0.22);

        const posterFadeIn = clamp01((p - 0.2) / 0.1);
        const posterFadeOut = 1 - clamp01((p - 0.64) / 0.11);
        const posterOpacity = posterFadeIn * posterFadeOut;
        const posterSlide = doorOpenT * 115;

        // White flash peaks at p = 0.76
        let flashOpacity = 0;
        if (p >= 0.65 && p <= 0.76) {
          flashOpacity = easeInOut((p - 0.65) / 0.11);
        } else if (p > 0.76 && p <= 0.9) {
          flashOpacity = 1 - easeInOut((p - 0.76) / 0.14);
        }

        const interiorOpacity = clamp01((p - 0.74) / 0.04);
        const exteriorOpacity = 1 - interiorOpacity;
        const interiorSettleT = easeInOut(clamp01((p - 0.76) / 0.24));
        const interiorScale = 1.05 - interiorSettleT * 0.05;

        // Translucent cream/yellow center veil fades in as doors finish opening (0.82 -> 1.0)
        const veilOpacity = clamp01((p - 0.82) / 0.18);

        if (stageRef.current) {
          stageRef.current.style.opacity = "1";
          stageRef.current.style.visibility = "visible";
        }

        if (exteriorRef.current) {
          exteriorRef.current.style.opacity = String(exteriorOpacity);
          exteriorRef.current.style.transform = `scale(${exteriorScale})`;
        }

        if (heroTextRef.current) {
          heroTextRef.current.style.opacity = String(heroOpacity);
          heroTextRef.current.style.transform = `translateY(${-p * 70}px)`;
        }

        if (leftPosterRef.current) {
          leftPosterRef.current.style.opacity = String(posterOpacity);
          leftPosterRef.current.style.transform = `translateX(-${posterSlide}%)`;
        }

        if (rightPosterRef.current) {
          rightPosterRef.current.style.opacity = String(posterOpacity);
          rightPosterRef.current.style.transform = `translateX(${posterSlide}%)`;
        }

        if (whiteFlashRef.current) {
          whiteFlashRef.current.style.opacity = String(flashOpacity);
        }

        if (interiorLightRef.current) {
          interiorLightRef.current.style.opacity = String(interiorOpacity);
          interiorLightRef.current.style.transform = `scale(${interiorScale})`;
        }

        if (interiorDarkRef.current) {
          interiorDarkRef.current.style.opacity = "0";
        }

        if (yellowVeilRef.current) {
          yellowVeilRef.current.style.opacity = String(veilOpacity);
        }

        if (exitMessageRef.current) {
          exitMessageRef.current.style.opacity = "0";
        }
      } else {
        // ============================================================
        // EXIT / OUTRO SEQUENCE (0 -> 1 across 440vh)
        // ============================================================
        const q = clamp01(-exitRect.top / exitScrollable);

        // Keep hero & entry posters hidden
        if (heroTextRef.current) heroTextRef.current.style.opacity = "0";
        if (leftPosterRef.current) leftPosterRef.current.style.opacity = "0";
        if (rightPosterRef.current) rightPosterRef.current.style.opacity = "0";
        if (whiteFlashRef.current) whiteFlashRef.current.style.opacity = "0";

        // 1. Fade out yellow center veil (0.00 -> 0.16)
        const veilOpacity = 1 - clamp01(q / 0.16);
        if (yellowVeilRef.current) {
          yellowVeilRef.current.style.opacity = String(veilOpacity);
        }

        // 2. Fluorescent store lights flicker off -> dark store interior (0.14 -> 0.34)
        let darkOpacity = 0;
        if (q >= 0.14 && q < 0.18) {
          darkOpacity = 0.7;
        } else if (q >= 0.18 && q < 0.21) {
          darkOpacity = 0.15;
        } else if (q >= 0.21 && q < 0.25) {
          darkOpacity = 0.85;
        } else if (q >= 0.25 && q < 0.28) {
          darkOpacity = 0.3;
        } else if (q >= 0.28) {
          darkOpacity = clamp01((q - 0.28) / 0.08);
        }

        // 3. Farewell message fades in (0.34 -> 0.44), holds, fades out (0.62 -> 0.72)
        const msgIn = clamp01((q - 0.34) / 0.1);
        const msgOut = 1 - clamp01((q - 0.62) / 0.1);
        const exitMsgOpacity = msgIn * msgOut;

        if (exitMessageRef.current) {
          exitMessageRef.current.style.opacity = String(exitMsgOpacity);
          exitMessageRef.current.style.transform = `translateY(${(1 - msgIn) * 18}px)`;
        }

        // 4. Zoom back out through storefront doors (0.68 -> 0.94)
        const exitDoorT = easeInOut(clamp01((q - 0.68) / 0.26));
        const interiorZoomOutScale = 1 + exitDoorT * 0.06;
        const exteriorZoomOutOpacity = clamp01((q - 0.72) / 0.16);
        const exteriorZoomOutScale = 3.2 - exitDoorT * 2.2; // 3.2x -> 1.0x

        if (interiorLightRef.current) {
          interiorLightRef.current.style.opacity = String(
            (1 - darkOpacity) * (1 - exteriorZoomOutOpacity),
          );
          interiorLightRef.current.style.transform = `scale(${interiorZoomOutScale})`;
        }

        if (interiorDarkRef.current) {
          interiorDarkRef.current.style.opacity = String(
            darkOpacity * (1 - exteriorZoomOutOpacity),
          );
          interiorDarkRef.current.style.transform = `scale(${interiorZoomOutScale})`;
        }

        if (exteriorRef.current) {
          exteriorRef.current.style.opacity = String(exteriorZoomOutOpacity);
          exteriorRef.current.style.transform = `scale(${exteriorZoomOutScale})`;
        }

        // 5. Fade fixed stage out right as the footer scrolls into view (0.92 -> 1.00)
        const stageFadeOut = 1 - clamp01((q - 0.92) / 0.08);
        if (stageRef.current) {
          stageRef.current.style.opacity = String(stageFadeOut);
          stageRef.current.style.visibility =
            stageFadeOut <= 0.01 ? "hidden" : "visible";
        }
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        rafId = requestAnimationFrame(applyScrollFrame);
      }
    };

    applyScrollFrame();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <link
        rel="stylesheet"
        href="https://fonts.cdnfonts.com/css/gang-of-three"
      />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Zen+Maru+Gothic:wght@500;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
      />

      {/* =================================================================
          FIXED VIEWPORT STAGE (z-0 behind scrolling content)
      ================================================================== */}
      <div
        ref={stageRef}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          overflow: "hidden",
          backgroundColor: "#00072D",
          pointerEvents: "none",
        }}
      >
        {/* 1. Lit Convenience Store Interior (storelight.png) */}
        <div
          ref={interiorLightRef}
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0,
            transform: "scale(1.05)",
            transformOrigin: "center center",
            zIndex: 1,
          }}
        >
          <img
            src="/img/static/images/storelight.png"
            alt="WEMart Store Interior"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center center",
              display: "block",
            }}
          />
        </div>

        {/* 2. Dark Store Interior for Outro Flicker (storedark.png) */}
        <div
          ref={interiorDarkRef}
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0,
            transform: "scale(1)",
            transformOrigin: "center center",
            zIndex: 2,
          }}
        >
          <img
            src="/img/static/images/storedark.png"
            alt="WEMart Store Closing"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center center",
              display: "block",
            }}
          />
        </div>

        {/* 3. Translucent Cream/Yellow Center Veil (keeps aisle edges visible & text readable) */}
        <div
          ref={yellowVeilRef}
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0,
            zIndex: 3,
            background:
              "radial-gradient(ellipse 68% 95% at 50% 50%, rgba(254, 249, 224, 0.92) 0%, rgba(252, 243, 207, 0.84) 55%, rgba(252, 243, 207, 0.25) 85%, rgba(252, 243, 207, 0) 100%)",
          }}
        />

        {/* 4. Exterior WEMart Storefront + Two Door Posters */}
        <div
          ref={exteriorRef}
          className="jumbotron-bg-layer"
          style={{
            position: "absolute",
            inset: 0,
            opacity: 1,
            transform: "scale(1)",
            transformOrigin: "50.5% 92%",
            zIndex: 4,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "70.5%",
              left: "38.2%",
              width: "24.6%",
              height: "20.5%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "4%",
              padding: "0 1.8%",
            }}
          >
            {/* Left Door Poster */}
            <div
              ref={leftPosterRef}
              style={{ opacity: 0, transform: "translateX(0%)" }}
              className="flex h-[76%] w-[46%] flex-col items-center justify-center rounded-sm border-[1.5px] border-[#00072D] bg-[#FFFDF7]/95 p-1.5 text-center shadow-md"
            >
              <span
                className="text-[6.5px] font-bold uppercase tracking-wider text-[#538FDD]"
                style={{ fontFamily: "'Zen Maru Gothic', sans-serif" }}
              >
                WEHack 2027
              </span>
              <p
                className="mt-0.5 text-[8.5px] font-bold leading-tight text-[#00072D]"
                style={{ fontFamily: "'Zen Maru Gothic', sans-serif" }}
              >
                Poster 1 Content
              </p>
            </div>

            {/* Right Door Poster */}
            <div
              ref={rightPosterRef}
              style={{ opacity: 0, transform: "translateX(0%)" }}
              className="flex h-[76%] w-[46%] flex-col items-center justify-center rounded-sm border-[1.5px] border-[#00072D] bg-[#FFFDF7]/95 p-1.5 text-center shadow-md"
            >
              <span
                className="text-[6.5px] font-bold uppercase tracking-wider text-[#E88D9C]"
                style={{ fontFamily: "'Zen Maru Gothic', sans-serif" }}
              >
                Store Hours
              </span>
              <p
                className="mt-0.5 text-[8.5px] font-bold leading-tight text-[#00072D]"
                style={{ fontFamily: "'Zen Maru Gothic', sans-serif" }}
              >
                Poster 2 Content
              </p>
            </div>
          </div>
        </div>

        {/* 5. Entry Hero Title Overlay */}
        <div
          ref={heroTextRef}
          className="jumboText-container jumbotron-text-overlay absolute inset-0"
          style={{
            opacity: 1,
            transform: "translateY(0px)",
            zIndex: 5,
          }}
        >
          <div className="jumbo-group mt-10 flex flex-col items-start md:ml-[1rem] md:mt-[2.5rem]">
            <h1
              className="my-3 text-5xl tracking-wider sm:text-7xl md:text-8xl lg:text-9xl"
              style={{
                fontFamily: "'Gang of Three', fantasy, cursive",
                color: "#142952",
                textShadow: `
                  -2px -2px 0 #FFFFFF,
                  2px -2px 0 #FFFFFF,
                  -2px  2px 0 #FFFFFF,
                  2px  2px 0 #FFFFFF,
                  0px -2px 0 #FFFFFF,
                  0px  2px 0 #FFFFFF,
                  -2px  0px 0 #FFFFFF,
                  2px  0px 0 #FFFFFF,
                  0 0 18px rgba(255, 255, 255, 0.75)
                `,
              }}
            >
              A Trip to WEMart
            </h1>

            <h2
              className="mt-1 text-lg tracking-wider sm:text-2xl md:text-3xl lg:text-4xl"
              style={{
                fontFamily: "'Gang of Three', fantasy, cursive",
                color: "#538FDD",
                fontWeight: 500,
                textShadow: `
                  -1px -1px 0 #FFFFFF,
                  1px -1px 0 #FFFFFF,
                  -1px  1px 0 #FFFFFF,
                  1px  1px 0 #FFFFFF,
                  0px -1px 0 #FFFFFF,
                  0px  1px 0 #FFFFFF,
                  -1px  0px 0 #FFFFFF,
                  1px  0px 0 #FFFFFF,
                  0 0 18px rgba(255, 255, 255, 0.75)
                `,
              }}
            >
              April 17-18
            </h2>
          </div>
        </div>

        {/* 6. Outro Farewell Message Overlay */}
        <div
          ref={exitMessageRef}
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0,
            zIndex: 6,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 1.5rem",
            textAlign: "center",
          }}
        >
          <p
            className="text-3xl tracking-wider sm:text-5xl md:text-6xl"
            style={{
              fontFamily: "'Gang of Three', fantasy, cursive",
              color: "#FFFDF7",
              textShadow: "0 4px 24px rgba(0, 7, 45, 0.85)",
            }}
          >
            Thank you for visiting WEMart,
          </p>
          <p
            className="mt-2 text-2xl tracking-wider sm:text-4xl md:text-5xl"
            style={{
              fontFamily: "'Gang of Three', fantasy, cursive",
              color: "#EFB5D5",
              textShadow: "0 4px 24px rgba(0, 7, 45, 0.85)",
            }}
          >
            come back soon!
          </p>
        </div>

        {/* 7. White Flash Transition */}
        <div
          ref={whiteFlashRef}
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "#FFFFFF",
            opacity: 0,
            zIndex: 7,
          }}
        />
      </div>

      {/* =================================================================
          SCROLLABLE DOCUMENT FLOW (z-10 above fixed stage)
      ================================================================== */}
      <div style={{ position: "relative", zIndex: 10 }}>
        {/* Entry Runway */}
        <section
          ref={entryRef}
          id="home"
          style={{ height: "420vh", width: "100%", pointerEvents: "none" }}
        />

        {/* Main Page Sections (About, Gallery, Stats, Testimonials, Sponsor, Donations, FAQ, Team) */}
        <div ref={contentWrapperRef} className="relative w-full">
          {children}
        </div>

        {/* Exit / Outro Runway */}
        <section
          ref={exitRef}
          id="goodbye"
          style={{ height: "440vh", width: "100%", pointerEvents: "none" }}
        />

        {/* Closing Footer */}
        <footer
          className="relative w-full border-t-2 border-[#538FDD] bg-[#00072D] px-6 py-12 text-[#FFFDF7]"
          style={{ fontFamily: "'IBM Plex Mono', monospace" }}
        >
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="text-center sm:text-left">
              <p className="text-lg font-bold tracking-wider text-[#EFB5D5]">
                WEHack 2027 &bull; A Trip to WEMart
              </p>
              <p className="mt-1 text-xs text-[#C5D9EB]">
                April 17–18, 2027 &bull; University of Texas at Dallas
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6 text-xs uppercase tracking-widest text-[#C5D9EB]">
              <a href="#about-wehack" className="hover:text-[#EFB5D5]">
                About
              </a>
              <a href="#Sponsor" className="hover:text-[#EFB5D5]">
                Sponsors
              </a>
              <a href="#FAQ" className="hover:text-[#EFB5D5]">
                FAQ
              </a>
              <a
                href="http://hackp.ac/coc"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#EFB5D5]"
              >
                MLH Code of Conduct
              </a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}