"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const NAV_ITEMS = [
  {
    label: "Services",
    items: [
      { label: "Network Planning", href: "#planning" },
      { label: "Implementation & O&M", href: "#implementation" },
      { label: "Remote Site Management", href: "#remote" },
      { label: "Documentation", href: "#documentation" },
    ],
  },
  { label: "Sustainability", href: "#sustainability" },
  { label: "About", href: "#about" },
  { label: "Investor", href: "#investor" },
  { label: "Careers", href: "#careers" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled
          ? "rgba(3, 7, 18, 0.85)"
          : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled
          ? "1px solid rgba(148, 163, 184, 0.08)"
          : "1px solid transparent",
      }}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <Image
              src="/talkpool-logo.svg"
              alt="Talkpool"
              width={140}
              height={40}
              priority
              style={{ filter: "brightness(1.1)" }}
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) =>
              item.items ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                    style={{ color: "#94a3b8" }}
                    onMouseEnter={(e) =>
                      ((e.target as HTMLElement).style.color = "#f8fafc")
                    }
                    onMouseLeave={(e) =>
                      ((e.target as HTMLElement).style.color = "#94a3b8")
                    }
                  >
                    {item.label}
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="currentColor"
                      style={{
                        transform: servicesOpen
                          ? "rotate(180deg)"
                          : "rotate(0)",
                        transition: "transform 0.2s",
                      }}
                    >
                      <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                    </svg>
                  </button>
                  {servicesOpen && (
                    <div
                      className="absolute top-full left-0 mt-2 w-56 rounded-xl p-2 shadow-2xl"
                      style={{
                        background: "rgba(6, 13, 31, 0.95)",
                        backdropFilter: "blur(20px)",
                        border: "1px solid rgba(148,163,184,0.1)",
                        boxShadow: "0 25px 50px rgba(0,0,0,0.5), 0 0 40px rgba(14,165,233,0.05)",
                      }}
                    >
                      {item.items.map((sub) => (
                        <a
                          key={sub.label}
                          href={sub.href}
                          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all"
                          style={{ color: "#94a3b8" }}
                          onMouseEnter={(e) => {
                            const el = e.currentTarget;
                            el.style.color = "#f8fafc";
                            el.style.background = "rgba(14,165,233,0.08)";
                          }}
                          onMouseLeave={(e) => {
                            const el = e.currentTarget;
                            el.style.color = "#94a3b8";
                            el.style.background = "transparent";
                          }}
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                            style={{ background: "#0ea5e9" }}
                          />
                          {sub.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  style={{ color: "#94a3b8" }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLElement).style.color = "#f8fafc")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLElement).style.color = "#94a3b8")
                  }
                >
                  {item.label}
                </a>
              )
            )}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="#contact"
              className="px-4 py-2 text-sm font-medium rounded-lg transition-all"
              style={{ color: "#94a3b8" }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.color = "#f8fafc")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.color = "#94a3b8")
              }
            >
              Contact
            </a>
            <a href="#contact" className="btn-primary text-sm" style={{ padding: "9px 20px" }}>
              Get in Touch
            </a>
          </div>

          {/* Mobile menu */}
          <button
            className="lg:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{ color: "#94a3b8" }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              {mobileOpen ? (
                <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile dropdown */}
        {mobileOpen && (
          <div
            className="lg:hidden py-4 border-t"
            style={{ borderColor: "rgba(148,163,184,0.08)" }}
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href || "#"}
                className="block px-4 py-3 text-sm font-medium"
                style={{ color: "#94a3b8" }}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div className="px-4 pt-4">
              <a href="#contact" className="btn-primary block text-center text-sm">
                Get in Touch
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
