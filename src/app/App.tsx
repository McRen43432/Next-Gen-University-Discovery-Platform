import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Navigation } from '@/app/components/Navigation';
import { HeroSection } from '@/app/components/HeroSection';
import { BentoGrid } from '@/app/components/BentoGrid';
import { ROITracker } from '@/app/components/ROITracker';
import { ComparisonModule } from '@/app/components/ComparisonModule';
import { Footer } from '@/app/components/Footer';
import { UniversityDetail } from '@/app/components/UniversityDetail';
import { Professions } from '@/app/components/Professions';
import { Resources } from '@/app/components/Resources';
import { Skeleton } from '@/app/components/ui/skeleton';
import { Alert, AlertDescription } from '@/app/components/ui/alert';

interface University {
  id: number;
  name: string;
  city: string;
  tuition_fee: number;
  graduate_salary: number;
  employment_rate: number;
  description: string;
}

function HomePage() {
  const [universities, setUniversities] = useState<University[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    console.log('Fetching universities from backend...');
    fetch('/api/universities')
      .then(response => {
        console.log('Response status:', response.status);
        if (!response.ok) throw new Error('Failed to fetch universities');
        return response.json();
      })
      .then(data => {
        console.log('Data received:', data);
        setUniversities(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Fetch error:', error);
        setError(error.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      {loading ? (
        <div className="px-6 py-20">
          <div className="max-w-[1400px] mx-auto">
            <Skeleton className="h-12 w-96 mb-12" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <Skeleton className="lg:col-span-7 h-64" />
              <Skeleton className="lg:col-span-5 h-64" />
              <Skeleton className="lg:col-span-4 h-64" />
              <Skeleton className="lg:col-span-4 h-64" />
              <Skeleton className="lg:col-span-4 h-64" />
            </div>
          </div>
        </div>
      ) : error ? (
        <div className="px-6 py-20">
          <div className="max-w-[900px] mx-auto">
            <Alert className="border-red-500/20 bg-red-500/10">
              <AlertDescription className="text-red-400">
                Ошибка загрузки данных: {error}
              </AlertDescription>
            </Alert>
          </div>
        </div>
      ) : (
        <BentoGrid universities={universities} searchQuery={searchQuery} />
      )}
      <ROITracker />
      <ComparisonModule />
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/university/:id" element={<UniversityDetail />} />
        <Route path="/professions" element={<Professions />} />
        <Route path="/resources" element={<Resources />} />
      </Routes>
    </Router>
  );
}
