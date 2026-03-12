"use client";
import { useRef, useEffect, useState } from "react";
import { PiggyBank, Crown, Sunset, Users, UtensilsCrossed, Mountain } from "lucide-react";

const categories = [
  { icon: PiggyBank, label: "Budget Trips", desc: "Travel the world for less", color: "#4ade80", href: "/budget-trips", count: "1,240+" },
  { icon: Crown, label: "Luxury Travel", desc: "5-star experiences worldwide", color: "#fbbf24", href: "/luxury-travel", count: "680+" },
  { icon: Sunset, label: "Weekend Getaways", desc: "Quick escapes, big memories", color: "#e96c50", href: "/weekend-trips", count: "920+" },
  { icon: Users, label: "Family Travel", desc: "Kid-friendly adventures", color: "#60a5fa", href: "/family-travel", count: "540+" },
  { icon: UtensilsCrossed, label: "Food Trips", desc: "Eat your way around the world", color: "#f97316", href: "/food-trips", count: "380+" },
  { icon: Mountain, label: "Adventure Trips", desc: "Thrills and remote escapes", color: "#a78bfa", href: "/adventure-trips", count: "760+" },
];

export default function CategoriesSection() {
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
    <section ref={ref} id="categories" style={{ width: "100%", padding: "clamp(56px, 8vw, 96px) 0", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "600px", height: "300px", background: "radial-gradient(ellipse, rgba(74,222,128,0.05) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <div style={{
          textAlign: "center",
          marginBottom: "56px",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(32px)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
        }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            padding: "6px 16px", borderRadius: "9999px",
            background: "rgba(74,222,128,0.1)", border: "1px solid rgba(74,222,128,0.25)",
            color: "#4ade80", fontSize: "13px", fontWeight: 600, marginBottom: "16px",
          }}>
            Browse by Style
          </div>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, color: "#fff", marginBottom: "16px", lineHeight: 1.1 }}>
            Travel your{" "}
            <span style={{ background: "linear-gradient(135deg, #e96c50, #f4845f, #f9a87a)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>way</span>
          </h2>
          <p style={{ color: "#8a9bc5", fontSize: "1.125rem", maxWidth: "480px", margin: "0 auto", lineHeight: 1.6 }}>
            Every travel style covered. From budget backpacking to luxury escapes.
          </p>
        </div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: "16px" }} className="categories-grid">
          {categories.map((cat, i) => (
            <CategoryCard key={cat.label} cat={cat} delay={i * 80} visible={visible} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1100px) { .categories-grid { grid-template-columns: repeat(3, 1fr) !important; } }
        @media (max-width: 640px) { .categories-grid { grid-template-columns: repeat(2, 1fr) !important; } }
      `}</style>
    </section>
  );
}

function CategoryCard({ cat, delay, visible }: { cat: typeof categories[0]; delay: number; visible: boolean }) {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href={cat.href}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: "12px",
        padding: "24px 16px",
        borderRadius: "16px",
        background: hovered ? "#111c30" : "#0e1625",
        border: hovered ? `1px solid ${cat.color}35` : "1px solid rgba(255,255,255,0.08)",
        textDecoration: "none",
        cursor: "pointer",
        opacity: visible ? 1 : 0,
        transform: visible ? (hovered ? "translateY(-6px)" : "translateY(0)") : "translateY(32px)",
        transition: `opacity 0.7s ease ${delay}ms, transform 0.3s ease, background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease`,
        boxShadow: hovered ? `0 12px 40px rgba(0,0,0,0.4), 0 0 30px ${cat.color}18` : "none",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{
        width: "52px", height: "52px", borderRadius: "14px",
        background: `${cat.color}15`,
        border: `1px solid ${cat.color}25`,
        display: "flex", alignItems: "center", justifyContent: "center",
        transform: hovered ? "scale(1.1)" : "scale(1)",
        transition: "transform 0.3s ease",
      }}>
        <cat.icon size={22} style={{ color: cat.color }} />
      </div>
      <div>
        <p style={{ fontSize: "13px", fontWeight: 700, color: "#fff", lineHeight: 1.3, marginBottom: "4px" }}>{cat.label}</p>
        <p style={{ fontSize: "11px", color: "#8a9bc5", lineHeight: 1.4 }}>{cat.desc}</p>
      </div>
      <div style={{
        fontSize: "11px", fontWeight: 600, padding: "3px 10px", borderRadius: "9999px",
        background: `${cat.color}18`, color: cat.color, border: `1px solid ${cat.color}30`,
      }}>
        {cat.count} trips
      </div>
    </a>
  );
}
