import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrendingSection from "@/components/TrendingSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import ExampleTripsSection from "@/components/ExampleTripsSection";
import CategoriesSection from "@/components/CategoriesSection";
import AiFeaturesSection from "@/components/AiFeaturesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import BlogSection from "@/components/BlogSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <TrendingSection />
      <HowItWorksSection />
      <ExampleTripsSection />
      <CategoriesSection />
      <AiFeaturesSection />
      <TestimonialsSection />
      <BlogSection />
      <Footer />
    </main>
  );
}
