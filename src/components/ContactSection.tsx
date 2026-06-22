"use client";

import { useState, useRef, useEffect } from "react";

const OFFICES = [
  { city: "Zurich", country: "Switzerland", type: "Headquarters", flag: "🇨🇭" },
  { city: "Frankfurt", country: "Germany", type: "Regional Office", flag: "🇩🇪" },
  { city: "Amsterdam", country: "Netherlands", type: "Regional Office", flag: "🇳🇱" },
];

export function ContactSection() {
  const [visible, setVisible] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", company: "", message: "", service: "" });
  const [submitted, setSubmitted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputStyle = {
    background: "rgba(6,13,31,0.6)",
    border: "1px solid rgba(148,163,184,0.1)",
    color: "#f8fafc",
    borderRadius: "10px",
    padding: "12px 16px",
    fontSize: "14px",
    width: "100%",
    outline: "none",
    transition: "border-color 0.2s",
  };

  return (
    <section
      id="contact"
      className="relative py-32"
      style={{ background: "var(--bg-secondary)" }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 100%, rgba(14,165,233,0.06) 0%, transparent 70%)",
        }}
      />
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={ref}
          className="text-center mb-16 transition-all duration-700"
          style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)" }}
        >
          <div className="section-tag mb-6 mx-auto" style={{ width: "fit-content" }}>
            Get in Touch
          </div>
          <h2
            className="text-4xl lg:text-5xl font-bold mb-5"
            style={{ color: "#f8fafc", letterSpacing: "-0.03em" }}
          >
            Let's build something{" "}
            <span className="gradient-text-blue">together</span>
          </h2>
          <p className="text-base max-w-xl mx-auto" style={{ color: "#64748b" }}>
            Whether you're planning a new rollout, optimizing existing assets, or
            exploring sustainability options — our team is ready to talk.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form — takes 2 cols */}
          <div
            className="lg:col-span-2 glass rounded-2xl p-8 transition-all duration-700"
            style={{ opacity: visible ? 1 : 0, transitionDelay: "100ms" }}
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                  style={{ background: "rgba(14,165,233,0.15)", border: "1px solid rgba(14,165,233,0.3)" }}
                >
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                    <path d="M5 14l6 6L23 8" stroke="#0ea5e9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2" style={{ color: "#f8fafc" }}>Message Sent</h3>
                <p style={{ color: "#64748b" }}>
                  Our team will get back to you within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-medium mb-2" style={{ color: "#64748b" }}>
                      Full Name
                    </label>
                    <input
                      required
                      placeholder="Jane Smith"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.borderColor = "rgba(14,165,233,0.4)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(148,163,184,0.1)")}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-2" style={{ color: "#64748b" }}>
                      Work Email
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="jane@company.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.borderColor = "rgba(14,165,233,0.4)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(148,163,184,0.1)")}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium mb-2" style={{ color: "#64748b" }}>
                    Company
                  </label>
                  <input
                    placeholder="Your Organization"
                    value={formState.company}
                    onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                    style={inputStyle}
                    onFocus={(e) => (e.target.style.borderColor = "rgba(14,165,233,0.4)")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(148,163,184,0.1)")}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-2" style={{ color: "#64748b" }}>
                    Service of Interest
                  </label>
                  <select
                    value={formState.service}
                    onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                    style={{ ...inputStyle, appearance: "none" as const }}
                    onFocus={(e) => (e.target.style.borderColor = "rgba(14,165,233,0.4)")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(148,163,184,0.1)")}
                  >
                    <option value="" style={{ background: "#060d1f" }}>Select a service</option>
                    <option value="planning" style={{ background: "#060d1f" }}>Network Planning</option>
                    <option value="implementation" style={{ background: "#060d1f" }}>Implementation & O&M</option>
                    <option value="remote" style={{ background: "#060d1f" }}>Remote Site Management</option>
                    <option value="documentation" style={{ background: "#060d1f" }}>Network Documentation</option>
                    <option value="other" style={{ background: "#060d1f" }}>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium mb-2" style={{ color: "#64748b" }}>
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Tell us about your project..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    style={{ ...inputStyle, resize: "vertical" as const, fontFamily: "inherit" }}
                    onFocus={(e) => (e.target.style.borderColor = "rgba(14,165,233,0.4)")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(148,163,184,0.1)")}
                  />
                </div>
                <button type="submit" className="btn-primary w-full">
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Side info */}
          <div
            className="space-y-5 transition-all duration-700"
            style={{ opacity: visible ? 1 : 0, transitionDelay: "200ms" }}
          >
            {/* Direct contact */}
            <div className="glass rounded-2xl p-6">
              <h3 className="text-sm font-semibold mb-4" style={{ color: "#f8fafc" }}>
                Direct Contact
              </h3>
              <div className="space-y-4">
                {[
                  {
                    icon: (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M2 4l6 4 6-4M2 4h12v9a1 1 0 01-1 1H3a1 1 0 01-1-1V4z" stroke="#0ea5e9" strokeWidth="1.2" />
                      </svg>
                    ),
                    label: "Email",
                    value: "info@talkpool.com",
                  },
                  {
                    icon: (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M3 2h3l1.5 3.5-1.5 1a7 7 0 003.5 3.5l1-1.5L14 10v3a1 1 0 01-1 1A11 11 0 012 3a1 1 0 011-1z" stroke="#0ea5e9" strokeWidth="1.2" />
                      </svg>
                    ),
                    label: "Phone",
                    value: "+41 52 520 00 00",
                  },
                ].map((contact) => (
                  <div key={contact.label} className="flex items-start gap-3">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ background: "rgba(14,165,233,0.1)" }}
                    >
                      {contact.icon}
                    </div>
                    <div>
                      <div className="text-xs mb-0.5" style={{ color: "#475569" }}>
                        {contact.label}
                      </div>
                      <div className="text-sm font-medium" style={{ color: "#f8fafc" }}>
                        {contact.value}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Offices */}
            <div className="glass rounded-2xl p-6">
              <h3 className="text-sm font-semibold mb-4" style={{ color: "#f8fafc" }}>
                Our Offices
              </h3>
              <div className="space-y-3">
                {OFFICES.map((office) => (
                  <div
                    key={office.city}
                    className="flex items-center gap-3 p-3 rounded-xl"
                    style={{ background: "rgba(148,163,184,0.04)" }}
                  >
                    <span className="text-xl">{office.flag}</span>
                    <div>
                      <div className="text-sm font-medium" style={{ color: "#f8fafc" }}>
                        {office.city}, {office.country}
                      </div>
                      <div className="text-xs" style={{ color: "#475569" }}>
                        {office.type}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com/company/talkpool"
              target="_blank"
              rel="noopener noreferrer"
              className="glass glass-hover rounded-2xl p-6 flex items-center gap-4 group"
              style={{ textDecoration: "none" }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: "rgba(14,165,233,0.1)" }}
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="#0ea5e9">
                  <path d="M2 2h4v14H2zM4 0a2 2 0 110 4 2 2 0 010-4zM8 6h4v2h.1C12.7 6.9 14 6 15.5 6 18 6 18 8.2 18 10v6h-4v-5c0-1.2 0-2.7-1.6-2.7S10.5 9.7 10.5 11v5H8V6z" />
                </svg>
              </div>
              <div>
                <div className="text-sm font-medium" style={{ color: "#f8fafc" }}>
                  Follow on LinkedIn
                </div>
                <div className="text-xs" style={{ color: "#475569" }}>
                  @TalkpoolAG
                </div>
              </div>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="ml-auto"
                style={{ color: "#475569" }}
              >
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
