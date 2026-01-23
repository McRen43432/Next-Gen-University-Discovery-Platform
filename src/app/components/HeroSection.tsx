import { Search, Sparkles, TrendingUp, MapPin } from 'lucide-react';
import { useState } from 'react';

interface HeroSectionProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export function HeroSection({ searchQuery, setSearchQuery }: HeroSectionProps) {
  const [isFocused, setIsFocused] = useState(false);

  const quickSearches = [
    { icon: TrendingUp, text: 'Высокий ROI в IT', color: '#8B5CF6' },
    { icon: MapPin, text: 'Москва, Computer Science', color: '#06B6D4' },
    { icon: Sparkles, text: 'Стартап-карьера', color: '#10B981' },
  ];

  return (
    <section id="hero" className="relative pt-40 pb-20 px-6">
      <div className="max-w-[900px] mx-auto text-center">
        {/* Hero Heading */}
        <div className="mb-4">
          <span className="inline-block px-4 py-2 rounded-full bg-[#8B5CF6]/10 border border-[#8B5CF6]/30 text-[#8B5CF6] text-sm font-mono mb-6">
            2026 • Digital Intelligence Platform
          </span>
        </div>

        <h1 className="mb-6 bg-gradient-to-r from-white via-white to-white/70 bg-clip-text text-transparent">
          Твоё будущее — это математика, а не случайность
        </h1>

        <p className="text-xl text-white/60 mb-12 max-w-[600px] mx-auto">
          Найдите идеальный университет на основе реальных данных о зарплатах, 
          карьерном росте и ROI инвестиций в образование
        </p>

        {/* AI Search Bar */}
        <div className="relative mb-8">
          <div 
            className={`glass rounded-[20px] p-2 transition-all duration-300 ${
              isFocused ? 'glow-violet' : ''
            }`}
          >
            <div className="flex items-center gap-3 bg-white/5 rounded-[16px] px-6 py-4">
              <Sparkles className="w-5 h-5 text-[#8B5CF6]" />
              <input
                type="text"
                placeholder="Найти вуз с высоким ROI в Нью-Йорке для IT-карьеры..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                className="flex-1 bg-transparent outline-none text-white placeholder:text-white/40"
              />
              <button 
                onClick={() => document.getElementById('university-results')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-2 rounded-xl bg-[#8B5CF6] hover:bg-[#7C4EE6] text-white transition-all flex items-center gap-2"
              >
                <Search className="w-4 h-4" />
                <span>Найти</span>
              </button>
            </div>
          </div>

          {/* Quick Search Chips */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
            <span className="text-sm text-white/40">Популярные запросы:</span>
            {quickSearches.map((item, index) => {
              const Icon = item.icon;
              return (
                <button
                  key={index}
                  className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-all text-sm"
                  style={{ borderColor: `${item.color}30` }}
                >
                  <Icon className="w-4 h-4" style={{ color: item.color }} />
                  <span className="text-white/80">{item.text}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <div className="glass rounded-[20px] p-6">
            <div className="text-3xl font-bold text-[#8B5CF6] mb-2" style={{ fontFamily: 'var(--font-mono)' }}>
              2,500+
            </div>
            <div className="text-white/60">Университетов в базе</div>
          </div>
          <div className="glass rounded-[20px] p-6">
            <div className="text-3xl font-bold text-[#06B6D4] mb-2" style={{ fontFamily: 'var(--font-mono)' }}>
              95%
            </div>
            <div className="text-white/60">Точность прогнозов ROI</div>
          </div>
          <div className="glass rounded-[20px] p-6">
            <div className="text-3xl font-bold text-[#10B981] mb-2" style={{ fontFamily: 'var(--font-mono)' }}>
              $120K
            </div>
            <div className="text-white/60">Средняя зарплата выпускников</div>
          </div>
        </div>
      </div>
    </section>
  );
}
