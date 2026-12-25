import { ContactSection } from './components/ContactSection';
import { FeaturesGrid } from './components/FeaturesGrid';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ShowcaseSection } from './components/ShowcaseSection';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#170C3B]">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <ShowcaseSection />
        <FeaturesGrid />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
