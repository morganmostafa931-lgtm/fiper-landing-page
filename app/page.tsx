import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhyFiper from "./components/WhyFiper";
import TradingTools from "./components/TradingTools";
import HowItWorks from "./components/HowItWorks";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import FinalCTA from "./components/FinalCTA";
import RiskWarning from "./components/RiskWarning";
import Footer from "./components/Footer";
import FloatingWA from "./components/FloatingWA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WhyFiper />
        <TradingTools />
        <HowItWorks />
        <Testimonials />
        <FAQ />
        <FinalCTA />
        <RiskWarning />
      </main>
      <Footer />
      <FloatingWA />
    </>
  );
}
