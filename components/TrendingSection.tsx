"use client";
import { useState, useRef, useEffect } from "react";
import { Calendar, DollarSign, TrendingUp } from "lucide-react";

const destinations = [
  {
    id: "japan",
    name: "Japan",
    image: "/dest-japan.png",
    avgCost: "$1,820",
    bestTime: "Mar – May",
    tag: "🔥 Trending",
    continent: "Asia",
  },
  {
    id: "bali",
    name: "Bali",
    image: "/dest-bali.png",
    avgCost: "$1,150",
    bestTime: "Apr – Oct",
    tag: "🌴 Popular",
    continent: "Asia",
  },
  {
    id: "iceland",
    name: "Iceland",
    image: "/dest-iceland.png",
    avgCost: "$2,400",
    bestTime: "Jun – Aug",
    tag: "❄️ Unique",
    continent: "Europe",
  },
  {
    id: "portugal",
    name: "Portugal",
    image: "/dest-portugal.png",
    avgCost: "$1,390",
    bestTime: "May – Sep",
    tag: "⭐ Hidden Gem",
    continent: "Europe",
  },
  {
    id: "tokyo",
    name: "Tokyo",
    image: "/dest-tokyo.png",
    avgCost: "$2,100",
    bestTime: "Mar – May",
    tag: "🌸 Must Visit",
    continent: "Asia",
  },
];

export default function TrendingSection() {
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
    <section ref={ref} id="destinations" style={{ width: "100%", boxSizing: "border-box", padding: "clamp(56px, 8vw, 96px) 0", position: "relative", overflow: "hidden" }}>
      {/* Subtle background accent */}
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "800px", height: "400px", background: "radial-gradient(ellipse, rgba(233,108,80,0.05) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "56px",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(32px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            padding: "6px 16px", borderRadius: "9999px",
            background: "rgba(233,108,80,0.1)", border: "1px solid rgba(233,108,80,0.25)",
            color: "#e96c50", fontSize: "13px", fontWeight: 600, marginBottom: "16px",
          }}>
            <TrendingUp size={14} />
            Trending Now
          </div>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, color: "#fff", marginBottom: "16px", lineHeight: 1.1 }}>
            Where is everyone{" "}
            <span style={{ background: "linear-gradient(135deg, #e96c50, #f4845f, #f9a87a)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>going?</span>
          </h2>
          <p style={{ color: "#8a9bc5", fontSize: "1.125rem", maxWidth: "520px", margin: "0 auto", lineHeight: 1.6 }}>
            Inspired by real traveler trends. Discover the world's most exciting destinations right now.
          </p>
        </div>

        {/* Card grid — desktop: 5-col grid, mobile: horizontal scroll row */}
        <div className="trending-grid-wrapper">
          {destinations.map((dest, i) => (
            <DestCard key={dest.id} dest={dest} delay={i * 100} visible={visible} />
          ))}
        </div>
      </div>

      <style>{`
        .trending-grid-wrapper {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 16px;
        }
        @media (max-width: 1200px) { .trending-grid-wrapper { grid-template-columns: repeat(3, 1fr); } }
        @media (max-width: 640px) {
          .trending-grid-wrapper {
            display: flex;
            flex-direction: row;
            overflow-x: auto;
            gap: 12px;
            padding-bottom: 12px;
            scroll-snap-type: x mandatory;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
          }
          .trending-grid-wrapper::-webkit-scrollbar { display: none; }
          .trending-grid-wrapper > * {
            flex: 0 0 72vw;
            max-width: 280px;
            scroll-snap-align: start;
          }
        }
      `}</style>
    </section>
  );
}

function DestCard({
  dest,
  delay,
  visible,
}: {
  dest: (typeof destinations)[0];
  delay: number;
  visible: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      style={{
        position: "relative",
        borderRadius: "16px",
        overflow: "hidden",
        cursor: "pointer",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms, box-shadow 0.3s ease`,
        boxShadow: hovered ? "0 24px 60px rgba(0,0,0,0.6)" : "0 4px 20px rgba(0,0,0,0.3)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div style={{ position: "relative", aspectRatio: "3/4", overflow: "hidden" }}>
        <img
          src={dest.image}
          alt={dest.name}
          style={{
            width: "100%", height: "100%", objectFit: "cover",
            transform: hovered ? "scale(1.1)" : "scale(1)",
            transition: "transform 0.7s ease",
          }}
        />
        {/* Overlay */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)",
          opacity: hovered ? 1 : 0.85,
          transition: "opacity 0.3s ease",
        }} />

        {/* Tag */}
        <div style={{
          position: "absolute", top: "12px", left: "12px",
          padding: "4px 10px", borderRadius: "9999px",
          background: "rgba(14, 22, 37, 0.75)", backdropFilter: "blur(12px)",
          border: "1px solid rgba(255,255,255,0.12)",
          fontSize: "11px", fontWeight: 600, color: "#fff",
        }}>
          {dest.tag}
        </div>

        {/* Content */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "16px" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "#fff", marginBottom: "10px" }}>{dest.name}</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: "rgba(255,255,255,0.75)" }}>
              <DollarSign size={12} style={{ color: "#e96c50", flexShrink: 0 }} />
              <span>Avg trip: <span style={{ color: "#fff", fontWeight: 600 }}>{dest.avgCost}</span></span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: "rgba(255,255,255,0.75)" }}>
              <Calendar size={12} style={{ color: "#6eb5ff", flexShrink: 0 }} />
              <span>Best time: <span style={{ color: "#fff", fontWeight: 600 }}>{dest.bestTime}</span></span>
            </div>
          </div>

          {/* CTA on hover */}
          <div style={{
            marginTop: "12px",
            opacity: hovered ? 1 : 0,
            transform: hovered ? "translateY(0)" : "translateY(8px)",
            transition: "opacity 0.3s ease, transform 0.3s ease",
          }}>
            <button style={{
              width: "100%", padding: "8px 0", borderRadius: "8px",
              background: "linear-gradient(135deg, #e96c50, #f4845f)",
              color: "#fff", fontSize: "12px", fontWeight: 600,
              border: "none", cursor: "pointer",
            }}>
              Plan this trip →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
