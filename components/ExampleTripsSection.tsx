"use client";
import { useRef, useEffect, useState } from "react";
import { Plane, Building2, Camera, ExternalLink } from "lucide-react";

const exampleTrips = [
  {
    id: "tokyo",
    destination: "Tokyo",
    country: "Japan",
    emoji: "🇯🇵",
    days: 5,
    image: "/dest-tokyo.png",
    costs: { flights: 720, hotel: 520, activities: 180 },
    highlights: ["Shibuya crossing", "Mt. Fuji day trip", "Tsukiji market"],
  },
  {
    id: "bali",
    destination: "Bali",
    country: "Indonesia",
    emoji: "🇮🇩",
    days: 7,
    image: "/dest-bali.png",
    costs: { flights: 580, hotel: 420, activities: 150 },
    highlights: ["Ubud rice fields", "Temple hopping", "Sunset at Uluwatu"],
  },
  {
    id: "lisbon",
    destination: "Lisbon",
    country: "Portugal",
    emoji: "🇵🇹",
    days: 4,
    image: "/dest-portugal.png",
    costs: { flights: 480, hotel: 380, activities: 130 },
    highlights: ["Alfama district", "Sintra castles", "Fado show"],
  },
];

type CostEntry = { label: string; amount: number; total: number; color: string; icon: React.ElementType };

function CostBar({ label, amount, total, color, icon: Icon }: CostEntry) {
  const pct = Math.round((amount / total) * 100);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px" }}>
      <Icon size={13} style={{ color, flexShrink: 0 }} />
      <span style={{ color: "#8a9bc5", width: "72px", flexShrink: 0 }}>{label}</span>
      <div style={{ flex: 1, height: "6px", background: "rgba(255,255,255,0.06)", borderRadius: "9999px", overflow: "hidden" }}>
        <div style={{ height: "100%", borderRadius: "9999px", background: color, width: `${pct}%` }} />
      </div>
      <span style={{ color: "#fff", fontWeight: 600, width: "52px", textAlign: "right", fontSize: "12px" }}>${amount.toLocaleString()}</span>
    </div>
  );
}

export default function ExampleTripsSection() {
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
    <section ref={ref} id="example-trips" style={{ width: "100%", padding: "clamp(56px, 8vw, 96px) 0", background: "linear-gradient(180deg, #080c14 0%, #0a0f1e 100%)", position: "relative", overflow: "hidden" }}>
      {/* Subtle decorations */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg, transparent, rgba(167,139,250,0.2), transparent)" }} />
      <div style={{ position: "absolute", top: "50%", right: "-100px", width: "500px", height: "500px", background: "radial-gradient(ellipse, rgba(167,139,250,0.04) 0%, transparent 70%)", pointerEvents: "none" }} />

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
            background: "rgba(167,139,250,0.1)", border: "1px solid rgba(167,139,250,0.25)",
            color: "#a78bfa", fontSize: "13px", fontWeight: 600, marginBottom: "16px",
          }}>
            ✦ Sample Itineraries
          </div>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, color: "#fff", marginBottom: "16px", lineHeight: 1.1 }}>
            Real trips, real{" "}
            <span style={{ background: "linear-gradient(135deg, #e96c50, #f4845f, #f9a87a)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>savings</span>
          </h2>
          <p style={{ color: "#8a9bc5", fontSize: "1.125rem", maxWidth: "480px", margin: "0 auto", lineHeight: 1.6 }}>
            See what our AI builds. Full itineraries with optimized flights and hotels.
          </p>
        </div>

        {/* Trip cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }} className="trips-grid">
          {exampleTrips.map((trip, i) => {
            const total = trip.costs.flights + trip.costs.hotel + trip.costs.activities;
            return (
              <div
                key={trip.id}
                style={{
                  borderRadius: "20px",
                  overflow: "hidden",
                  background: "#0e1625",
                  border: "1px solid rgba(255,255,255,0.08)",
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(40px)",
                  transition: `opacity 0.7s ease ${i * 120}ms, transform 0.7s ease ${i * 120}ms, box-shadow 0.3s ease`,
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = "0 24px 60px rgba(0,0,0,0.5)"; (e.currentTarget as HTMLDivElement).style.transform = "translateY(-8px)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = "none"; (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)"; }}
              >
                {/* Image header */}
                <div style={{ position: "relative", height: "200px", overflow: "hidden" }}>
                  <img src={trip.image} alt={trip.destination} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, #0e1625 0%, transparent 60%)" }} />
                  <div style={{
                    position: "absolute", top: "12px", right: "12px",
                    padding: "4px 10px", borderRadius: "9999px",
                    background: "rgba(14,22,37,0.8)", backdropFilter: "blur(12px)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    fontSize: "12px", color: "#fff", fontWeight: 600,
                  }}>
                    {trip.days} days
                  </div>
                  <div style={{ position: "absolute", bottom: "12px", left: "16px", display: "flex", alignItems: "center", gap: "10px" }}>
                    <span style={{ fontSize: "26px" }}>{trip.emoji}</span>
                    <div>
                      <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#fff", lineHeight: 1.2 }}>{trip.destination}</h3>
                      <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.55)" }}>{trip.country}</p>
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div style={{ padding: "20px" }}>
                  {/* Highlights */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "20px" }}>
                    {trip.highlights.map((h) => (
                      <span key={h} style={{ fontSize: "11px", padding: "4px 10px", borderRadius: "9999px", background: "rgba(255,255,255,0.06)", color: "#8a9bc5", border: "1px solid rgba(255,255,255,0.08)" }}>
                        {h}
                      </span>
                    ))}
                  </div>

                  {/* Cost breakdown */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "20px" }}>
                    <CostBar label="Flights" amount={trip.costs.flights} total={total} color="#e96c50" icon={Plane} />
                    <CostBar label="Hotel" amount={trip.costs.hotel} total={total} color="#6eb5ff" icon={Building2} />
                    <CostBar label="Activities" amount={trip.costs.activities} total={total} color="#a78bfa" icon={Camera} />
                  </div>

                  {/* Total */}
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "16px", borderTop: "1px solid rgba(255,255,255,0.07)", marginBottom: "16px" }}>
                    <span style={{ color: "#8a9bc5", fontSize: "13px" }}>Total</span>
                    <span style={{ fontSize: "1.75rem", fontWeight: 900, color: "#fff" }}>${total.toLocaleString()}</span>
                  </div>

                  {/* CTA */}
                  <button style={{
                    width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                    padding: "12px 0", borderRadius: "12px",
                    background: "linear-gradient(135deg, #e96c50, #f4845f)",
                    color: "#fff", fontSize: "14px", fontWeight: 600,
                    border: "none", cursor: "pointer",
                    transition: "box-shadow 0.3s ease, transform 0.2s ease",
                  }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 8px 30px rgba(233,108,80,0.4)"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.boxShadow = "none"; }}
                  >
                    View Itinerary
                    <ExternalLink size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .trips-grid { grid-template-columns: 1fr !important; max-width: 520px; margin: 0 auto; } }
      `}</style>
    </section>
  );
}
