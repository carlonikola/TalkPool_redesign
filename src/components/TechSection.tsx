"use client";

import { useRef, useEffect, useState } from "react";

const TECH_AREAS = [
  {
    area: "5G & LTE",
    description: "End-to-end support for 5G NR, LTE-A, and legacy 2G/3G networks across multi-vendor environments.",
    tags: ["NSA/SA Architecture", "Massive MIMO", "Small Cells", "DAS"],
    color: "#0ea5e9",
  },
  {
    area: "IoT Networks",
    description: "Purpose-built infrastructure for industrial IoT — NB-IoT, LTE-M, LoRaWAN, and private LTE solutions.",
    tags: ["NB-IoT", "LoRaWAN", "Private LTE", "LPWAN"],
    color: "#22d3ee",
  },
  {
    area: "Energy Systems",
    description: "Intelligent power management for remote sites — solar, lithium, hybrid — with real-time monitoring.",
    tags: ["Solar Hybrid", "Lithium-Ion", "RMS", "Generator Mgmt"],
    color: "#10b981",
  },
  {
    area: "Network OSS/BSS",
    description: "Integration with OSS/BSS platforms for automated provisioning, fault management, and performance.",
    tags: ["NetCracker", "Ericsson ENM", "Nokia NetAct", "Custom APIs"],
    color: "#8b5cf6",
  },
];

export function TechSection() {
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="relative py-32"
      style={{ background: "var(--bg-secondary)" }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(14,165,233,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={ref}
          className="text-center mb-16 transition-all duration-700"
          style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)" }}
        >
          <div className="section-tag mb-6 mx-auto" style={{ width: "fit-content" }}>
            Technology Stack
          </div>
          <h2
            className="text-4xl lg:text-5xl font-bold mb-5"
            style={{ color: "#f8fafc", letterSpacing: "-0.03em" }}
          >
            Built on{" "}
            <span className="gradient-text-blue">deep expertise</span>
          </h2>
          <p className="text-base max-w-2xl mx-auto" style={{ color: "#64748b" }}>
            Across every generation of wireless technology, we bring certified
            expertise and hands-on deployment experience.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-4">
          {TECH_AREAS.map((area, i) => (
            <div
              key={area.area}
              onClick={() => setActive(i)}
              className="rounded-2xl p-6 cursor-pointer transition-all duration-500"
              style={{
                background: active === i ? `${area.color}0d` : "rgba(6,13,31,0.4)",
                border: active === i ? `1px solid ${area.color}30` : "1px solid rgba(148,163,184,0.08)",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(30px)",
                transitionDelay: `${i * 80}ms`,
                boxShadow: active === i ? `0 0 30px ${area.color}10` : "none",
              }}
            >
              <div
                className="text-xs font-bold uppercase tracking-widest mb-3"
                style={{ color: area.color, letterSpacing: "0.1em" }}
              >
                {area.area}
              </div>
              <p className="text-sm leading-relaxed mb-5" style={{ color: "#64748b" }}>
                {area.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {area.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-1 rounded-full font-medium"
                    style={{
                      background: `${area.color}10`,
                      color: area.color,
                      border: `1px solid ${area.color}20`,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
