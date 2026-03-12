"use client";
import { useRef, useEffect, useState, useCallback } from "react";
import { ArrowRight, Clock, ChevronLeft, ChevronRight } from "lucide-react";

const posts = [
  {
    id: 1,
    tag: "Budget Travel",
    tagColor: "#4ade80",
    title: "Best Cheap Countries to Visit in 2025",
    excerpt: "Travel the world without breaking the bank. These destinations offer incredible experiences for under $50/day.",
    readTime: "5 min read",
    date: "Mar 5, 2025",
    gradientFrom: "#1a3a2a",
    gradientTo: "#0f2a3a",
    accent: "#4ade80",
  },
  {
    id: 2,
    tag: "Weekend Trips",
    tagColor: "#e96c50",
    title: "Top 10 Weekend Getaways from Washington DC",
    excerpt: "Perfect short escapes just hours from DC — mountains, beaches, and charming small towns await.",
    readTime: "4 min read",
    date: "Mar 2, 2025",
    gradientFrom: "#3a1a12",
    gradientTo: "#2a1208",
    accent: "#e96c50",
  },
  {
    id: 3,
    tag: "Hidden Gems",
    tagColor: "#a78bfa",
    title: "Hidden Travel Destinations You've Never Heard Of",
    excerpt: "Skip the tourist crowds. These off-the-beaten-path destinations are breathtaking — and affordable.",
    readTime: "6 min read",
    date: "Feb 28, 2025",
    gradientFrom: "#1e1530",
    gradientTo: "#0f1a35",
    accent: "#a78bfa",
  },
  {
    id: 4,
    tag: "Food & Culture",
    tagColor: "#f97316",
    title: "Best Food Destinations in Southeast Asia",
    excerpt: "From Bangkok street food to Hoi An's famous white rose dumplings — a foodie's guide to Asia.",
    readTime: "7 min read",
    date: "Feb 22, 2025",
    gradientFrom: "#2a1a08",
    gradientTo: "#1a1206",
    accent: "#f97316",
  },
  {
    id: 5,
    tag: "Solo Travel",
    tagColor: "#6eb5ff",
    title: "The Complete Solo Travel Safety Guide",
    excerpt: "Everything you need to know to travel alone with confidence — from packing to navigating new cities.",
    readTime: "8 min read",
    date: "Feb 18, 2025",
    gradientFrom: "#0f1e35",
    gradientTo: "#0a1525",
    accent: "#6eb5ff",
  },
];

