import { UniversityCard } from './UniversityCard';
import { Sparkles, TrendingUp } from 'lucide-react';

export function BentoGrid() {
  const topUniversities = [
    {
      name: 'MIT',
      location: 'Cambridge, MA',
      image: 'https://images.unsplash.com/photo-1732596290220-1d73b74f24e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxNSVQlMjB1bml2ZXJzaXR5fGVufDF8fHx8MTc2OTA5OTcxOHww&ixlib=rb-4.1.0&q=80&w=1080',
      roi: 98,
      avgSalary: '$140K',
      acceptanceRate: '6%',
      ranking: 1,
      featured: true,
      trending: true,
    },
    {
      name: 'Stanford',
      location: 'Stanford, CA',
      image: 'https://images.unsplash.com/photo-1676354555185-df7a1eb39608?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxTdGFuZm9yZCUyMGNhbXB1c3xlbnwxfHx8fDE3NjkwOTk3MTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      roi: 96,
      avgSalary: '$135K',
      acceptanceRate: '4%',
      ranking: 2,
      trending: true,
    },
    {
      name: 'Harvard',
      location: 'Cambridge, MA',
      image: 'https://images.unsplash.com/photo-1622397333309-3056849bc70b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxIYXJ2YXJkJTIwdW5pdmVyc2l0eXxlbnwxfHx8fDE3NjkwOTk3MTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      roi: 95,
      avgSalary: '$130K',
      acceptanceRate: '5%',
      ranking: 3,
      featured: true,
    },
    {
      name: 'UC Berkeley',
      location: 'Berkeley, CA',
      image: 'https://images.unsplash.com/photo-1680226425348-cedaf70ec06d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwY2FtcHVzJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzY5MDc3NjcyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      roi: 92,
      avgSalary: '$125K',
      acceptanceRate: '15%',
      ranking: 4,
    },
  ];

  return (
    <section className="px-6 py-20">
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
            <UniversityCard {...topUniversities[0]} />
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

          {/* Bottom Row - 3 Cards */}
          <div className="lg:col-span-4">
            <UniversityCard {...topUniversities[1]} />
          </div>
          <div className="lg:col-span-4">
            <UniversityCard {...topUniversities[2]} />
          </div>
          <div className="lg:col-span-4">
            <UniversityCard {...topUniversities[3]} />
          </div>
        </div>
      </div>
    </section>
  );
}
