"use client";
import { useRef, useEffect, useState } from "react";
import { BarChart3, Map, Zap, TrendingUp, Route, Clock } from "lucide-react";

const features = [
  { icon: BarChart3, title: "Budget Optimizer", desc: "Our AI finds the best deals across flights, hotels, and activities to maximize your travel budget.", color: "#e96c50", glow: "rgba(233,108,80,0.2)" },
  { icon: Map, title: "Smart Itinerary Builder", desc: "Intelligent day-by-day planning that considers distances, opening hours, and local tips.", color: "#6eb5ff", glow: "rgba(110,181,255,0.2)" },
  { icon: Zap, title: "Live Flight Prices", desc: "Real-time price tracking across hundreds of airlines. Book at the perfect moment.", color: "#4ade80", glow: "rgba(74,222,128,0.2)" },
  { icon: TrendingUp, title: "Trending Destinations", desc: "Discover where people are going right now. AI-curated picks based on real traveler trends.", color: "#f97316", glow: "rgba(249,115,22,0.2)" },
  { icon: Route, title: "Route Optimization", desc: "Always the most efficient path between destinations — saving you time and money.", color: "#a78bfa", glow: "rgba(167,139,250,0.2)" },
  { icon: Clock, title: "Instant Planning", desc: "Get a full trip plan in under 30 seconds. What used to take hours, now takes a moment.", color: "#fbbf24", glow: "rgba(251,191,36,0.2)" },
];

const stats = [
  { num: "30s", label: "Average planning time" },
  { num: "2.4M+", label: "Trips planned" },
  { num: "$340", label: "Avg savings per trip" },
  { num: "98%", label: "Traveler satisfaction" },
];

function FeatureCard({ feat, delay, visible }: { feat: typeof features[0]; delay: number; visible: boolean }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      style={{
        padding: "24px",
        borderRadius: "16px",
        background: hovered ? "#111c30" : "#0e1625",
        border: hovered ? `1px solid ${feat.color}30` : "1px solid rgba(255,255,255,0.08)",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms, background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease`,
        boxShadow: hovered ? `0 16px 50px rgba(0,0,0,0.4), 0 0 30px ${feat.glow}` : "none",
        cursor: "default",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Icon with glow */}
      <div
        style={{
          width: "48px", height: "48px", borderRadius: "14px",
          display: "flex", alignItems: "center", justifyContent: "center",
          marginBottom: "16px",
          background: `${feat.color}15`,
          border: `1px solid ${feat.color}25`,
          boxShadow: hovered ? `0 0 20px ${feat.glow}` : "none",
          transform: hovered ? "scale(1.1)" : "scale(1)",
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
        }}
      >
        <feat.icon size={22} style={{ color: feat.color }} />
      </div>

      <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "#fff", marginBottom: "8px" }}>{feat.title}</h3>
      <p style={{ color: "#8a9bc5", fontSize: "13.5px", lineHeight: 1.65 }}>{feat.desc}</p>

      {/* Hover accent line */}
      <div style={{ marginTop: "16px", height: "2px", borderRadius: "9999px", overflow: "hidden", background: "rgba(255,255,255,0.06)" }}>
        <div
          style={{
            height: "100%", borderRadius: "9999px",
            background: feat.color,
            width: hovered ? "100%" : "0%",
            transition: "width 0.5s ease",
          }}
        />
      </div>
    </div>
  );
}

export default function AiFeaturesSection() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id="features" style={{ width: "100%", padding: "clamp(56px, 8vw, 96px) 0", background: "linear-gradient(180deg, #0a0f1e 0%, #080c14 100%)", position: "relative", overflow: "hidden" }}>
      {/* Background decorations */}
      <div style={{ position: "absolute", top: 0, right: 0, width: "400px", height: "400px", background: "radial-gradient(ellipse, rgba(233,108,80,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, width: "400px", height: "400px", background: "radial-gradient(ellipse, rgba(110,181,255,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg, transparent, rgba(233,108,80,0.2), transparent)" }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px", position: "relative", zIndex: 1 }}>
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
            ✦ Powered by AI
          </div>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, color: "#fff", marginBottom: "16px", lineHeight: 1.1 }}>
            Technology that{" "}
            <span style={{ background: "linear-gradient(135deg, #e96c50, #f4845f, #f9a87a)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>thinks ahead</span>
          </h2>
          <p style={{ color: "#8a9bc5", fontSize: "1.125rem", maxWidth: "520px", margin: "0 auto", lineHeight: 1.6 }}>
            Advanced AI features that make every trip smarter, cheaper, and more enjoyable.
          </p>
        </div>

        {/* Feature grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px", marginBottom: "56px" }} className="features-grid">
          {features.map((feat, i) => (
            <FeatureCard key={feat.title} feat={feat} delay={i * 80} visible={visible} />
          ))}
        </div>

        {/* Stats callout */}
        <div style={{
          borderRadius: "20px",
          background: "rgba(14, 22, 37, 0.7)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.08)",
          padding: "40px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-around",
          gap: "32px",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(32px)",
          transition: "opacity 0.7s ease 500ms, transform 0.7s ease 500ms",
        }}>
          {stats.map((stat) => (
            <div key={stat.label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: "2.5rem", fontWeight: 900, background: "linear-gradient(135deg, #e96c50, #f4845f, #f9a87a)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", marginBottom: "4px" }}>{stat.num}</div>
              <div style={{ fontSize: "13px", color: "#8a9bc5" }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .features-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 560px) { .features-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
