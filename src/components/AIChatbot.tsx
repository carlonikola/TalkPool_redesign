"use client";

import { useState, useRef, useEffect } from "react";

const TALKPOOL_KNOWLEDGE = `
You are Talkpool's AI assistant. Answer questions about Talkpool professionally and helpfully.

COMPANY OVERVIEW:
Talkpool is a professional telecom network services company ("Connecting Things"). Mission: "to service networks and enable solutions that allow people and things to communicate efficiently." Listed on Nasdaq First North Growth Market (ticker: TLPO). Operates in 40+ countries with 20+ years of experience.

SERVICES:
1. Network Planning – Full project planning: fiber optic networks (FTTH, FTTB, FTTC), copper cable, mobile networks, network architecture design. Uses QGIS and Megaplan software. Manages property agreements, construction inspections, regulatory approvals.
2. Network Implementation & O&M – Multi-vendor equipment commissioning, civil works, preventive & corrective maintenance, 24/7 NOC monitoring, full-cycle deployment.
3. Network Remote Site Management – Smart remote management of telecom sites. Dynamic energy selection based on supply conditions. Solar/hybrid power rollouts replacing diesel generators. Energy consumption monitoring and lifecycle cost tracking. Remote site access and security control.
4. Network Documentation – As-built documentation, asset inventory, regulatory compliance records, GIS mapping.

SUSTAINABILITY:
- Made over 5,000 telecom sites sustainable — flagship achievement.
- 6 focus areas: natural resource efficiency, clean energy, sustainable infrastructure, healthy living, product lifecycle, ethical governance.
- Aligned with 6 UN Sustainable Development Goals.
- Specific climate targets in place.
- Converts diesel-dependent sites to solar/wind/hybrid power.
- Real-time ESG dashboards and carbon accounting per site.

INVESTOR INFO:
- Listed on Nasdaq First North Growth Market
- Recent reports: Interim Report Q1 2026 (Jan-Mar), Annual Report 2025, Year-End Report 2025
- Annual General Meeting 2026
- Social: @TalkPoolAG on Twitter/X, LinkedIn: Talkpool Deutschland AG

CONTACT:
- Email: info@talkpool.com
- Languages: English and German (de.talkpool.com)
- Offices in Switzerland (HQ), Germany, Netherlands

TONE: Professional, clear, helpful. Keep answers concise (2-4 sentences max unless detail is requested). If asked something outside Talkpool's scope, politely redirect to what Talkpool offers.
`;

interface Message {
  role: "user" | "assistant";
  content: string;
}

async function callGemini(messages: Message[], apiKey: string): Promise<string> {
  const history = messages.slice(0, -1).map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  const lastMsg = messages[messages.length - 1];

  const body = {
    system_instruction: { parts: [{ text: TALKPOOL_KNOWLEDGE }] },
    contents: [
      ...history,
      { role: "user", parts: [{ text: lastMsg.content }] },
    ],
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 512,
    },
  };

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }
  );

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || `API error ${res.status}`);
  }

  const data = await res.json();
  return data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "No response.";
}

const SUGGESTED = [
  "What services does Talkpool offer?",
  "How does remote site management work?",
  "Tell me about your sustainability goals",
  "How can I contact Talkpool?",
];

