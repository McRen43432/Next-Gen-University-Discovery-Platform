import { Check, X, Minus, ArrowUpRight } from 'lucide-react';

interface ComparisonData {
  category: string;
  universities: {
    [key: string]: string | number | boolean;
  };
}

export function ComparisonModule() {
  const universities = ['MIT', 'Stanford', 'Harvard'];

  const comparisonData: ComparisonData[] = [
    {
      category: 'Acceptance Rate',
      universities: {
        MIT: '6%',
        Stanford: '4%',
        Harvard: '5%',
      },
    },
    {
      category: 'Avg Starting Salary',
      universities: {
        MIT: '$140K',
        Stanford: '$135K',
        Harvard: '$130K',
      },
    },
    {
      category: 'ROI Score',
      universities: {
        MIT: '98%',
        Stanford: '96%',
        Harvard: '95%',
      },
    },
    {
      category: 'Research Opportunities',
      universities: {
        MIT: true,
        Stanford: true,
        Harvard: true,
      },
    },
    {
      category: 'Industry Partnerships',
      universities: {
        MIT: true,
        Stanford: true,
        Harvard: false,
      },
    },
    {
      category: 'Online Programs',
      universities: {
        MIT: true,
        Stanford: false,
        Harvard: true,
      },
    },
    {
      category: 'Campus Housing',
      universities: {
        MIT: true,
        Stanford: true,
        Harvard: true,
      },
    },
    {
      category: 'International Students',
      universities: {
        MIT: '33%',
        Stanford: '22%',
        Harvard: '25%',
      },
    },
  ];

  const renderValue = (value: string | number | boolean) => {
    if (typeof value === 'boolean') {
      return value ? (
        <Check className="w-5 h-5 text-[#10B981] mx-auto" />
      ) : (
        <X className="w-5 h-5 text-[#EF4444] mx-auto" />
      );
    }
    return <span className="font-mono">{value}</span>;
  };

  const getBestValue = (category: string) => {
    const values = comparisonData.find(d => d.category === category)?.universities;
    if (!values) return null;

    // For ROI and Salary, highest is best
    if (category === 'ROI Score' || category === 'Avg Starting Salary') {
      const nums = Object.entries(values).map(([key, val]) => ({
        key,
        val: typeof val === 'string' ? parseInt(val.replace(/[^0-9]/g, '')) : 0,
      }));
      return nums.sort((a, b) => b.val - a.val)[0]?.key;
    }

    // For acceptance rate, lowest is best (more exclusive)
    if (category === 'Acceptance Rate') {
      const nums = Object.entries(values).map(([key, val]) => ({
        key,
        val: typeof val === 'string' ? parseInt(val.replace(/[^0-9]/g, '')) : 100,
      }));
      return nums.sort((a, b) => a.val - b.val)[0]?.key;
    }

    return null;
  };

  return (
    <section className="px-6 py-20">
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-3">
            <ArrowUpRight className="w-5 h-5 text-[#8B5CF6]" />
            <span className="text-sm text-[#8B5CF6] font-mono">Side by Side</span>
          </div>
          <h2>Сравнение университетов</h2>
          <p className="text-white/60 mt-2 max-w-[600px] mx-auto">
            Детальное сравнение топовых учебных заведений по ключевым параметрам
          </p>
        </div>

        {/* Comparison Table */}
        <div className="glass rounded-[24px] overflow-hidden">
          {/* Header */}
          <div className="grid grid-cols-4 gap-6 p-6 border-b border-white/10">
            <div className="text-white/60 text-sm">Параметр</div>
            {universities.map((uni) => (
              <div key={uni} className="text-center">
                <h3 className="text-lg mb-1">{uni}</h3>
                <span className="text-xs text-white/40">Top University</span>
              </div>
            ))}
          </div>

          {/* Rows */}
          <div className="divide-y divide-white/10">
            {comparisonData.map((row, index) => {
              const bestValue = getBestValue(row.category);
              
              return (
                <div
                  key={index}
                  className="grid grid-cols-4 gap-6 p-6 hover:bg-white/5 transition-colors"
                >
                  <div className="text-white/80">{row.category}</div>
                  {universities.map((uni) => (
                    <div
                      key={uni}
                      className={`text-center p-3 rounded-xl transition-all ${
                        bestValue === uni
                          ? 'bg-[#8B5CF6]/20 border border-[#8B5CF6]/30 glow-violet'
                          : 'bg-white/5'
                      }`}
                    >
                      {renderValue(row.universities[uni])}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>

          {/* Footer Actions */}
          <div className="grid grid-cols-4 gap-6 p-6 border-t border-white/10 bg-white/5">
            <div className="flex items-center text-sm text-white/60">
              <Check className="w-4 h-4 text-[#8B5CF6] mr-2" />
              Лучшее значение
            </div>
            {universities.map((uni) => (
              <div key={uni} className="text-center">
                <button className="w-full px-4 py-2 rounded-xl bg-white/5 hover:bg-[#8B5CF6]/20 border border-white/10 hover:border-[#8B5CF6]/30 transition-all text-sm">
                  Подробнее
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-6 mt-8 text-sm text-white/60">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-[#10B981]" />
            <span>Доступно</span>
          </div>
          <div className="flex items-center gap-2">
            <X className="w-4 h-4 text-[#EF4444]" />
            <span>Недоступно</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-[#8B5CF6]"></div>
            <span>Лучший показатель</span>
          </div>
        </div>
      </div>
    </section>
  );
}
