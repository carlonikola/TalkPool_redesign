"use client";

const ITEMS = [
  "Nasdaq First North Growth Market",
  "Ticker: TLPO",
  "Q1 2026 Interim Report Available",
  "AGM 2026",
  "5,000+ Sites Sustainably Managed",
  "20+ Years of Excellence",
  "40+ Countries",
  "ISO 9001 Certified",
];

export function InvestorTicker() {
  const doubled = [...ITEMS, ...ITEMS];

  return (
    <div
      className="relative overflow-hidden py-3"
      style={{
        background: "rgba(14,165,233,0.06)",
        borderTop: "1px solid rgba(14,165,233,0.1)",
        borderBottom: "1px solid rgba(14,165,233,0.1)",
      }}
    >
      {/* Gradient masks */}
      <div
        className="absolute left-0 top-0 bottom-0 w-24 z-10"
        style={{
          background: "linear-gradient(to right, var(--bg-primary), transparent)",
        }}
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-24 z-10"
        style={{
          background: "linear-gradient(to left, var(--bg-primary), transparent)",
        }}
      />

      <div
        className="flex whitespace-nowrap"
        style={{
          animation: "marquee 40s linear infinite",
          gap: "0",
        }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-4 text-xs font-medium px-6"
            style={{ color: "#0ea5e9", letterSpacing: "0.06em", flexShrink: 0 }}
          >
            {item}
            <span style={{ color: "rgba(14,165,233,0.3)", fontSize: "16px" }}>·</span>
          </span>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
