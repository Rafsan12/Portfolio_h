import AboutSection from "@/components/Home/AboutSection";
import Footer from "@/components/Home/Footer";
import HeroSection from "@/components/Home/HeroSection";
import TestimonialsSection from "@/components/Home/TestimonialsSection";
import WorkSection from "@/components/Home/WorkSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <WorkSection />
      <TestimonialsSection />
      <Footer />
    </>
  );
}
