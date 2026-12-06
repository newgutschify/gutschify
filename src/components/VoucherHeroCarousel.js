"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";

// =========================================================
// APNI HD BANNER IMAGES YAHAN LAGAYEIN (Recommended: 1600x550)
// Local image ke liye: "/banners/banner1.jpg"
// =========================================================
const HD_BANNERS = [
  {
    id: "hd-1",
    image_url:
      "banner (1).webp",
    alt: "Shopping Deals Banner",
    link: "/gutscheine/sonder-angebote",
  },
  {
    id: "hd-2",
    image_url:
      "banner (2).webp",
    alt: "Fashion Gutscheine Banner",
    link: "/gutscheine/kategorien",
  },
  {
    id: "hd-3",
    image_url:
      "banner (3).webp",
    alt: "Technik Rabattcodes Banner",
    link: "/gutscheine/geschaeft",
  },
];

export default function VoucherHeroCarousel() {
  const slides = HD_BANNERS;
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const canvasRef = useRef(null);
  const imgRef = useRef(null);
  const animFrameRef = useRef(null);
  const isAnimatingRef = useRef(false);

  const total = slides.length;
  const prevIndex = (current - 1 + total) % total;
  const nextIndex = (current + 1) % total;

  // =========================================================
  // TRUE IMAGE-TO-PARTICLE DISINTEGRATION TRANSITION
  // =========================================================
  const triggerImageDisintegrate = useCallback((nextIdx, direction = 1) => {
    if (isAnimatingRef.current || nextIdx === current) return;

    const canvas = canvasRef.current;
    const imgEl = imgRef.current;

    if (!canvas || !imgEl || !imgEl.complete || imgEl.naturalWidth === 0) {
      setCurrent(nextIdx);
      return;
    }

    const rect = canvas.getBoundingClientRect();
    const cw = Math.round(rect.width);
    const ch = Math.round(rect.height);
    if (cw === 0 || ch === 0) {
      setCurrent(nextIdx);
      return;
    }

    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext("2d");

    // 1. Capture current image (exact object-cover fit) onto an offscreen canvas
    const offscreen = document.createElement("canvas");
    offscreen.width = cw;
    offscreen.height = ch;
    const offCtx = offscreen.getContext("2d");

    const imgRatio = imgEl.naturalWidth / imgEl.naturalHeight;
    const canvasRatio = cw / ch;
    let drawW, drawH, offsetX, offsetY;

    if (imgRatio > canvasRatio) {
      drawH = ch;
      drawW = ch * imgRatio;
      offsetX = (cw - drawW) / 2;
      offsetY = 0;
    } else {
      drawW = cw;
      drawH = cw / imgRatio;
      offsetX = 0;
      offsetY = (ch - drawH) / 2;
    }

    try {
      offCtx.drawImage(imgEl, offsetX, offsetY, drawW, drawH);
    } catch {
      setCurrent(nextIdx);
      return;
    }

    // 2. Break the current image into small square particles (32 x 14 = 448 pieces)
    const cols = cw < 640 ? 18 : 32;
    const rows = cw < 640 ? 10 : 14;
    const tileW = cw / cols;
    const tileH = ch / rows;

    const particles = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        // Stagger delay so particles dissolve in a smooth wave across the image
        const colProgress = direction === 1 ? c / cols : (cols - 1 - c) / cols;
        const delay = Math.floor(colProgress * 22 + Math.random() * 8);

        particles.push({
          sx: c * tileW,
          sy: r * tileH,
          sw: tileW,
          sh: tileH,
          x: c * tileW,
          y: r * tileH,
          vx: direction * (2.5 + Math.random() * 6.5),
          vy: (Math.random() - 0.55) * 5.5,
          scale: 1,
          alpha: 1,
          rotation: 0,
          vRot: (Math.random() - 0.5) * 0.16,
          delay,
        });
      }
    }

    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    isAnimatingRef.current = true;

    // Draw full old image on frame 0, then swap underlying <img> to the new image
    ctx.drawImage(offscreen, 0, 0);
    setCurrent(nextIdx);

    let frame = 0;

    const animate = () => {
      ctx.clearRect(0, 0, cw, ch);
      frame++;

      let anyAlive = false;

      for (const p of particles) {
        if (frame < p.delay) {
          // Particle hasn't detached yet — keep drawing it intact
          anyAlive = true;
          ctx.drawImage(offscreen, p.sx, p.sy, p.sw, p.sh, p.x, p.y, p.sw + 0.5, p.sh + 0.5);
          continue;
        }

        // Fly apart, shrink into tiny particle, and fade out
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.12; // subtle float/gravity
        p.scale *= 0.92;
        p.alpha -= 0.045;
        p.rotation += p.vRot;

        if (p.alpha > 0.02 && p.scale > 0.08) {
          anyAlive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x + p.sw / 2, p.y + p.sh / 2);
          ctx.rotate(p.rotation);
          const w = p.sw * p.scale;
          const h = p.sh * p.scale;
          ctx.drawImage(offscreen, p.sx, p.sy, p.sw, p.sh, -w / 2, -h / 2, w, h);
          ctx.restore();
        }
      }

      if (anyAlive && frame < 75) {
        animFrameRef.current = requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, cw, ch);
        isAnimatingRef.current = false;
      }
    };

    animFrameRef.current = requestAnimationFrame(animate);
  }, [current]);

  useEffect(() => {
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  // Auto-slide every 5 seconds
  useEffect(() => {
    if (paused || total <= 1) return;
    const timer = setInterval(() => {
      triggerImageDisintegrate((current + 1) % total, 1);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused, total, current, triggerImageDisintegrate]);

  const goPrev = () => triggerImageDisintegrate(prevIndex, -1);
  const goNext = () => triggerImageDisintegrate(nextIndex, 1);

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full overflow-hidden py-3 sm:py-5"
    >
      <div className="relative w-full flex items-center justify-center px-[10px]">
        {/* LEFT PEEKING SLIDE (10px gap) */}
        <div
          onClick={goPrev}
          className="hidden lg:block absolute left-0 -translate-x-[calc(100%-36px)] xl:-translate-x-[calc(100%-56px)] w-[86%] h-[320px] xl:h-[400px] rounded-2xl overflow-hidden opacity-45 blur-[1.5px] cursor-pointer transition-all duration-500 hover:opacity-75 select-none"
        >
          <img
            src={slides[prevIndex].image_url}
            alt={slides[prevIndex].alt}
            className="w-full h-full object-cover"
          />
        </div>

        {/* CENTER BIG HD BANNER */}
        <div className="relative z-20 w-full lg:w-[calc(100%-92px)] xl:w-[calc(100%-132px)] max-w-[1440px] h-[220px] sm:h-[320px] md:h-[380px] lg:h-[440px] xl:h-[490px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl shadow-[#0b1f38]/20 border border-white/80 bg-[#0b1f38]">
          <Link href={slides[current].link || "#"} className="block w-full h-full">
            <img
              ref={imgRef}
              crossOrigin="anonymous"
              src={slides[current].image_url}
              alt={slides[current].alt}
              className="w-full h-full object-cover"
            />
          </Link>

          {/* IMAGE-PARTICLE DISINTEGRATION CANVAS */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none z-20"
          />

          {/* LEFT ARROW */}
          <button
            onClick={(e) => {
              e.preventDefault();
              goPrev();
            }}
            aria-label="Vorheriger Banner"
            className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#ff6b00]/95 hover:bg-[#e66000] text-white shadow-lg flex items-center justify-center transition transform hover:scale-110 active:scale-95"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>

          {/* RIGHT ARROW */}
          <button
            onClick={(e) => {
              e.preventDefault();
              goNext();
            }}
            aria-label="Nächster Banner"
            className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#ff6b00]/95 hover:bg-[#e66000] text-white shadow-lg flex items-center justify-center transition transform hover:scale-110 active:scale-95"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>

          {/* BOTTOM PILL DOTS */}
          <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-lg">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => triggerImageDisintegrate(idx, idx >= current ? 1 : -1)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === current
                    ? "w-7 bg-[#ff6b00]"
                    : "w-1.5 bg-slate-300 hover:bg-slate-500"
                }`}
              />
            ))}
          </div>
        </div>

        {/* RIGHT PEEKING SLIDE (10px gap) */}
        <div
          onClick={goNext}
          className="hidden lg:block absolute right-0 translate-x-[calc(100%-36px)] xl:translate-x-[calc(100%-56px)] w-[86%] h-[320px] xl:h-[400px] rounded-2xl overflow-hidden opacity-45 blur-[1.5px] cursor-pointer transition-all duration-500 hover:opacity-75 select-none"
        >
          <img
            src={slides[nextIndex].image_url}
            alt={slides[nextIndex].alt}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}