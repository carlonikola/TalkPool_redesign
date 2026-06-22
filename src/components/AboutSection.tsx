"use client";

import { useRef, useEffect, useState } from "react";

const TIMELINE = [
  { year: "2003", title: "Founded in Switzerland", desc: "Talkpool established as a specialized telecom engineering firm." },
  { year: "2010", title: "European Expansion", desc: "Scaled operations across Germany, Austria, and the Netherlands." },
  { year: "2015", title: "Listed on Nasdaq First North", desc: "Public listing accelerating growth and transparency." },
  { year: "2019", title: "Sustainability Initiative Launch", desc: "Dedicated program to decarbonize managed telecom sites." },
  { year: "2024", title: "5,000 Sites Milestone", desc: "Reached 5,000 sustainably managed telecom sites globally." },
];

export function AboutSection() {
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
      id="about"
      className="relative py-32"
      style={{ background: "var(--bg-primary)" }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 60% at 100% 50%, rgba(139,92,246,0.05) 0%, transparent 60%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Left */}
          <div
            ref={ref}
            className="transition-all duration-700"
            style={{ opacity: visible ? 1 : 0, transform: visible ? "translateX(0)" : "translateX(-40px)" }}
          >
            <div className="section-tag mb-6">Our Story</div>
            <h2
              className="text-4xl lg:text-5xl font-bold leading-tight mb-6"
              style={{ color: "#f8fafc", letterSpacing: "-0.03em" }}
            >
              Two decades building
              <br />
              <span className="gradient-text-blue">the connective fabric</span>
              <br />
              of the world.
            </h2>
            <p className="text-base leading-relaxed mb-5" style={{ color: "#64748b" }}>
              Talkpool was founded on a simple conviction: reliable, efficient network
              infrastructure is foundational to modern society. From enterprise
              campuses to remote cell towers, we've applied engineering rigor to every
              layer of the telecom stack.
            </p>
            <p className="text-base leading-relaxed mb-8" style={{ color: "#64748b" }}>
              Today, our team of 600+ specialists operates across four continents,
              delivering network services that are as reliable as they are
              sustainable — for operators who can't afford downtime or reputational
              risk.
            </p>

            {/* Credential badges */}
            <div className="flex flex-wrap gap-3">
              {["ISO 9001 Certified", "Nasdaq Listed", "EU Green Deal Aligned", "GSMA Member"].map((badge) => (
                <span
                  key={badge}
                  className="px-3 py-1.5 rounded-full text-xs font-medium"
                  style={{
                    background: "rgba(148,163,184,0.06)",
                    border: "1px solid rgba(148,163,184,0.12)",
                    color: "#94a3b8",
                  }}
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Right timeline */}
          <div
            className="transition-all duration-700"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(40px)",
              transitionDelay: "200ms",
            }}
          >
            <div className="relative">
              {/* Vertical line */}
              <div
                className="absolute left-6 top-4 bottom-4 w-px"
                style={{ background: "linear-gradient(to bottom, #0ea5e9, rgba(14,165,233,0.1))" }}
              />

              <div className="space-y-8">
                {TIMELINE.map((item, i) => (
                  <div
                    key={item.year}
                    className="flex gap-6 transition-all duration-700"
                    style={{
                      opacity: visible ? 1 : 0,
                      transform: visible ? "translateX(0)" : "translateX(20px)",
                      transitionDelay: `${(i + 2) * 100}ms`,
                    }}
                  >
                    <div className="relative flex-shrink-0 w-12 flex justify-center">
                      <div
                        className="w-3 h-3 rounded-full mt-1 relative z-10"
                        style={{
                          background: i === TIMELINE.length - 1 ? "#22d3ee" : "#0ea5e9",
                          boxShadow: i === TIMELINE.length - 1 ? "0 0 12px rgba(34,211,238,0.6)" : "none",
                        }}
                      />
                    </div>
                    <div className="pb-2">
                      <div
                        className="text-xs font-bold mb-1"
                        style={{ color: "#0ea5e9", letterSpacing: "0.08em" }}
                      >
                        {item.year}
                      </div>
                      <div
                        className="text-sm font-semibold mb-1"
                        style={{ color: "#f8fafc" }}
                      >
                        {item.title}
                      </div>
                      <div className="text-sm" style={{ color: "#64748b" }}>
                        {item.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
