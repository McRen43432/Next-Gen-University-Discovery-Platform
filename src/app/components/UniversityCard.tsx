import { TrendingUp, Award, DollarSign, Users, ArrowUpRight } from 'lucide-react';

interface UniversityCardProps {
  name: string;
  location: string;
  image: string;
  roi: number;
  avgSalary: string;
  acceptanceRate: string;
  ranking: number;
  trending?: boolean;
  featured?: boolean;
}

export function UniversityCard({
  name,
  location,
  image,
  roi,
  avgSalary,
  acceptanceRate,
  ranking,
  trending,
  featured,
}: UniversityCardProps) {
  return (
    <div className="glass-hover rounded-[24px] overflow-hidden group cursor-pointer">
      {/* Image with Gradient Overlay */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-[#0A0A0C]/50 to-transparent"></div>
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          {trending && (
            <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-[#8B5CF6]/90 backdrop-blur-xl text-white text-xs font-mono">
              <TrendingUp className="w-3 h-3" />
              <span>Trending</span>
            </div>
          )}
          {featured && (
            <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-[#06B6D4]/90 backdrop-blur-xl text-white text-xs font-mono">
              <Award className="w-3 h-3" />
              <span>Featured</span>
            </div>
          )}
        </div>

        {/* Ranking */}
        <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center">
          <span className="text-white font-bold" style={{ fontFamily: 'var(--font-mono)' }}>
            #{ranking}
          </span>
        </div>

        {/* Content Overlay */}
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-2xl mb-1">{name}</h3>
          <p className="text-white/60 text-sm">{location}</p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="p-6">
        <div className="grid grid-cols-3 gap-4">
          <div>
            <div className="flex items-center gap-1 text-[#8B5CF6] mb-1">
              <TrendingUp className="w-4 h-4" />
              <span className="text-xs">ROI</span>
            </div>
            <div className="font-bold text-lg" style={{ fontFamily: 'var(--font-mono)' }}>
              {roi}%
            </div>
          </div>

          <div>
            <div className="flex items-center gap-1 text-[#06B6D4] mb-1">
              <DollarSign className="w-4 h-4" />
              <span className="text-xs">Salary</span>
            </div>
            <div className="font-bold text-lg" style={{ fontFamily: 'var(--font-mono)' }}>
              {avgSalary}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-1 text-[#10B981] mb-1">
              <Users className="w-4 h-4" />
              <span className="text-xs">Rate</span>
            </div>
            <div className="font-bold text-lg" style={{ fontFamily: 'var(--font-mono)' }}>
              {acceptanceRate}
            </div>
          </div>
        </div>

        <button className="w-full mt-6 px-4 py-3 rounded-xl bg-white/5 hover:bg-[#8B5CF6]/20 border border-white/10 hover:border-[#8B5CF6]/30 transition-all flex items-center justify-center gap-2 group/btn">
          <span>Подробнее</span>
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
        </button>
      </div>
    </div>
  );
}
