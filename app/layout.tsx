import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wandr — AI Travel Planner | Plan Your Perfect Trip in Seconds",
  description:
    "Wandr uses advanced AI to plan your perfect trip. Enter your budget and travel style, and get flights, hotels, and itineraries optimized just for you. Discover trending destinations and plan smarter.",
  keywords: ["AI travel planner", "trip planner", "budget travel", "flight deals", "hotel deals", "travel itinerary"],
  openGraph: {
    title: "Wandr — AI Travel Planner",
    description: "Plan your dream trip with AI. Flights, hotels, experiences — all optimized.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-[#080c14] text-[#f0f4ff] antialiased">
        {children}
      </body>
    </html>
  );
}
