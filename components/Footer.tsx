"use client";
import { Compass, Twitter, Instagram, Youtube, Github } from "lucide-react";

const footerLinks = {
  Destinations: ["Japan", "Bali", "Iceland", "Portugal", "Tokyo", "New York"],
  "Travel Guides": ["Budget Travel", "Luxury Travel", "Weekend Getaways", "Family Travel", "Solo Travel"],
  Company: ["About Us", "Careers", "Press", "Blog", "Partner Program"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "Affiliate Disclosure", "Sitemap"],
};

const socialLinks = [
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Youtube, label: "YouTube", href: "#" },
  { icon: Github, label: "GitHub", href: "#" },
];

export default function Footer() {
  return (
    <footer style={{ background: "#060a12", borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: "64px", paddingBottom: "32px" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        {/* CTA banner */}
        <div style={{
          borderRadius: "20px",
          background: "linear-gradient(135deg, rgba(233,108,80,0.18) 0%, rgba(233,108,80,0.08) 50%, transparent 100%)",
          border: "1px solid rgba(233,108,80,0.2)",
          padding: "32px",
          marginBottom: "56px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "24px",
        }}>
          <div>
            <h3 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#fff", marginBottom: "6px" }}>Ready to plan your next adventure?</h3>
            <p style={{ color: "#8a9bc5", fontSize: "14px" }}>Join 2.4 million travelers using AI to plan smarter trips.</p>
          </div>
          <button style={{
            flexShrink: 0,
            padding: "14px 28px",
            borderRadius: "12px",
            background: "linear-gradient(135deg, #e96c50, #f4845f)",
            color: "#fff",
            fontWeight: 600,
            fontSize: "15px",
            border: "none",
            cursor: "pointer",
            transition: "box-shadow 0.3s ease, transform 0.2s ease",
            whiteSpace: "nowrap",
          }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 8px 30px rgba(233,108,80,0.4)"; (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.03)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.boxShadow = "none"; (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)"; }}
          >
            Start Planning Free →
          </button>
        </div>

        {/* Links grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "32px", marginBottom: "56px" }} className="footer-links-grid">
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 style={{ fontSize: "11px", fontWeight: 700, color: "#8a9bc5", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "16px" }}>{section}</h4>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" style={{ fontSize: "13.5px", color: "rgba(138,155,197,0.7)", textDecoration: "none", transition: "color 0.2s ease" }}
                      onMouseEnter={(e) => (e.currentTarget as HTMLAnchorElement).style.color = "#fff"}
                      onMouseLeave={(e) => (e.currentTarget as HTMLAnchorElement).style.color = "rgba(138,155,197,0.7)"}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "20px",
          paddingTop: "24px",
          borderTop: "1px solid rgba(255,255,255,0.07)",
        }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{
              width: "34px", height: "34px", borderRadius: "10px",
              background: "linear-gradient(135deg, #e96c50, #f9a87a)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <Compass size={17} color="#fff" />
            </div>
            <span style={{ fontSize: "1.2rem", fontWeight: 800, color: "#fff" }}>
              wan<span style={{ background: "linear-gradient(135deg, #e96c50, #f4845f)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>dr</span>
            </span>
          </div>

          {/* Copyright */}
          <p style={{ fontSize: "12px", color: "rgba(138,155,197,0.5)", textAlign: "center" }}>
            © {new Date().getFullYear()} Wandr. All rights reserved. · Travel smarter with AI.
          </p>

          {/* Social */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                style={{
                  width: "34px", height: "34px", borderRadius: "9px",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.09)",
                  color: "#8a9bc5",
                  textDecoration: "none",
                  transition: "background 0.2s ease, color 0.2s ease, border-color 0.2s ease",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.1)"; (e.currentTarget as HTMLAnchorElement).style.color = "#fff"; (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.15)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.05)"; (e.currentTarget as HTMLAnchorElement).style.color = "#8a9bc5"; (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.09)"; }}
              >
                <s.icon size={15} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) { .footer-links-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 480px) { .footer-links-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </footer>
  );
}
