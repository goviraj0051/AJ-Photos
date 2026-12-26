import HeroSection from "./components/sections/HeroSection";
import BeforeAfterSlider from "./components/sections/BeforeAfterSlider";
import EventPackages from "./components/sections/EventPackages";
import PortfolioSection from "./components/sections/PortfolioSection";
import ServicesSection from "./components/sections/ServicesSection";
import TestimonialsSection from "./components/sections/TestimonialsSection";
import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";
import WhatsAppFloat from "./components/common/WhatsAppFloat";
import { useLenis } from "./hooks/useLenis";

export default function App() {
  useLenis();

  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <PortfolioSection />
        <BeforeAfterSlider />
        <EventPackages />
        <TestimonialsSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