function BlogCard({ post, accent }: { post: typeof posts[0]; accent?: boolean }) {
  const [hovered, setHovered] = useState(false);
  return (
    <article
      style={{
        borderRadius: "16px",
        overflow: "hidden",
        background: "#0e1625",
        border: hovered ? `1px solid ${post.accent}30` : "1px solid rgba(255,255,255,0.08)",
        cursor: "pointer",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        transition: "transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease",
        boxShadow: hovered ? `0 20px 50px rgba(0,0,0,0.5), 0 0 30px ${post.accent}15` : "none",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Thumbnail */}
      <div style={{
        height: "150px",
        background: `linear-gradient(135deg, ${post.gradientFrom} 0%, ${post.gradientTo} 100%)`,
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "flex-end",
        padding: "14px",
        flexShrink: 0,
      }}>
        <div style={{ position: "absolute", top: "16px", right: "16px", width: "70px", height: "70px", background: `radial-gradient(ellipse, ${post.accent}35 0%, transparent 70%)`, borderRadius: "50%" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(${post.accent}08 1px, transparent 1px), linear-gradient(90deg, ${post.accent}08 1px, transparent 1px)`, backgroundSize: "24px 24px" }} />
        <span style={{ fontSize: "11px", fontWeight: 600, padding: "4px 11px", borderRadius: "9999px", color: "#fff", background: `${post.tagColor}30`, border: `1px solid ${post.tagColor}50`, position: "relative", zIndex: 1 }}>
          {post.tag}
        </span>
      </div>

      {/* Content */}
      <div style={{ padding: "18px", display: "flex", flexDirection: "column", flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "11px", color: "#8a9bc5", marginBottom: "10px" }}>
          <Clock size={11} />
          <span>{post.readTime}</span>
          <span style={{ color: "rgba(255,255,255,0.12)" }}>·</span>
          <span>{post.date}</span>
        </div>

        <h3 style={{ fontSize: "14px", fontWeight: 700, color: hovered ? post.accent : "#fff", marginBottom: "8px", lineHeight: 1.4, transition: "color 0.2s ease" }}>
          {post.title}
        </h3>

        <p style={{ color: "#8a9bc5", fontSize: "12.5px", lineHeight: 1.6, marginBottom: "14px", flex: 1, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
          {post.excerpt}
        </p>

        <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "11px", color: post.accent, fontWeight: 600 }}>
          Read article <ArrowRight size={11} />
        </div>
      </div>
    </article>
  );
}

export default function BlogSection() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [current, setCurrent] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setCardsPerView(1);
      else if (window.innerWidth < 960) setCardsPerView(2);
      else setCardsPerView(3);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxIndex = posts.length - cardsPerView;
  const prev = useCallback(() => setCurrent((c) => Math.max(0, c - 1)), []);
  const next = useCallback(() => setCurrent((c) => Math.min(maxIndex, c + 1)), [maxIndex]);

  const visiblePosts = posts.slice(current, current + cardsPerView);
  // Pad if needed (for consistent grid)
  const displayPosts = [...visiblePosts];

  return (
    <section ref={ref} id="blog" style={{ width: "100%", padding: "clamp(56px, 8vw, 96px) 0", background: "linear-gradient(180deg, #080c14 0%, #0a0f1e 100%)", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg, transparent, rgba(167,139,250,0.2), transparent)" }} />
      <div style={{ position: "absolute", top: "30%", left: "-100px", width: "400px", height: "400px", background: "radial-gradient(ellipse, rgba(167,139,250,0.05) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "flex-end",
          justifyContent: "space-between",
          marginBottom: "40px",
          gap: "16px",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(32px)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
        }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "6px 16px", borderRadius: "9999px", background: "rgba(167,139,250,0.1)", border: "1px solid rgba(167,139,250,0.25)", color: "#a78bfa", fontSize: "13px", fontWeight: 600, marginBottom: "14px" }}>
              Travel Blog
            </div>
            <h2 style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.75rem)", fontWeight: 800, color: "#fff", lineHeight: 1.15 }}>
              Travel smarter,{" "}
              <span style={{ background: "linear-gradient(135deg, #6eb5ff, #a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>go further</span>
            </h2>
          </div>
          <a href="#" style={{ display: "flex", alignItems: "center", gap: "6px", color: "#8a9bc5", fontSize: "13px", fontWeight: 500, textDecoration: "none", whiteSpace: "nowrap" }}
            onMouseEnter={(e) => (e.currentTarget as HTMLAnchorElement).style.color = "#fff"}
            onMouseLeave={(e) => (e.currentTarget as HTMLAnchorElement).style.color = "#8a9bc5"}
          >
            All articles <ArrowRight size={14} />
          </a>
        </div>

        {/* Carousel */}
        <div style={{ opacity: visible ? 1 : 0, transition: "opacity 0.7s ease 0.2s" }}>
          {/* Cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${cardsPerView}, 1fr)`,
              gap: "18px",
              marginBottom: "28px",
              transition: "grid-template-columns 0.3s ease",
            }}
          >
            {displayPosts.map((post) => (
              <BlogCard key={`${post.id}-${current}`} post={post} />
            ))}
          </div>

          {/* Controls */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px" }}>
            <button
              onClick={prev}
              disabled={current === 0}
              aria-label="Previous articles"
              style={{
                width: "38px", height: "38px", borderRadius: "50%",
                display: "flex", alignItems: "center", justifyContent: "center",
                background: current === 0 ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.09)",
                color: current === 0 ? "rgba(255,255,255,0.2)" : "#8a9bc5",
                cursor: current === 0 ? "not-allowed" : "pointer",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => { if (current !== 0) { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.12)"; (e.currentTarget as HTMLButtonElement).style.color = "#fff"; } }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = current === 0 ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLButtonElement).style.color = current === 0 ? "rgba(255,255,255,0.2)" : "#8a9bc5"; }}
            >
              <ChevronLeft size={17} />
            </button>

            {/* Dots */}
            <div style={{ display: "flex", gap: "6px" }}>
              {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  aria-label={`Go to article group ${i + 1}`}
                  style={{
                    width: i === current ? "20px" : "6px",
                    height: "6px",
                    borderRadius: "9999px",
                    background: i === current ? "#a78bfa" : "rgba(255,255,255,0.2)",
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
              disabled={current >= maxIndex}
              aria-label="Next articles"
              style={{
                width: "38px", height: "38px", borderRadius: "50%",
                display: "flex", alignItems: "center", justifyContent: "center",
                background: current >= maxIndex ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.09)",
                color: current >= maxIndex ? "rgba(255,255,255,0.2)" : "#8a9bc5",
                cursor: current >= maxIndex ? "not-allowed" : "pointer",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => { if (current < maxIndex) { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.12)"; (e.currentTarget as HTMLButtonElement).style.color = "#fff"; } }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = current >= maxIndex ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLButtonElement).style.color = current >= maxIndex ? "rgba(255,255,255,0.2)" : "#8a9bc5"; }}
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
