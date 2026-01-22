import { Navigation } from '@/app/components/Navigation';
import { HeroSection } from '@/app/components/HeroSection';
import { BentoGrid } from '@/app/components/BentoGrid';
import { ROITracker } from '@/app/components/ROITracker';
import { ComparisonModule } from '@/app/components/ComparisonModule';
import { Footer } from '@/app/components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <BentoGrid />
      <ROITracker />
      <ComparisonModule />
      <Footer />
    </div>
  );
}
