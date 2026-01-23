import { TrendingUp, Award, DollarSign, Users, ArrowUpRight, Star } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/app/components/ui/sheet';

interface UniversityCardProps {
  id: number;
  name: string;
  city: string;
  tuition_fee: number;
  graduate_salary: number;
  employment_rate: number;
  description: string;
}

export function UniversityCard({
  id,
  name,
  city,
  tuition_fee,
  graduate_salary,
  employment_rate,
  description,
}: UniversityCardProps) {
  const [isCompared, setIsCompared] = useState(false);
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  useEffect(() => {
    const compared = JSON.parse(localStorage.getItem('comparedUniversities') || '[]');
    setIsCompared(compared.includes(id));
  }, [id]);

  const toggleCompare = () => {
    const compared = JSON.parse(localStorage.getItem('comparedUniversities') || '[]');
    if (isCompared) {
      const newCompared = compared.filter((uniId: number) => uniId !== id);
      localStorage.setItem('comparedUniversities', JSON.stringify(newCompared));
      setIsCompared(false);
    } else {
      compared.push(id);
      localStorage.setItem('comparedUniversities', JSON.stringify(compared));
      setIsCompared(true);
    }
  };
  return (
    <div className="glass-hover rounded-[24px] overflow-hidden group">
      <Link to={`/university/${id}`} className="block">
        {/* Placeholder Image */}
        <div className="relative h-64 overflow-hidden bg-gradient-to-br from-[#8B5CF6]/20 to-[#06B6D4]/20">
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-[#0A0A0C]/50 to-transparent"></div>
        
          {/* Badges */}
          <div className="absolute top-4 left-4 flex gap-2">
            {employment_rate > 90 && (
              <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-[#8B5CF6]/90 backdrop-blur-xl text-white text-xs font-mono">
                <Award className="w-3 h-3" />
                <span>High Employment</span>
              </div>
            )}
          </div>

          {/* Ranking */}
          <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center">
            <span className="text-white font-bold" style={{ fontFamily: 'var(--font-mono)' }}>
              #{id}
            </span>
          </div>

          {/* Content Overlay */}
          <div className="absolute bottom-4 left-4 right-4">
            <h3 className="text-2xl mb-1">{name}</h3>
            <p className="text-white/60 text-sm">{city}</p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="p-6">
          <div className="grid grid-cols-3 gap-4">
            <div>
              <div className="flex items-center gap-1 text-[#8B5CF6] mb-1">
                <TrendingUp className="w-4 h-4" />
                <span className="text-xs">Employment</span>
              </div>
              <div className="font-bold text-lg" style={{ fontFamily: 'var(--font-mono)' }}>
                {employment_rate}%
              </div>
            </div>

            <div>
              <div className="flex items-center gap-1 text-[#06B6D4] mb-1">
                <DollarSign className="w-4 h-4" />
                <span className="text-xs">Salary</span>
              </div>
              <div className="font-bold text-lg" style={{ fontFamily: 'var(--font-mono)' }}>
                {Math.round(graduate_salary / 1000)}K
              </div>
            </div>

            <div>
              <div className="flex items-center gap-1 text-[#10B981] mb-1">
                <Users className="w-4 h-4" />
                <span className="text-xs">Tuition</span>
              </div>
              <div className="font-bold text-lg" style={{ fontFamily: 'var(--font-mono)' }}>
                {Math.round(tuition_fee / 1000000)}M
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="text-white/60 text-sm mt-4 line-clamp-2">
            {description}
          </p>
        </div>
      </Link>

      {/* Buttons */}
      <div className="px-6 pb-6">
        <div className="flex gap-2">
          <button 
            onClick={(e) => { e.preventDefault(); toggleCompare(); }}
            className={`flex-1 px-4 py-3 rounded-xl border transition-all flex items-center justify-center gap-2 ${
              isCompared 
                ? 'bg-[#8B5CF6]/20 border-[#8B5CF6]/30 text-[#8B5CF6]' 
                : 'bg-white/5 border-white/10 hover:bg-white/10'
            }`}
          >
            <Star className={`w-4 h-4 ${isCompared ? 'fill-current' : ''}`} />
            <span>{isCompared ? 'В сравнении' : 'Сравнить'}</span>
          </button>
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
              <button 
                onClick={(e) => e.preventDefault()}
                className="flex-1 px-4 py-3 rounded-xl bg-white/5 hover:bg-[#8B5CF6]/20 border border-white/10 hover:border-[#8B5CF6]/30 transition-all flex items-center justify-center gap-2 group/btn"
              >
                <span>Подробнее</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
              </button>
            </SheetTrigger>
            <SheetContent className="glass border-white/10 backdrop-blur-xl">
              <SheetHeader>
                <SheetTitle className="text-2xl">{name}</SheetTitle>
                <SheetDescription className="text-white/60">{city}</SheetDescription>
              </SheetHeader>
              <div className="mt-6 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="glass p-4 rounded-xl">
                    <div className="text-[#8B5CF6] text-sm mb-1">Стоимость обучения</div>
                    <div className="text-xl font-bold">{Math.round(tuition_fee / 1000000)}M KZT/год</div>
                  </div>
                  <div className="glass p-4 rounded-xl">
                    <div className="text-[#06B6D4] text-sm mb-1">Средняя зарплата</div>
                    <div className="text-xl font-bold">{Math.round(graduate_salary / 1000)}K KZT/мес</div>
                  </div>
                  <div className="glass p-4 rounded-xl">
                    <div className="text-[#10B981] text-sm mb-1">Трудоустройство</div>
                    <div className="text-xl font-bold">{employment_rate}%</div>
                  </div>
                  <div className="glass p-4 rounded-xl">
                    <div className="text-[#8B5CF6] text-sm mb-1">ROI</div>
                    <div className="text-xl font-bold">{Math.round((graduate_salary / tuition_fee) * 100)}%</div>
                  </div>
                </div>
                <div className="glass p-4 rounded-xl">
                  <h4 className="text-lg font-semibold mb-2">Описание</h4>
                  <p className="text-white/80">{description}</p>
                </div>
                <div className="glass p-4 rounded-xl">
                  <h4 className="text-lg font-semibold mb-2">Карта расположения</h4>
                  <div className="bg-gradient-to-br from-purple-500/20 to-cyan-500/20 h-32 rounded-lg flex items-center justify-center">
                    <span className="text-white/60">Карта {city}</span>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </div>
  );
}