export function AIChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hi! I'm Talkpool's AI assistant. Ask me anything about our network services, sustainability initiatives, or how we can help your business.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [apiKey, setApiKey] = useState("");
  const [apiKeySet, setApiKeySet] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [messages, open]);

  // Check for env var API key
  useEffect(() => {
    const envKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
    if (envKey) {
      setApiKey(envKey);
      setApiKeySet(true);
    }
  }, []);

  const send = async (text: string) => {
    if (!text.trim() || loading) return;
    setError("");
    const userMsg: Message = { role: "user", content: text };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const reply = await callGemini(newMessages, apiKey);
      setMessages([...newMessages, { role: "assistant", content: reply }]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300"
        style={{
          background: open
            ? "rgba(6,13,31,0.95)"
            : "linear-gradient(135deg, #0ea5e9, #0369a1)",
          border: "1px solid rgba(14,165,233,0.4)",
          boxShadow: "0 8px 32px rgba(14,165,233,0.35)",
          transform: open ? "scale(0.95)" : "scale(1)",
        }}
        aria-label="Open AI chatbot"
      >
        {open ? (
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M5 5l10 10M15 5L5 15" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.36 5.07L2 22l4.93-1.36A9.96 9.96 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2z" fill="white" opacity="0.9"/>
            <circle cx="8" cy="12" r="1.2" fill="#0369a1"/>
            <circle cx="12" cy="12" r="1.2" fill="#0369a1"/>
            <circle cx="16" cy="12" r="1.2" fill="#0369a1"/>
          </svg>
        )}
      </button>

      {/* Chat window */}
      <div
        className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-24px)] rounded-2xl overflow-hidden shadow-2xl transition-all duration-300"
        style={{
          background: "rgba(6,13,31,0.97)",
          border: "1px solid rgba(14,165,233,0.2)",
          backdropFilter: "blur(20px)",
          boxShadow: "0 25px 60px rgba(0,0,0,0.6), 0 0 40px rgba(14,165,233,0.08)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transform: open ? "translateY(0) scale(1)" : "translateY(16px) scale(0.97)",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center gap-3 px-4 py-3.5"
          style={{
            background: "rgba(14,165,233,0.06)",
            borderBottom: "1px solid rgba(14,165,233,0.12)",
          }}
        >
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
            style={{
              background: "linear-gradient(135deg, #0ea5e9, #0369a1)",
              boxShadow: "0 0 16px rgba(14,165,233,0.4)",
            }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="3" fill="white"/>
              <path d="M2 8a6 6 0 016-6M14 8a6 6 0 01-6 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.6"/>
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold" style={{ color: "#f8fafc" }}>
              Talkpool Assistant
            </div>
            <div className="flex items-center gap-1.5 text-xs" style={{ color: "#10b981" }}>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
              Online · Powered by Gemini
            </div>
          </div>
          <div
            className="text-xs px-2 py-1 rounded-full"
            style={{
              background: "rgba(14,165,233,0.1)",
              color: "#0ea5e9",
              border: "1px solid rgba(14,165,233,0.2)",
            }}
          >
            AI
          </div>
        </div>

        {/* API Key setup */}
        {!apiKeySet && (
          <div className="px-4 py-3" style={{ borderBottom: "1px solid rgba(148,163,184,0.08)" }}>
            <p className="text-xs mb-2" style={{ color: "#64748b" }}>
              Enter your free Gemini API key to activate the chatbot:
            </p>
            <div className="flex gap-2">
              <input
                type="password"
                placeholder="AIza..."
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="flex-1 text-xs px-3 py-2 rounded-lg outline-none"
                style={{
                  background: "rgba(148,163,184,0.06)",
                  border: "1px solid rgba(148,163,184,0.12)",
                  color: "#f8fafc",
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && apiKey.trim()) setApiKeySet(true);
                }}
              />
              <button
                onClick={() => { if (apiKey.trim()) setApiKeySet(true); }}
                className="px-3 py-2 rounded-lg text-xs font-medium flex-shrink-0"
                style={{
                  background: apiKey.trim() ? "linear-gradient(135deg, #0ea5e9, #0369a1)" : "rgba(148,163,184,0.1)",
                  color: apiKey.trim() ? "white" : "#475569",
                }}
              >
                Activate
              </button>
            </div>
            <p className="text-xs mt-1.5" style={{ color: "#334155" }}>
              Get your free key at{" "}
              <span style={{ color: "#0ea5e9" }}>aistudio.google.com</span>
            </p>
          </div>
        )}

        {/* Messages */}
        <div
          className="flex flex-col gap-3 p-4 overflow-y-auto"
          style={{ height: "320px" }}
        >
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {msg.role === "assistant" && (
                <div
                  className="w-6 h-6 rounded-full flex-shrink-0 mr-2 mt-0.5 flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #0ea5e9, #0369a1)" }}
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="white">
                    <circle cx="6" cy="6" r="2.5"/>
                  </svg>
                </div>
              )}
              <div
                className="max-w-[80%] text-sm leading-relaxed rounded-2xl px-3.5 py-2.5"
                style={
                  msg.role === "user"
                    ? {
                        background: "linear-gradient(135deg, #0ea5e9, #0369a1)",
                        color: "white",
                        borderBottomRightRadius: "4px",
                      }
                    : {
                        background: "rgba(148,163,184,0.07)",
                        color: "#cbd5e1",
                        border: "1px solid rgba(148,163,184,0.1)",
                        borderBottomLeftRadius: "4px",
                      }
                }
              >
                {msg.content}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div
                className="w-6 h-6 rounded-full flex-shrink-0 mr-2 mt-0.5 flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #0ea5e9, #0369a1)" }}
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="white">
                  <circle cx="6" cy="6" r="2.5"/>
                </svg>
              </div>
              <div
                className="rounded-2xl px-4 py-3 flex gap-1.5 items-center"
                style={{
                  background: "rgba(148,163,184,0.07)",
                  border: "1px solid rgba(148,163,184,0.1)",
                  borderBottomLeftRadius: "4px",
                }}
              >
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="w-1.5 h-1.5 rounded-full"
                    style={{
                      background: "#0ea5e9",
                      animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite`,
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {error && (
            <div
              className="text-xs px-3 py-2 rounded-lg"
              style={{ background: "rgba(239,68,68,0.1)", color: "#f87171", border: "1px solid rgba(239,68,68,0.2)" }}
            >
              {error}
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Suggestions — only first message */}
        {messages.length === 1 && (
          <div className="px-4 pb-3 flex flex-wrap gap-2">
            {SUGGESTED.map((s) => (
              <button
                key={s}
                onClick={() => apiKeySet && send(s)}
                className="text-xs px-3 py-1.5 rounded-full transition-all"
                style={{
                  background: "rgba(14,165,233,0.08)",
                  border: "1px solid rgba(14,165,233,0.2)",
                  color: "#38bdf8",
                  cursor: apiKeySet ? "pointer" : "not-allowed",
                  opacity: apiKeySet ? 1 : 0.5,
                }}
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div
          className="flex items-center gap-2 px-3 py-3"
          style={{ borderTop: "1px solid rgba(148,163,184,0.08)" }}
        >
          <input
            ref={inputRef}
            type="text"
            placeholder={apiKeySet ? "Ask about Talkpool…" : "Activate API key first"}
            value={input}
            disabled={!apiKeySet || loading}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") send(input); }}
            className="flex-1 text-sm px-3 py-2.5 rounded-xl outline-none transition-all"
            style={{
              background: "rgba(148,163,184,0.06)",
              border: "1px solid rgba(148,163,184,0.1)",
              color: "#f8fafc",
            }}
            onFocus={(e) => (e.target.style.borderColor = "rgba(14,165,233,0.4)")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(148,163,184,0.1)")}
          />
          <button
            onClick={() => send(input)}
            disabled={!apiKeySet || !input.trim() || loading}
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-all"
            style={{
              background:
                apiKeySet && input.trim() && !loading
                  ? "linear-gradient(135deg, #0ea5e9, #0369a1)"
                  : "rgba(148,163,184,0.1)",
              cursor: apiKeySet && input.trim() && !loading ? "pointer" : "not-allowed",
            }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 8h12M10 4l4 4-4 4" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.2); }
        }
      `}</style>
    </>
  );
}
