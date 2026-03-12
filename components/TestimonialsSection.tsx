"use client";
import { useRef, useEffect, useState, useCallback } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  { id: 1, quote: "Planned my Japan trip in 30 seconds. Got flights, hotels, AND a day-by-day itinerary. Absolutely mind-blowing.", author: "Sarah K.", location: "San Francisco, CA", trip: "7 days in Tokyo", avatar: "SK", color: "#e96c50", rating: 5 },
  { id: 2, quote: "Found a $1,200 Bali trip I would've never discovered on my own. The AI picked the perfect hotel and activities for us.", author: "Marcus T.", location: "Austin, TX", trip: "Honeymoon in Bali", avatar: "MT", color: "#6eb5ff", rating: 5 },
  { id: 3, quote: "As someone who HATES planning trips, this app is a game changer. Budget weekend in Portugal? Done in one minute.", author: "Priya M.", location: "New York, NY", trip: "Weekend in Lisbon", avatar: "PM", color: "#a78bfa", rating: 5 },
  { id: 4, quote: "We saved almost $600 compared to booking everything separately. The budget optimizer is pure gold.", author: "James & Lisa R.", location: "Chicago, IL", trip: "Family trip to Iceland", avatar: "JL", color: "#4ade80", rating: 5 },
  { id: 5, quote: "I travel for work constantly. This has become my go-to for weekend getaways. Fast, smart, and actually fun to use.", author: "David C.", location: "Washington, DC", trip: "Solo trip to Lisbon", avatar: "DC", color: "#fbbf24", rating: 5 },
  { id: 6, quote: "The itinerary it built for Iceland was better than anything I would've planned myself. Every day was perfectly balanced.", author: "Aisha N.", location: "London, UK", trip: "Northern Lights trip", avatar: "AN", color: "#f97316", rating: 5 },
];

export default function TestimonialsSection() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [current, setCurrent] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const total = testimonials.length;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  // Auto-advance every 4s unless hovered
  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % total);
    }, 4000);
    return () => clearInterval(timer);
  }, [isHovered, total]);

  const prev = useCallback(() => setCurrent((c) => (c - 1 + total) % total), [total]);
  const next = useCallback(() => setCurrent((c) => (c + 1) % total), [total]);

  // Determine how many cards per "view" (3 desktop, 2 tablet, 1 mobile - handled via CSS)
  // We render a sliding window of cards
  const getVisibleIndices = () => {
    // Show 3 at a time on desktop — current, current+1, current+2
    return [0, 1, 2].map((offset) => (current + offset) % total);
  };

  return (
    <section ref={ref} id="reviews" style={{ width: "100%", padding: "clamp(56px, 8vw, 96px) 0", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "800px", height: "600px", background: "radial-gradient(ellipse, rgba(251,191,36,0.04) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <div style={{
          textAlign: "center",
          marginBottom: "48px",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(32px)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
        }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            padding: "6px 16px", borderRadius: "9999px",
            background: "rgba(251,191,36,0.1)", border: "1px solid rgba(251,191,36,0.25)",
            color: "#fbbf24", fontSize: "13px", fontWeight: 600, marginBottom: "16px",
          }}>
            ★ Loved by Travelers
          </div>
          <h2 style={{ fontSize: "clamp(1.75rem, 4vw, 3rem)", fontWeight: 800, color: "#fff", marginBottom: "12px", lineHeight: 1.1 }}>
            Real stories, real{" "}
            <span style={{ background: "linear-gradient(135deg, #e96c50, #f4845f, #f9a87a)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>adventures</span>
          </h2>
          <p style={{ color: "#8a9bc5", fontSize: "1rem", maxWidth: "420px", margin: "0 auto", lineHeight: 1.6 }}>
            Over 2.4 million trips planned. Here's what travelers are saying.
          </p>
        </div>

        {/* Carousel container */}
        <div
          style={{ position: "relative", opacity: visible ? 1 : 0, transition: "opacity 0.7s ease 0.2s" }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Cards — 3 visible desktop, 1 mobile */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "20px",
              overflow: "hidden",
            }}
            className="testimonials-carousel-grid"
          >
            {getVisibleIndices().map((tIdx, position) => {
              const t = testimonials[tIdx];
              return (
                <div
                  key={`${tIdx}-${position}`}
                  style={{
                    padding: "24px",
                    borderRadius: "16px",
                    background: "#0e1625",
                    border: `1px solid ${t.color}22`,
                    transition: "transform 0.4s ease, opacity 0.4s ease",
                    opacity: 1,
                  }}
                  className={position === 1 ? "testimonial-center" : ""}
                >
                  {/* Stars */}
                  <div style={{ display: "flex", gap: "3px", marginBottom: "14px" }}>
                    {[...Array(t.rating)].map((_, j) => (
                      <Star key={j} size={13} style={{ fill: "#fbbf24", color: "#fbbf24" }} />
                    ))}
                  </div>

                  {/* Quote */}
                  <p style={{ color: "#c8d8f0", fontSize: "14px", lineHeight: 1.7, marginBottom: "18px" }}>
                    "{t.quote}"
                  </p>

                  {/* Author */}
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", paddingTop: "14px", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
                    <div style={{
                      width: "36px", height: "36px", borderRadius: "50%",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: "10px", fontWeight: 700, color: "#fff", flexShrink: 0,
                      background: `${t.color}25`, border: `1px solid ${t.color}45`,
                    }}>
                      {t.avatar}
                    </div>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <p style={{ fontSize: "13px", fontWeight: 600, color: "#fff", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{t.author}</p>
                      <p style={{ fontSize: "11px", color: "#8a9bc5" }}>{t.trip}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Prev / Next buttons */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", marginTop: "32px" }}>
            <button
              onClick={prev}
              aria-label="Previous review"
              style={{
                width: "40px", height: "40px", borderRadius: "50%",
                display: "flex", alignItems: "center", justifyContent: "center",
                background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
                color: "#8a9bc5", cursor: "pointer", transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.12)"; (e.currentTarget as HTMLButtonElement).style.color = "#fff"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.06)"; (e.currentTarget as HTMLButtonElement).style.color = "#8a9bc5"; }}
            >
              <ChevronLeft size={18} />
            </button>

            {/* Dot indicators */}
            <div style={{ display: "flex", gap: "6px" }}>
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  aria-label={`Go to review ${i + 1}`}
                  style={{
                    width: i === current ? "20px" : "6px",
                    height: "6px",
                    borderRadius: "9999px",
                    background: i === current ? "#e96c50" : "rgba(255,255,255,0.2)",
                    border: "none",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    padding: 0,
                  }}
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Next review"
              style={{
                width: "40px", height: "40px", borderRadius: "50%",
                display: "flex", alignItems: "center", justifyContent: "center",
                background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
                color: "#8a9bc5", cursor: "pointer", transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.12)"; (e.currentTarget as HTMLButtonElement).style.color = "#fff"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.06)"; (e.currentTarget as HTMLButtonElement).style.color = "#8a9bc5"; }}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .testimonials-carousel-grid {
            grid-template-columns: 1fr 1fr !important;
          }
          .testimonials-carousel-grid > *:nth-child(3) {
            display: none;
          }
        }
        @media (max-width: 560px) {
          .testimonials-carousel-grid {
            grid-template-columns: 1fr !important;
          }
          .testimonials-carousel-grid > *:nth-child(2),
          .testimonials-carousel-grid > *:nth-child(3) {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
