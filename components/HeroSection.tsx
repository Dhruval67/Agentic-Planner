"use client";
import { useState, useEffect } from "react";
import { Search, Sparkles, ArrowRight } from "lucide-react";

const examplePrompts = [
  "Trip under $1500 from DC",
  "Romantic escape in Italy",
  "Weekend getaway from Chicago",
  "Best beaches under $2000",
  "Cultural trip through Japan",
];

const typingPhrases = [
  "Where do you want to go?",
  "Tell us your budget and style...",
  "Find flights + hotels + experiences",
  "Plan my dream trip...",
];

export default function HeroSection() {
  const [query, setQuery] = useState("");
  const [placeholder, setPlaceholder] = useState(typingPhrases[0]);
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (focused) return;
    const current = typingPhrases[phraseIdx];
    const speed = deleting ? 40 : 75;
    const timeout = setTimeout(() => {
      if (!deleting && charIdx < current.length) {
        setPlaceholder(current.slice(0, charIdx + 1));
        setCharIdx((c) => c + 1);
      } else if (deleting && charIdx > 0) {
        setPlaceholder(current.slice(0, charIdx - 1));
        setCharIdx((c) => c - 1);
      } else if (!deleting && charIdx === current.length) {
        setTimeout(() => setDeleting(true), 1800);
      } else if (deleting && charIdx === 0) {
        setDeleting(false);
        setPhraseIdx((idx) => (idx + 1) % typingPhrases.length);
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, phraseIdx, focused]);

  return (
    <section
      style={{
        position: "relative",
        width: "100vw",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Full-bleed background image */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <img
          src="/hero-bg.png"
          alt="Beautiful Santorini at sunset"
          style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.6) 55%, #080c14 100%)" }} />
      </div>

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          width: "100%",
          maxWidth: "860px",
          margin: "0 auto",
          padding: "80px 20px 48px",
          textAlign: "center",
        }}
      >
        {/* Badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "7px 16px",
            borderRadius: "9999px",
            background: "rgba(255,255,255,0.08)",
            backdropFilter: "blur(16px)",
            border: "1px solid rgba(255,255,255,0.12)",
            marginBottom: "28px",
            fontSize: "12px",
            color: "rgba(255,255,255,0.7)",
          }}
        >
          <div style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#e96c50", animation: "pulseDot 2s ease-in-out infinite" }} />
          <span>AI-Powered Travel Planning</span>
          <Sparkles size={13} color="#e96c50" />
        </div>

        {/* Headline */}
        <h1
          style={{
            fontSize: "clamp(2.2rem, 7vw, 4.5rem)",
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: "-0.02em",
            marginBottom: "16px",
            color: "#ffffff",
            textShadow: "0 2px 20px rgba(0,0,0,0.5)",
          }}
        >
          Your Dream Trip,
          <br />
          <span
            style={{
              background: "linear-gradient(135deg, #e96c50 0%, #f4845f 50%, #f9a87a 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              fontFamily: "'Playfair Display', serif",
              fontStyle: "italic",
            }}
          >
            Planned by AI.
          </span>
        </h1>

        {/* Sub-headline — shorter on mobile */}
        <p
          style={{
            fontSize: "clamp(0.9rem, 2.5vw, 1.15rem)",
            color: "rgba(255,255,255,0.6)",
            marginBottom: "32px",
            maxWidth: "480px",
            margin: "0 auto 32px",
            lineHeight: 1.65,
          }}
        >
          Flights, hotels & experiences optimized for your budget — in seconds.
        </p>

        {/* Search bar */}
        <div
          style={{
            maxWidth: "600px",
            margin: "0 auto",
            borderRadius: "16px",
            background: "rgba(0,0,0,0.5)",
            backdropFilter: "blur(24px)",
            border: focused ? "1px solid rgba(233,108,80,0.5)" : "1px solid rgba(255,255,255,0.15)",
            padding: "10px 10px 10px 16px",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            boxShadow: focused ? "0 0 40px rgba(233,108,80,0.25)" : "none",
            transition: "all 0.3s ease",
          }}
        >
          <Search size={18} color={focused ? "#e96c50" : "rgba(255,255,255,0.35)"} style={{ flexShrink: 0, transition: "color 0.3s" }} />
          <input
            id="hero-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder={placeholder}
            style={{
              flex: 1,
              background: "transparent",
              border: "none",
              outline: "none",
              color: "#ffffff",
              fontSize: "14px",
              fontWeight: 500,
              fontFamily: "inherit",
              minWidth: 0,
            }}
          />
          <button
            id="plan-trip-btn"
            style={{
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              gap: "6px",
              padding: "10px 18px",
              borderRadius: "12px",
              background: "linear-gradient(135deg, #e96c50, #f4845f)",
              color: "#ffffff",
              fontSize: "13px",
              fontWeight: 600,
              border: "none",
              cursor: "pointer",
              whiteSpace: "nowrap",
              fontFamily: "inherit",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 6px 24px rgba(233,108,80,0.5)";
              (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.03)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
              (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
            }}
          >
            Plan Trip
            <ArrowRight size={14} />
          </button>
        </div>

        {/* Example prompts — horizontal scroll on mobile */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            marginTop: "14px",
            overflowX: "auto",
            WebkitOverflowScrolling: "touch" as React.CSSProperties["WebkitOverflowScrolling"],
            scrollbarWidth: "none",
            paddingBottom: "4px",
            justifyContent: "center",
            flexWrap: "nowrap",
          }}
          className="hero-prompts"
        >
          <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.3)", flexShrink: 0 }}>Try:</span>
          {examplePrompts.map((prompt) => (
            <button
              key={prompt}
              onClick={() => setQuery(prompt)}
              style={{
                flexShrink: 0,
                fontSize: "11px",
                padding: "5px 12px",
                borderRadius: "9999px",
                background: "rgba(255,255,255,0.07)",
                backdropFilter: "blur(8px)",
                color: "rgba(255,255,255,0.5)",
                border: "1px solid rgba(255,255,255,0.1)",
                cursor: "pointer",
                fontFamily: "inherit",
                transition: "all 0.2s ease",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "#fff";
                (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.14)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.5)";
                (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.07)";
              }}
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Social proof strip */}
        <div style={{ marginTop: "28px", display: "flex", alignItems: "center", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{ display: "flex" }}>
              {["#e96c50","#6eb5ff","#a78bfa","#4ade80"].map((c, i) => (
                <div key={i} style={{ width: "26px", height: "26px", borderRadius: "50%", background: c, border: "2px solid #080c14", marginLeft: i === 0 ? 0 : "-8px", fontSize: "9px", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700 }}>
                  {["JK","MT","PM","DC"][i]}
                </div>
              ))}
            </div>
            <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)" }}>2.4M+ trips planned</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            {"★★★★★".split("").map((s, i) => <span key={i} style={{ color: "#fbbf24", fontSize: "14px" }}>{s}</span>)}
            <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", marginLeft: "4px" }}>4.9/5</span>
          </div>
        </div>

        {/* Scroll hint */}
        <div style={{ marginTop: "40px", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", color: "rgba(255,255,255,0.2)", fontSize: "10px" }}>
          <span>Scroll to explore</span>
          <div style={{ width: "20px", height: "30px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "3px" }}>
            <div style={{ width: "4px", height: "8px", borderRadius: "2px", background: "rgba(233,108,80,0.5)", animation: "float 1.5s ease-in-out infinite" }} />
          </div>
        </div>
      </div>

      <style>{`
        .hero-prompts::-webkit-scrollbar { display: none; }
        @media (max-width: 480px) {
          .hero-prompts { justify-content: flex-start !important; padding-left: 0; }
        }
      `}</style>
    </section>
  );
}
