import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, TrendingUp, DollarSign, Users, Search, Filter } from 'lucide-react';
import { Navigation } from './Navigation';
import { Footer } from './Footer';

interface Profession {
  id: number;
  name: string;
  category: string;
  avg_salary: number;
  demand: string;
  description: string;
}

export function Professions() {
  const [professions, setProfessions] = useState<Profession[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    fetch('/api/professions')
      .then(response => response.json())
      .then(data => {
        setProfessions(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching professions:', error);
        setLoading(false);
      });
  }, []);

  const filteredProfessions = professions.filter(profession => {
    const matchesSearch = profession.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         profession.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || profession.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['all', ...Array.from(new Set(professions.map(p => p.category)))];

  const getDemandColor = (demand: string) => {
    switch (demand) {
      case 'Высокий': return '#10B981';
      case 'Средний': return '#F59E0B';
      case 'Низкий': return '#EF4444';
      default: return '#6B7280';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <div className="px-6 py-20">
          <div className="max-w-[1400px] mx-auto">
            <div className="animate-pulse">
              <div className="h-12 bg-white/10 rounded w-1/3 mb-8"></div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="glass p-6 rounded-xl">
                    <div className="h-6 bg-white/10 rounded mb-4"></div>
                    <div className="h-4 bg-white/10 rounded mb-2"></div>
                    <div className="h-4 bg-white/10 rounded w-2/3"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-6">
        <div className="max-w-[900px] mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Briefcase className="w-5 h-5 text-[#8B5CF6]" />
            <span className="text-sm text-[#8B5CF6] font-mono">КАРЬЕРНЫЕ ВОЗМОЖНОСТИ</span>
          </div>
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">
            Выберите свою профессию
          </h1>
          <p className="text-lg text-white/60">
            Исследуйте востребованные специальности и их потенциал заработка в Казахстане
          </p>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="px-6 pb-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="glass rounded-[24px] p-6 mb-8">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/40" />
                <input
                  type="text"
                  placeholder="Поиск профессий..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#8B5CF6] transition-colors"
                />
              </div>

              {/* Category Filter */}
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/40" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="pl-10 pr-8 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#8B5CF6] transition-colors appearance-none"
                >
                  <option value="all">Все категории</option>
                  {categories.slice(1).map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <div className="text-white/60 mb-8">
            Найдено {filteredProfessions.length} профессий
          </div>

          {/* Professions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProfessions.map((profession) => (
              <div key={profession.id} className="glass hover-lift rounded-xl p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#8B5CF6] to-[#06B6D4] rounded-xl flex items-center justify-center">
                      <Briefcase className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{profession.name}</h3>
                      <span className="text-sm text-white/60">{profession.category}</span>
                    </div>
                  </div>
                  <div
                    className="px-3 py-1 rounded-full text-xs font-medium"
                    style={{
                      backgroundColor: `${getDemandColor(profession.demand)}20`,
                      color: getDemandColor(profession.demand)
                    }}
                  >
                    {profession.demand}
                  </div>
                </div>

                <p className="text-white/80 mb-6">{profession.description}</p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-[#06B6D4] mb-1">
                      <DollarSign className="w-4 h-4" />
                      <span className="text-sm">Зарплата</span>
                    </div>
                    <div className="font-bold text-lg">{Math.round(profession.avg_salary / 1000)}K ₸</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-[#10B981] mb-1">
                      <TrendingUp className="w-4 h-4" />
                      <span className="text-sm">Спрос</span>
                    </div>
                    <div className="font-bold text-lg" style={{ color: getDemandColor(profession.demand) }}>
                      {profession.demand}
                    </div>
                  </div>
                </div>

                <Link
                  to="/"
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-white/5 hover:bg-[#8B5CF6]/20 border border-white/10 hover:border-[#8B5CF6]/30 rounded-xl transition-all"
                >
                  <Users className="w-4 h-4" />
                  Найти университеты
                </Link>
              </div>
            ))}
          </div>

          {filteredProfessions.length === 0 && (
            <div className="text-center py-12">
              <div className="text-white/60 text-lg mb-4">Профессии не найдены</div>
              <p className="text-white/40">Попробуйте изменить параметры поиска</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}