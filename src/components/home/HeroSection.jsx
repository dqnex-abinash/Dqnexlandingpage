import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Image as ImageIcon } from "lucide-react";

import clinicImg from "../../assets/Dqnex landing page images/Banner animation images/Clinic Website UI UX Design.jpeg";
import creativeImg from "../../assets/Dqnex landing page images/Banner animation images/Creative Design Inspiration & Visual Ideas.jpeg";
import kineticImg from "../../assets/Dqnex landing page images/Banner animation images/KINETIC _ SMM STUDIO WEBSITE _ DESIGN BY_SHIVAA.jpeg";
import sareeImg from "../../assets/Dqnex landing page images/Banner animation images/luxury typography design canva _ Indian Saree.jpeg";
import nrazImg from "../../assets/Dqnex landing page images/Banner animation images/Nraz - Visual First Landing Page Design.jpeg";
import sustainableImg from "../../assets/Dqnex landing page images/Banner animation images/Sustainable Web Design_ Innovative & Eco-Conscious UX_UI.jpeg";
import synaisImg from "../../assets/Dqnex landing page images/Banner animation images/Synais ΓÇö Financial Management Website Design.jpeg";
import webDesignImg from "../../assets/Dqnex landing page images/Banner animation images/Web design.jpeg";
import travelImg from "../../assets/Dqnex landing page images/Banner animation images/_ (1).jpeg";

/**
 * SHOWCASE CARDS
 * - Images are cropped from the top (object-cover object-top).
 * - Cards with an empty `src` show the placeholder.
 */
const marqueeItems = [
  { id: 1, label: "Synora Clinic", tag: "Healthcare Portal", src: clinicImg, h: 420 },
  { id: 2, label: "Evora Design", tag: "Brand & Design", src: creativeImg, h: 410 },
  { id: 3, label: "Kinetic Studio", tag: "Creative Agency", src: kineticImg, h: 400 },
  { id: 4, label: "Indra Couture", tag: "Luxury Commerce", src: sareeImg, h: 415 },
  { id: 5, label: "Nraz Smart Glass", tag: "Product Showcase", src: nrazImg, h: 408 },
  { id: 6, label: "GreenMo Tech", tag: "Sustainability SaaS", src: sustainableImg, h: 432 },
  { id: 7, label: "Synais Finance", tag: "FinTech Platform", src: synaisImg, h: 445 },
  { id: 8, label: "Axial Studio", tag: "AI & Digital", src: webDesignImg, h: 430 },
  { id: 9, label: "SkyWings Travel", tag: "Travel Booking", src: travelImg, h: 418 },
];

// 4 copies = 32 cards, so the strip fills even very wide screens and wraps seamlessly
const REPEAT = 4;
const cards = Array.from({ length: REPEAT }, () => marqueeItems).flat();
const N = cards.length;

const capabilityStrip = [
  { label: "Custom Websites", href: "/services/engineering" },
  { label: "Web applications", href: "/services/advisory" },
  { label: "Mobile applications", href: "/services/ai-engineering" },
  { label: "Dqnex Platform", href: "/platforms/erpnex" },
];

/* ── Tuning knobs (measured from the reference screenshots, CSS px) ── */
const CARD_W = 300; // flat card width (final on-screen width is set by WIDTH_* below)
const GAP = 14; // visible gap between neighbouring cards
const WIDTH_CENTER = 105; // on-screen card width in the middle
const WIDTH_EDGE_GAIN = 75; // extra on-screen width towards the edges
const SCALE_MIN = 0.38; // card height scale in the middle
const SCALE_GROWTH = 0.46; // extra height scale towards the edges
const SCALE_CURVE = 1.35;
const MAX_TILT_DEG = 62; // inward tilt at the edges
const PERSPECTIVE_PX = 260; // smaller = stronger 3D
const SPEED_PX_PER_SEC = 34;

