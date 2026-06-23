import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import GrowthShowcase from './components/GrowthShowcase';
import ProcessSection from './components/ProcessSection';
import PricingSection from './components/PricingSection';
import FooterCTA from './components/FooterCTA';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <GrowthShowcase />
        <ProcessSection />
        <PricingSection />
        <FooterCTA />
      </main>
    </div>
  );
}

export default App;
