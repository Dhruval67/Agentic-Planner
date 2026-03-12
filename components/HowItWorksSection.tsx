"use client";
import { useRef, useEffect, useState } from "react";
import { Wallet, Sparkles, MousePointerClick } from "lucide-react";

const steps = [
  {
    num: "01",
    icon: Wallet,
    title: "Tell us your budget",
    desc: "Share your travel style, budget, departure city, and dates. Our AI understands natural language.",
    color: "#e96c50",
    glow: "rgba(233,108,80,0.2)",
  },
  {
    num: "02",
    icon: Sparkles,
    title: "AI builds the best trip",
    desc: "Our AI analyzes thousands of flights, hotels, and experiences to craft the perfect itinerary for you.",
    color: "#6eb5ff",
    glow: "rgba(110,181,255,0.2)",
  },
  {
    num: "03",
    icon: MousePointerClick,
    title: "Book everything easily",
    desc: "Review your AI-curated itinerary and book flights, hotels, and activities — all in one place.",
    color: "#a78bfa",
    glow: "rgba(167,139,250,0.2)",
  },
];

export default function HowItWorksSection() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id="how-it-works" style={{ width: "100%", padding: "clamp(56px, 8vw, 96px) 0", position: "relative", overflow: "hidden" }}>
      {/* Background glow */}
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "700px", height: "500px", background: "radial-gradient(ellipse, rgba(233,108,80,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: "1152px", margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <div style={{
          textAlign: "center",
          marginBottom: "64px",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(32px)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
        }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            padding: "6px 16px", borderRadius: "9999px",
            background: "rgba(110,181,255,0.1)", border: "1px solid rgba(110,181,255,0.25)",
            color: "#6eb5ff", fontSize: "13px", fontWeight: 600, marginBottom: "16px",
          }}>
            Simple Process
          </div>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, color: "#fff", marginBottom: "16px", lineHeight: 1.1 }}>
            Plan a trip in{" "}
            <span style={{ background: "linear-gradient(135deg, #6eb5ff, #a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>3 simple steps</span>
          </h2>
          <p style={{ color: "#8a9bc5", fontSize: "1.125rem", maxWidth: "480px", margin: "0 auto", lineHeight: 1.6 }}>
            No more endless browser tabs. Our AI does the heavy lifting.
          </p>
        </div>

        {/* Steps */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px", position: "relative" }}
          className="how-it-works-grid"
        >
          {steps.map((step, i) => (
            <div
              key={step.num}
              style={{
                position: "relative",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(40px)",
                transition: `opacity 0.7s ease ${i * 150}ms, transform 0.7s ease ${i * 150}ms`,
              }}
            >
              <div style={{
                borderRadius: "20px",
                padding: "28px",
                background: "#0e1625",
                border: "1px solid rgba(255,255,255,0.08)",
                height: "100%",
                position: "relative",
                overflow: "hidden",
                transition: "background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease",
              }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background = "#111c30";
                  (e.currentTarget as HTMLDivElement).style.borderColor = `${step.color}30`;
                  (e.currentTarget as HTMLDivElement).style.boxShadow = `0 20px 60px rgba(0,0,0,0.4), 0 0 40px ${step.glow}`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background = "#0e1625";
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.08)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                }}
              >
                {/* Step number watermark */}
                <div style={{ fontSize: "80px", fontWeight: 900, color: "rgba(255,255,255,0.04)", position: "absolute", top: "12px", right: "16px", lineHeight: 1, userSelect: "none", letterSpacing: "-2px" }}>
                  {step.num}
                </div>

                {/* Icon */}
                <div style={{
                  width: "56px", height: "56px", borderRadius: "16px",
                  background: `${step.color}18`,
                  border: `1px solid ${step.color}30`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginBottom: "20px",
                  boxShadow: `0 0 20px ${step.glow}`,
                }}>
                  <step.icon size={24} style={{ color: step.color }} />
                </div>

                {/* Text */}
                <h3 style={{ fontSize: "1.2rem", fontWeight: 700, color: "#fff", marginBottom: "12px" }}>{step.title}</h3>
                <p style={{ color: "#8a9bc5", lineHeight: 1.65, fontSize: "0.9rem" }}>{step.desc}</p>

                {/* Animated bar */}
                <div style={{ marginTop: "20px", height: "2px", borderRadius: "9999px", background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
                  <div
                    style={{
                      height: "100%", borderRadius: "9999px",
                      background: step.color,
                      width: visible ? "100%" : "0%",
                      transition: `width 1s ease ${i * 200 + 400}ms`,
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) { .how-it-works-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
