"use client";

import { useRef, useEffect, useState } from "react";

const SERVICES = [
  {
    id: "planning",
    number: "01",
    title: "Network Planning",
    subtitle: "Strategic Infrastructure Design",
    description:
      "End-to-end network architecture design tailored to your operational needs. We model coverage, capacity, and cost to deliver infrastructure that scales.",
    features: [
      "Radio frequency (RF) planning",
      "Capacity and coverage modeling",
      "Site acquisition consulting",
      "Technology roadmap alignment",
    ],
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M4 22L14 6l10 16H4z" stroke="#0ea5e9" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="14" cy="14" r="2" fill="#22d3ee" />
        <path d="M14 6V2M4 22H1M24 22h3" stroke="#0ea5e9" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      </svg>
    ),
    accent: "#0ea5e9",
  },
  {
    id: "implementation",
    number: "02",
    title: "Implementation & O&M",
    subtitle: "Deployment at Scale",
    description:
      "Full-cycle network deployment from civil works to active equipment commissioning, with ongoing operations and maintenance to keep your infrastructure performing.",
    features: [
      "Multi-vendor equipment commissioning",
      "Civil and structural works",
      "Preventive & corrective maintenance",
      "24/7 NOC monitoring",
    ],
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="3" y="10" width="22" height="14" rx="2" stroke="#22d3ee" strokeWidth="1.5" />
        <path d="M10 10V7a4 4 0 018 0v3" stroke="#22d3ee" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="14" cy="17" r="2" fill="#22d3ee" />
        <path d="M14 19v2" stroke="#22d3ee" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    accent: "#22d3ee",
  },
  {
    id: "remote",
    number: "03",
    title: "Remote Site Management",
    subtitle: "Sustainable Site Operations",
    description:
      "Intelligent remote management of telecom sites with a focus on energy efficiency and environmental sustainability — reducing costs while cutting carbon.",
    features: [
      "Energy optimization & green power",
      "Remote monitoring & diagnostics",
      "Fuel management for generators",
      "ESG reporting & carbon tracking",
    ],
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="10" stroke="#10b981" strokeWidth="1.5" />
        <path d="M14 4C9 9 9 19 14 24M14 4C19 9 19 19 14 24" stroke="#10b981" strokeWidth="1.5" />
        <path d="M4 14h20" stroke="#10b981" strokeWidth="1.5" opacity="0.5" />
      </svg>
    ),
    accent: "#10b981",
  },
  {
    id: "documentation",
    number: "04",
    title: "Network Documentation",
    subtitle: "Precision Record Management",
    description:
      "Accurate, auditable technical documentation for your entire network asset base — enabling compliance, streamlining maintenance, and preserving institutional knowledge.",
    features: [
      "As-built documentation",
      "Asset inventory management",
      "Regulatory compliance records",
      "GIS and mapping integration",
    ],
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="6" y="3" width="16" height="22" rx="2" stroke="#8b5cf6" strokeWidth="1.5" />
        <path d="M10 9h8M10 13h8M10 17h5" stroke="#8b5cf6" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    accent: "#8b5cf6",
  },
];

function ServiceCard({ service, index }: { service: typeof SERVICES[0]; index: number }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      id={service.id}
      className="glass glass-hover glow-border rounded-2xl p-8 transition-all duration-700"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transitionDelay: `${index * 100}ms`,
      }}
    >
      <div className="flex items-start justify-between mb-6">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{
            background: `${service.accent}15`,
            border: `1px solid ${service.accent}25`,
          }}
        >
          {service.icon}
        </div>
        <span
          className="text-5xl font-black"
          style={{ color: `${service.accent}15`, letterSpacing: "-0.05em" }}
        >
          {service.number}
        </span>
      </div>

      <div
        className="text-xs font-semibold uppercase tracking-widest mb-2"
        style={{ color: service.accent, letterSpacing: "0.1em" }}
      >
        {service.subtitle}
      </div>
      <h3
        className="text-xl font-bold mb-3"
        style={{ color: "#f8fafc", letterSpacing: "-0.02em" }}
      >
        {service.title}
      </h3>
      <p className="text-sm leading-relaxed mb-6" style={{ color: "#64748b" }}>
        {service.description}
      </p>

      <ul className="space-y-2">
        {service.features.map((f) => (
          <li key={f} className="flex items-center gap-3 text-sm" style={{ color: "#94a3b8" }}>
            <span
              className="w-1.5 h-1.5 rounded-full flex-shrink-0"
              style={{ background: service.accent }}
            />
            {f}
          </li>
        ))}
      </ul>

      <div className="mt-8 pt-6" style={{ borderTop: "1px solid rgba(148,163,184,0.08)" }}>
        <a
          href="#contact"
          className="flex items-center gap-2 text-sm font-medium transition-colors"
          style={{ color: service.accent }}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLElement).style.opacity = "0.7")
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLElement).style.opacity = "1")
          }
        >
          Learn more
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </div>
  );
}

export function ServicesSection() {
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
      id="services"
      className="relative py-32"
      style={{ background: "var(--bg-primary)" }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 100%, rgba(14,165,233,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div
          ref={ref}
          className="text-center mb-20 transition-all duration-700"
          style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)" }}
        >
          <div className="section-tag mb-6 mx-auto" style={{ width: "fit-content" }}>
            What We Do
          </div>
          <h2
            className="text-4xl lg:text-6xl font-bold mb-5"
            style={{ color: "#f8fafc", letterSpacing: "-0.03em" }}
          >
            Complete Network{" "}
            <span className="gradient-text-blue">Lifecycle</span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "#64748b" }}>
            From first concept to long-term sustainable operation — we handle
            every phase of your telecom network journey.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
