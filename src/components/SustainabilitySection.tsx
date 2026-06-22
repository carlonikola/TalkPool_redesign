"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";

const PILLARS = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" stroke="#10b981" strokeWidth="1.5" />
        <path d="M8 12c0-2.21 1.79-4 4-4s4 1.79 4 4-1.79 4-4 4-4-1.79-4-4z" fill="#10b981" opacity="0.3" />
        <path d="M12 6v2M12 16v2M6 12H8M16 12h2" stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: "Green Energy Transition",
    description:
      "Converting diesel-dependent sites to solar, wind, and hybrid power systems — reducing emissions and operational costs simultaneously.",
    stat: "60%",
    statLabel: "Avg. Energy Reduction",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" stroke="#10b981" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M13 13l6 6" stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: "Carbon Footprint Tracking",
    description:
      "Real-time ESG dashboards and carbon accounting for every managed site — fully aligned with EU taxonomy and international reporting standards.",
    stat: "5,000+",
    statLabel: "Sites Decarbonized",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 20V10M17 20V4M7 20v-6" stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: "Circular Asset Management",
    description:
      "Lifecycle extension programs for tower equipment — refurbishment over replacement, extending asset life and minimizing electronic waste.",
    stat: "40%",
    statLabel: "Waste Reduction",
  },
];

export function SustainabilitySection() {
  const [visible, setVisible] = useState(false);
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
      id="sustainability"
      className="relative py-32 overflow-hidden"
      style={{ background: "var(--bg-secondary)" }}
    >
      {/* Background — tower photo top-right */}
      <div className="absolute top-0 right-0 w-1/2 h-72 overflow-hidden hidden lg:block">
        <Image
          src="/tower.png"
          alt=""
          fill
          style={{ objectFit: "cover", objectPosition: "center 40%" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(6,13,31,0) 0%, rgba(6,13,31,0.7) 60%, rgba(6,13,31,1) 100%), linear-gradient(to left, rgba(6,13,31,0) 0%, rgba(6,13,31,0.6) 50%, rgba(6,13,31,1) 100%)",
          }}
        />
      </div>
      <div
        className="absolute inset-0 dot-grid"
        style={{ opacity: 0.3 }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 0% 50%, rgba(16,185,129,0.06) 0%, transparent 60%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left content */}
          <div
            ref={ref}
            className="transition-all duration-700"
            style={{ opacity: visible ? 1 : 0, transform: visible ? "translateX(0)" : "translateX(-40px)" }}
          >
            <div className="section-tag mb-6" style={{ borderColor: "rgba(16,185,129,0.3)", color: "#10b981", background: "rgba(16,185,129,0.08)" }}>
              Sustainability
            </div>
            <h2
              className="text-4xl lg:text-5xl font-bold leading-tight mb-6"
              style={{ color: "#f8fafc", letterSpacing: "-0.03em" }}
            >
              Building a{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #10b981, #34d399)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                greener
              </span>{" "}
              network industry
            </h2>
            <p className="text-base leading-relaxed mb-8" style={{ color: "#64748b" }}>
              Sustainability isn't a side initiative at Talkpool — it's core to our
              value proposition. We've made over 5,000 telecom sites environmentally
              responsible, and we're accelerating that pace with every contract.
            </p>
            <p className="text-base leading-relaxed mb-10" style={{ color: "#64748b" }}>
              Our remote site management platform gives operators the visibility and
              control to cut energy waste, right-size power systems, and meet their
              own ESG commitments.
            </p>
            <a
              href="#contact"
              className="btn-primary"
              style={{
                background: "linear-gradient(135deg, #10b981, #059669)",
                borderColor: "rgba(16,185,129,0.4)",
              }}
            >
              Explore Our ESG Approach
            </a>
          </div>

          {/* Right pillars */}
          <div className="space-y-4">
            {PILLARS.map((pillar, i) => (
              <div
                key={pillar.title}
                className="glass glass-hover rounded-2xl p-6 transition-all duration-700"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateX(0)" : "translateX(40px)",
                  transitionDelay: `${i * 120}ms`,
                  borderColor: "rgba(16,185,129,0.1)",
                }}
              >
                <div className="flex items-start gap-5">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.2)" }}
                  >
                    {pillar.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h3
                        className="text-base font-semibold"
                        style={{ color: "#f8fafc", letterSpacing: "-0.01em" }}
                      >
                        {pillar.title}
                      </h3>
                      <div className="text-right flex-shrink-0">
                        <div
                          className="text-xl font-bold"
                          style={{ color: "#10b981", letterSpacing: "-0.03em" }}
                        >
                          {pillar.stat}
                        </div>
                        <div className="text-xs" style={{ color: "#475569" }}>
                          {pillar.statLabel}
                        </div>
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: "#64748b" }}>
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
