"use client";

import { useRef, useEffect, useState } from "react";

const STATS = [
  { value: 5000, suffix: "+", label: "Sites Made Sustainable", description: "Telecom sites transitioned to energy-efficient operations" },
  { value: 20, suffix: "+", label: "Years of Expertise", description: "Deep domain knowledge across the telecom value chain" },
  { value: 40, suffix: "+", label: "Countries Served", description: "Global reach with local execution capability" },
  { value: 99.9, suffix: "%", label: "Network Uptime", description: "Industry-leading reliability for managed infrastructure" },
];

function AnimatedStat({ stat, delay, visible }: { stat: typeof STATS[0]; delay: number; visible: boolean }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (visible && !started) {
      const timer = setTimeout(() => {
        setStarted(true);
        const duration = 1800;
        const start = performance.now();
        const end = stat.value;
        const animate = (now: number) => {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 4);
          setCount(parseFloat((eased * end).toFixed(1)));
          if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [visible, started, stat.value, delay]);

  const display = stat.value % 1 === 0 ? Math.floor(count).toLocaleString() : count.toFixed(1);

  return display;
}

export function StatsSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="relative py-24"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* Divider line with glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-3/4 max-w-2xl"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(14,165,233,0.5), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={ref}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4"
        >
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className="relative text-center lg:text-left transition-all duration-700"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(30px)",
                transitionDelay: `${i * 100}ms`,
              }}
            >
              {/* Vertical separator */}
              {i > 0 && (
                <div
                  className="hidden lg:block absolute left-0 top-4 bottom-4 w-px"
                  style={{ background: "rgba(148,163,184,0.08)" }}
                />
              )}
              <div
                className="text-4xl lg:text-5xl xl:text-6xl font-black mb-2 tabular-nums"
                style={{
                  background: "linear-gradient(135deg, #f8fafc 0%, #0ea5e9 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  letterSpacing: "-0.04em",
                }}
              >
                <AnimatedStat stat={stat} delay={i * 150} visible={visible} />
                {stat.suffix}
              </div>
              <div
                className="text-sm font-semibold mb-1"
                style={{ color: "#f8fafc" }}
              >
                {stat.label}
              </div>
              <div className="text-xs leading-relaxed" style={{ color: "#475569" }}>
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
