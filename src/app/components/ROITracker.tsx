import { useState, useEffect } from 'react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { TrendingUp, DollarSign, Calculator, Zap } from 'lucide-react';
import * as Slider from '@radix-ui/react-slider';
import { motion } from 'framer-motion';

export function ROITracker() {
  const [tuitionCost, setTuitionCost] = useState(150000);
  const [avgSalary, setAvgSalary] = useState(120000);
  const roi = tuitionCost / avgSalary;

  // Calculate ROI data based on tuition and salary
  const calculateROIData = () => {
    const data = [];
    let cumulative = -tuitionCost;
    
    for (let year = 0; year <= 10; year++) {
      if (year === 0) {
        data.push({
          year,
          roi: cumulative,
          salary: 0,
          cumulative: cumulative,
        });
      } else {
        const yearSalary = avgSalary * (1 + (year - 1) * 0.07); // 7% annual growth
        cumulative += yearSalary;
        data.push({
          year,
          roi: cumulative,
          salary: Math.round(yearSalary),
          cumulative: Math.round(cumulative),
        });
      }
    }
    
    return data;
  };

  const roiData = calculateROIData();
  const breakEvenYear = roiData.find(d => d.roi > 0)?.year || 10;
  const tenYearROI = roiData[10].roi;
  const roiPercentage = Math.round((tenYearROI / tuitionCost) * 100);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass rounded-xl p-4 border border-white/20">
          <p className="text-white/60 text-xs mb-2">Год {payload[0].payload.year}</p>
          <p className="text-white font-mono font-bold">
            ${(payload[0].value / 1000).toFixed(0)}K
          </p>
          {payload[0].payload.year > 0 && (
            <p className="text-[#06B6D4] text-xs mt-1">
              Зарплата: ${(payload[0].payload.salary / 1000).toFixed(0)}K
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <section id="roi" className="px-6 py-20 relative">
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Calculator className="w-5 h-5 text-[#06B6D4]" />
            <span className="text-sm text-[#06B6D4] font-mono">Interactive Tool</span>
          </div>
          <h2>ROI Calculator</h2>
          <p className="text-white/60 mt-2 max-w-[600px] mx-auto">
            Посмотрите как быстро окупятся ваши инвестиции в образование
          </p>
        </div>

        {/* Main ROI Card */}
        <div className="glass rounded-[24px] p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Side - Controls */}
            <div className="space-y-8">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <label className="text-sm text-white/60">Стоимость обучения</label>
                  <span className="font-mono font-bold text-xl text-[#8B5CF6]">
                    ${(tuitionCost / 1000).toFixed(0)}K
                  </span>
                </div>
                <Slider.Root
                  className="relative flex items-center select-none touch-none w-full h-5"
                  value={[tuitionCost]}
                  onValueChange={(value) => setTuitionCost(value[0])}
                  min={50000}
                  max={300000}
                  step={10000}
                >
                  <Slider.Track className="bg-white/10 relative grow rounded-full h-2">
                    <Slider.Range className="absolute bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] rounded-full h-full" />
                  </Slider.Track>
                  <Slider.Thumb
                    className="block w-5 h-5 bg-white shadow-lg rounded-full hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]"
                    aria-label="Tuition Cost"
                  />
                </Slider.Root>
                <div className="flex justify-between text-xs text-white/40 mt-2">
                  <span>$50K</span>
                  <span>$300K</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-4">
                  <label className="text-sm text-white/60">Средняя стартовая зарплата</label>
                  <span className="font-mono font-bold text-xl text-[#06B6D4]">
                    ${(avgSalary / 1000).toFixed(0)}K
                  </span>
                </div>
                <Slider.Root
                  className="relative flex items-center select-none touch-none w-full h-5"
                  value={[avgSalary]}
                  onValueChange={(value) => setAvgSalary(value[0])}
                  min={60000}
                  max={200000}
                  step={5000}
                >
                  <Slider.Track className="bg-white/10 relative grow rounded-full h-2">
                    <Slider.Range className="absolute bg-gradient-to-r from-[#06B6D4] to-[#10B981] rounded-full h-full" />
                  </Slider.Track>
                  <Slider.Thumb
                    className="block w-5 h-5 bg-white shadow-lg rounded-full hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-[#06B6D4]"
                    aria-label="Average Salary"
                  />
                </Slider.Root>
                <div className="flex justify-between text-xs text-white/40 mt-2">
                  <span>$60K</span>
                  <span>$200K</span>
                </div>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-2 gap-4 pt-6">
                <div className="p-6 rounded-xl bg-white/5 border border-white/10">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className="w-4 h-4 text-[#F59E0B]" />
                    <span className="text-xs text-white/60">Break Even</span>
                  </div>
                  <div className="font-mono font-bold text-2xl text-[#F59E0B]">
                    {breakEvenYear} лет
                  </div>
                </div>

                <div className="p-6 rounded-xl bg-white/5 border border-white/10">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="w-4 h-4 text-[#10B981]" />
                    <span className="text-xs text-white/60">10-Year ROI</span>
                  </div>
                  <motion.div 
                    className="font-mono font-bold text-2xl text-[#10B981]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    {Math.round(roi * 100)}%
                  </motion.div>
                </div>

                <div className="col-span-2 p-6 rounded-xl bg-gradient-to-br from-[#8B5CF6]/20 to-[#06B6D4]/20 border border-[#8B5CF6]/30">
                  <div className="flex items-center gap-2 mb-2">
                    <DollarSign className="w-4 h-4 text-[#8B5CF6]" />
                    <span className="text-xs text-white/60">Total Earnings (10 лет)</span>
                  </div>
                  <div className="font-mono font-bold text-3xl">
                    ${(tenYearROI / 1000).toFixed(0)}K
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Chart */}
            <div>
              <div className="mb-6">
                <h3 className="text-xl mb-2">Прогноз окупаемости</h3>
                <p className="text-sm text-white/60">
                  С учётом роста зарплаты 7% в год
                </p>
              </div>

              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={roiData}>
                    <defs>
                      <linearGradient id="colorROI" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#06B6D4" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid 
                      strokeDasharray="3 3" 
                      stroke="rgba(255,255,255,0.05)" 
                      vertical={false}
                    />
                    <XAxis 
                      dataKey="year" 
                      stroke="rgba(255,255,255,0.3)"
                      tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }}
                      axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
                    />
                    <YAxis 
                      stroke="rgba(255,255,255,0.3)"
                      tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }}
                      axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
                      tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Area 
                      type="monotone" 
                      dataKey="roi" 
                      stroke="#06B6D4" 
                      strokeWidth={3}
                      fill="url(#colorROI)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
