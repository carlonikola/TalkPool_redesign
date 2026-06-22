"use client";

import Image from "next/image";

const FOOTER_LINKS = {
  Services: [
    { label: "Network Planning", href: "#planning" },
    { label: "Implementation & O&M", href: "#implementation" },
    { label: "Remote Site Management", href: "#remote" },
    { label: "Network Documentation", href: "#documentation" },
  ],
  Company: [
    { label: "About Us", href: "#about" },
    { label: "Sustainability", href: "#sustainability" },
    { label: "Careers", href: "#careers" },
    { label: "News", href: "#news" },
  ],
  Investor: [
    { label: "Annual Reports", href: "#reports" },
    { label: "Interim Reports", href: "#interim" },
    { label: "AGM", href: "#agm" },
    { label: "Nasdaq Listing", href: "#nasdaq" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#privacy" },
    { label: "General Conditions", href: "#conditions" },
    { label: "Cookie Policy", href: "#cookies" },
    { label: "Legal Notice", href: "#legal" },
  ],
};

export function Footer() {
  return (
    <footer
      className="relative"
      style={{ background: "var(--bg-primary)", borderTop: "1px solid rgba(148,163,184,0.06)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-6 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-5">
              <Image
                src="/talkpool-logo.svg"
                alt="Talkpool"
                width={130}
                height={38}
              />
            </div>
            <p className="text-sm leading-relaxed mb-6" style={{ color: "#475569", maxWidth: "260px" }}>
              Professional network services creating the infrastructure of a smart,
              sustainable future.
            </p>
            <div
              className="inline-flex items-center gap-2 text-xs px-3 py-1.5 rounded-full"
              style={{
                background: "rgba(14,165,233,0.08)",
                border: "1px solid rgba(14,165,233,0.15)",
                color: "#0ea5e9",
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ background: "#10b981" }}
              />
              Nasdaq First North Growth Market
            </div>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h4
                className="text-xs font-semibold uppercase tracking-widest mb-5"
                style={{ color: "#475569", letterSpacing: "0.1em" }}
              >
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm transition-colors"
                      style={{ color: "#475569" }}
                      onMouseEnter={(e) =>
                        ((e.currentTarget as HTMLElement).style.color = "#94a3b8")
                      }
                      onMouseLeave={(e) =>
                        ((e.currentTarget as HTMLElement).style.color = "#475569")
                      }
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-16 pt-8"
          style={{ borderTop: "1px solid rgba(148,163,184,0.06)" }}
        >
          <span className="text-xs" style={{ color: "#334155" }}>
            © {new Date().getFullYear()} Talkpool AG. All rights reserved.
          </span>
          <div className="flex items-center gap-6">
            {["EN", "DE"].map((lang, i) => (
              <button
                key={lang}
                className="text-xs font-medium transition-colors"
                style={{ color: i === 0 ? "#0ea5e9" : "#334155" }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.color = "#0ea5e9")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.color = i === 0 ? "#0ea5e9" : "#334155")
                }
              >
                {lang}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
