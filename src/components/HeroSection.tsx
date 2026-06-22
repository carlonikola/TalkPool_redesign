"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { NetworkCanvas } from "./NetworkCanvas";

function Counter({ end, duration = 2000, suffix = "" }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          const start = performance.now();
          const animate = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration, started]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ background: "#030712" }}
    >
      {/* Real photo — right half, darkened heavily */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 grid-bg opacity-40 z-10" />

        {/* Photo positioned on the right */}
        <div
          className="absolute right-0 top-0 bottom-0 w-full lg:w-3/5"
          style={{ zIndex: 1 }}
        >
          <Image
            src="/tower.png"
            alt="Telecom infrastructure towers"
            fill
            priority
            style={{
              objectFit: "cover",
              objectPosition: "center center",
            }}
          />
          {/* Dark overlay on photo */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, rgba(3,7,18,1) 0%, rgba(3,7,18,0.85) 30%, rgba(3,7,18,0.5) 70%, rgba(3,7,18,0.3) 100%)",
            }}
          />
          {/* Top/bottom fade */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(3,7,18,0.6) 0%, transparent 20%, transparent 70%, rgba(3,7,18,1) 100%)",
            }}
          />
        </div>

        {/* Left solid dark zone */}
        <div
          className="absolute left-0 top-0 bottom-0 w-1/2 hidden lg:block"
          style={{ background: "#030712", zIndex: 2 }}
        />
        {/* Blend edge */}
        <div
          className="absolute top-0 bottom-0 hidden lg:block"
          style={{
            left: "calc(50% - 120px)",
            width: "240px",
            background: "linear-gradient(to right, #030712, transparent)",
            zIndex: 3,
          }}
        />

        {/* Blue accent glow */}
        <div
          className="absolute"
          style={{
            top: "10%",
            right: "10%",
            width: "600px",
            height: "600px",
            background: "radial-gradient(ellipse, rgba(14,165,233,0.12) 0%, transparent 70%)",
            zIndex: 5,
            pointerEvents: "none",
          }}
        />
      </div>

      {/* Network canvas overlay on photo */}
      <div
        className="absolute right-0 top-0 bottom-0 w-full lg:w-3/5"
        style={{ zIndex: 6, opacity: 0.4, mixBlendMode: "screen" }}
      >
        <NetworkCanvas />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-20">
        <div className="max-w-2xl">
          {/* Tag */}
          <div className="section-tag mb-8">
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ background: "#22d3ee" }}
            />
            Professional Network Services
          </div>

          {/* Headline */}
          <h1
            className="font-bold leading-none mb-6"
            style={{
              fontSize: "clamp(2.8rem, 6vw, 5.5rem)",
              letterSpacing: "-0.04em",
              lineHeight: "1.03",
            }}
          >
            <span style={{ color: "#f8fafc" }}>Infrastructure</span>
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #0ea5e9 0%, #22d3ee 60%, #38bdf8 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              for a smarter
            </span>
            <br />
            <span style={{ color: "#f8fafc" }}>future.</span>
          </h1>

          {/* Subheadline */}
          <p
            className="text-base lg:text-lg leading-relaxed mb-10 max-w-lg"
            style={{ color: "#64748b" }}
          >
            Talkpool designs, deploys, and sustains the telecom networks that
            power global connectivity — from 5G rollouts to IoT ecosystems and
            sustainable site management.
          </p>

          {/* CTA group */}
          <div className="flex flex-wrap gap-4 mb-16">
            <a href="#services" className="btn-primary">
              Explore Services
            </a>
            <a href="#contact" className="btn-secondary flex items-center gap-2">
              Schedule a Call
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap gap-10 lg:gap-14">
            {[
              { value: 5000, suffix: "+", label: "Sites Sustainable" },
              { value: 20, suffix: "+", label: "Years Experience" },
              { value: 40, suffix: "+", label: "Countries Served" },
            ].map((stat) => (
              <div key={stat.label}>
                <div
                  className="font-black tabular-nums"
                  style={{
                    fontSize: "clamp(2rem, 3.5vw, 3rem)",
                    letterSpacing: "-0.04em",
                    background: "linear-gradient(90deg, #0ea5e9, #22d3ee)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  <Counter end={stat.value} suffix={stat.suffix} />
                </div>
                <div
                  className="text-xs mt-1 font-medium tracking-wide"
                  style={{ color: "#475569" }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
        style={{ color: "#334155" }}
      >
        <span className="text-xs font-medium" style={{ letterSpacing: "0.15em" }}>
          SCROLL
        </span>
        <div
          className="w-px h-10"
          style={{
            background: "linear-gradient(to bottom, rgba(14,165,233,0.5), transparent)",
          }}
        />
      </div>
    </section>
  );
}