const HeroSection = () => {
  const stageRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let pos = 0; // scroll position in "card units"
    let lastTime = performance.now();
    let rafId;
    let appliedK = 0;
    let vw = stage.clientWidth || window.innerWidth || 1280;
    const isVisibleArr = new Array(N).fill(false);
    const zIndexArr = new Array(N).fill("");

    const updateViewport = () => {
      vw = stage.clientWidth || window.innerWidth || 1280;
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(updateViewport)
        : null;
    if (resizeObserver) resizeObserver.observe(stage);
    window.addEventListener("resize", updateViewport, { passive: true });

    const applySizes = (k) => {
      if (k === appliedK) return;
      appliedK = k;
      stage.style.perspective = `${PERSPECTIVE_PX * k}px`;
      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        card.style.width = `${CARD_W * k}px`;
        card.style.height = `${cards[i].h * k}px`;
      });
    };

    // Exact on-screen left/right edges of a card whose centre sits at X (px from the
    // screen centre), including the perspective stretch of the tilted card.
    const edges = (X, cx, sx, k) => {
      const n = Math.min(Math.abs(X) / cx, 1.4);
      const m = Math.min(n, 1.1);
      const s = SCALE_MIN + SCALE_GROWTH * Math.pow(m, SCALE_CURVE);
      const th = (MAX_TILT_DEG * Math.min(n, 1.15) * Math.PI) / 180;
      const phi = -(X < 0 ? -1 : 1) * th;
      const hw = (CARD_W * k * s * sx) / 2;
      const c = Math.cos(phi);
      const sn = Math.sin(phi);
      const P = PERSPECTIVE_PX * k;
      return {
        s,
        sx,
        phi,
        L: ((X - hw * c) * P) / (P - hw * sn),
        R: ((X + hw * c) * P) / (P + hw * sn),
      };
    };

    // Pick the horizontal squeeze (sx) so the card ends up the on-screen width we want
    const fit = (X, cx, k) => {
      const n = Math.min(Math.abs(X) / cx, 1.4);
      const target =
        (WIDTH_CENTER + WIDTH_EDGE_GAIN * Math.pow(Math.min(n, 1.1), 1.3)) * k;
      let lo = 0.1;
      let hi = 2.2;
      for (let i = 0; i < 14; i++) {
        const mid = (lo + hi) / 2;
        const e = edges(X, cx, mid, k);
        if (e.R - e.L > target) hi = mid;
        else lo = mid;
      }
      return edges(X, cx, (lo + hi) / 2, k);
    };

    // Place the next card so its left edge sits exactly GAP after the previous right edge
    const solveRight = (prevR, cx, k) => {
      let X = prevR + (GAP + WIDTH_CENTER / 2) * k;
      let e = fit(X, cx, k);
      for (let i = 0; i < 8; i++) {
        X += prevR + GAP * k - e.L;
        e = fit(X, cx, k);
      }
      return { X, e };
    };
    const solveLeft = (prevL, cx, k) => {
      let X = prevL - (GAP + WIDTH_CENTER / 2) * k;
      let e = fit(X, cx, k);
      for (let i = 0; i < 8; i++) {
        X += prevL - GAP * k - e.R;
        e = fit(X, cx, k);
      }
      return { X, e };
    };

    const tick = (now) => {
      const dt = Math.min(0.033, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      const cx = vw / 2;
      const k = vw < 640 ? 0.72 : 1;
      applySizes(k);

      const p0 = (WIDTH_CENTER + GAP) * k;
      pos = (pos + (SPEED_PX_PER_SEC / p0) * dt) % N;

      const base = Math.floor(pos + 0.5);
      const f = pos - base;

      // Lay the cards out from the centre outwards
      const placed = {};
      const X0 = -f * p0;
      const e0 = fit(X0, cx, k);
      placed[0] = { X: X0, e: e0 };

      let prevR = e0.R;
      for (let j = 1; j < N / 2; j++) {
        const r = solveRight(prevR, cx, k);
        placed[j] = r;
        prevR = r.e.R;
        if (Math.abs(r.X) > cx * 1.7) break;
      }
      let prevL = e0.L;
      for (let j = -1; j > -N / 2; j--) {
        const r = solveLeft(prevL, cx, k);
        placed[j] = r;
        prevL = r.e.L;
        if (Math.abs(r.X) > cx * 1.7) break;
      }

      const nextVisible = new Set();

      Object.keys(placed).forEach((key) => {
        const j = Number(key);
        const { X, e } = placed[j];
        if (Math.abs(X) > cx * 1.6) return;
        const idx = (((base + j) % N) + N) % N;
        const card = cardRefs.current[idx];
        if (!card) return;
        nextVisible.add(idx);
        if (!isVisibleArr[idx]) {
          card.style.visibility = "visible";
          isVisibleArr[idx] = true;
        }
        const zStr = String(Math.round(e.s * 50));
        if (zIndexArr[idx] !== zStr) {
          card.style.zIndex = zStr;
          zIndexArr[idx] = zStr;
        }
        card.style.transform = `translate3d(${(cx + X).toFixed(3)}px, 0, 0) translate(-50%, -50%) rotateY(${((e.phi * 180) / Math.PI).toFixed(3)}deg) scale(${(e.s * e.sx).toFixed(4)}, ${e.s.toFixed(4)})`;
      });

      for (let i = 0; i < N; i++) {
        if (!nextVisible.has(i) && isVisibleArr[i]) {
          const card = cardRefs.current[i];
          if (card) card.style.visibility = "hidden";
          isVisibleArr[i] = false;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener("resize", updateViewport);
    };
  }, []);

  return (
    <section className="relative flex w-full flex-col items-center overflow-hidden bg-[#050c1a] pt-32 text-white sm:pt-36 md:pt-40">
      {/* Top blue glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[780px] bg-[radial-gradient(ellipse_70%_75%_at_50%_0%,rgba(86,136,224,0.75)_0%,rgba(40,80,160,0.5)_30%,rgba(14,32,70,0.35)_60%,transparent_85%)]" />

      {/* ── HERO COPY & CTAs ───────────────────────────────────── */}
      <div className="relative z-10 mx-auto flex w-full max-w-[960px] flex-col items-center px-6 text-center">
        <h1 className="text-[34px] font-medium leading-[1.12] tracking-[-0.02em] text-white sm:text-[46px] md:text-[58px] lg:text-[64px]">
          Websites for your{" "}
          <span className="text-[#78a6f7]">customers</span>.
          <br />
          Software for your team.
        </h1>

        <p className="mx-auto mt-6 max-w-[650px] text-[16px] font-normal leading-[1.55] text-white/85 sm:text-[18px]">
          Make it easier for customers to find what they need and give
          <br className="hidden sm:block" /> your team better tools for the work
          behind the scenes.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4">
          <a
            href="#solutions"
            className="group inline-flex h-[48px] items-center justify-center gap-2 rounded-full border border-white/60 bg-[#4779c6] px-7 text-[14px] font-medium text-white shadow-[0_0_0_3px_rgba(71,121,198,0.25),0_10px_28px_rgba(49,130,224,0.35)] transition-all duration-300 hover:bg-[#5487d6]"
          >
            <span>Explore solutions</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>

          <Link
            to="/contact#contact-form"
            className="inline-flex h-[48px] items-center justify-center rounded-full border border-white/15 bg-[#1b2433] px-7 text-[14px] font-medium text-white/90 transition-all duration-300 hover:border-white/30 hover:bg-[#232f42] hover:text-white"
          >
            Discuss your project
          </Link>
        </div>
      </div>

      {/* ── 3D CONCAVE SHOWCASE ──
          Sits ~4px under the buttons and ~8px above the capability line, like the
          reference. No overflow-hidden on purpose: the tall edge cards rise up next to
          the buttons. The <section> already clips sideways. */}
      <div
        ref={stageRef}
        className="relative z-10 mt-12 h-[225px] w-full sm:mt-16 sm:h-[300px] md:mt-20"
        style={{ perspective: `${PERSPECTIVE_PX}px`, perspectiveOrigin: "50% 50%" }}
      >
        {cards.map((item, idx) => (
          <div
            key={`${item.id}-${idx}`}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            className="absolute left-0 top-1/2 flex flex-col items-center justify-center overflow-hidden rounded-[12px] border border-white/35 bg-gradient-to-br from-[#13223b] via-[#0c1628] to-[#080f1d] shadow-[0_14px_34px_rgba(0,0,0,0.55)] will-change-transform"
            style={{
              width: CARD_W,
              height: item.h,
              transformOrigin: "center center",
              backfaceVisibility: "hidden",
              contain: "layout style paint",
              visibility: "hidden",
            }}
          >
            {item.src ? (
              <img
                src={item.src}
                alt={item.label}
                draggable={false}
                decoding="async"
                className="h-full w-full select-none object-cover object-top"
              />
            ) : (
              <div className="flex flex-col items-center gap-2.5 px-4 text-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                  <ImageIcon className="h-5 w-5" />
                </div>
                <span className="text-[13px] font-medium text-white/85">
                  {item.label}
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-white/55">
                  {item.tag}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* ── 4-COLUMN CAPABILITY STRIP ──────────────────────────── */}
      <div className="relative z-10 mx-auto mt-14 w-full max-w-[1400px] px-6 sm:mt-16 sm:px-10">
        <div className="grid grid-cols-2 gap-4 border-t border-white/15 py-5 sm:flex sm:items-center sm:justify-between">
          {capabilityStrip.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              className="text-[13.5px] font-normal text-white/60 transition-colors hover:text-white/95"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;