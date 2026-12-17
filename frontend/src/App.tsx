import BuiltForBothSides from "./components/landing/BuiltForBothSides";
import CtaBanner from "./components/landing/CtaBanner";
import FeatureStrip from "./components/landing/FeatureStrip";
import Footer from "./components/landing/Footer";
import Header from "./components/landing/Header";
import Hero from "./components/landing/Hero";
import HowItWorks from "./components/landing/HowItWorks";
import Opportunities from "./components/landing/Opportunities";
import PlatformSection from "./components/landing/PlatformSection";

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-navy antialiased">
      <Header />
      <main>
        <Hero />
        <FeatureStrip />
        <PlatformSection />
        <HowItWorks />
        <Opportunities />
        <BuiltForBothSides />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
