import { UniversityCard } from './UniversityCard';
import { Sparkles, TrendingUp } from 'lucide-react';

interface University {
  id: number;
  name: string;
  city: string;
  tuition_fee: number;
  graduate_salary: number;
  employment_rate: number;
  description: string;
}

interface BentoGridProps {
  universities: University[];
  searchQuery: string;
}

export function BentoGrid({ universities, searchQuery }: BentoGridProps) {
  const filteredUniversities = universities.filter(uni =>
    uni.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    uni.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
    uni.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="university-results" className="px-6 py-20">
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-[#8B5CF6]" />
              <span className="text-sm text-[#8B5CF6] font-mono">AI-Powered Rankings</span>
            </div>
            <h2>Топовые университеты 2026</h2>
            <p className="text-white/60 mt-2">
              Проанализировано на основе реальных данных о карьере и зарплатах
            </p>
          </div>
          
          <button className="hidden md:flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 hover:bg-white/5 transition-all">
            <span>Все вузы</span>
            <TrendingUp className="w-4 h-4" />
          </button>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Large Featured Card - 60% width */}
          <div className="lg:col-span-7">
            {filteredUniversities.length > 0 && <UniversityCard {...filteredUniversities[0]} />}
          </div>

          {/* Trend Widget - 40% width */}
          <div className="lg:col-span-5">
            <div className="glass-hover rounded-[24px] p-8 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#06B6D4] to-[#8B5CF6] flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-sm text-white/60">Тренд недели</h4>
                    <h3 className="text-xl">AI/ML Engineering</h3>
                  </div>
                </div>

                <p className="text-white/60 mb-6">
                  Спрос на специалистов в области искусственного интеллекта вырос на 340% за последний год
                </p>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                    <span className="text-sm">Средняя зарплата</span>
                    <span className="font-mono font-bold text-[#06B6D4]">$165K</span>
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                    <span className="text-sm">Рост спроса</span>
                    <span className="font-mono font-bold text-[#10B981]">+340%</span>
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                    <span className="text-sm">Открытых вакансий</span>
                    <span className="font-mono font-bold text-[#8B5CF6]">45.2K</span>
                  </div>
                </div>
              </div>

              <button className="w-full mt-6 px-4 py-3 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] hover:opacity-90 transition-all text-white font-medium">
                Узнать больше
              </button>
            </div>
          </div>

          {/* Bottom Row - Remaining Cards */}
          {filteredUniversities.slice(1).map((uni) => (
            <div key={uni.id} className="lg:col-span-4">
              <UniversityCard {...uni} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
