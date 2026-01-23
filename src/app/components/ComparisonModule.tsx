import { Check, X, ArrowUpRight } from 'lucide-react';
import { useState, useEffect } from 'react';

interface University {
  id: number;
  name: string;
  city: string;
  tuition_fee: number;
  graduate_salary: number;
  employment_rate: number;
  description: string;
}

export function ComparisonModule() {
  const [comparedUniversities, setComparedUniversities] = useState<University[]>([]);
  const [allUniversities, setAllUniversities] = useState<University[]>([]);

  useEffect(() => {
    // Fetch all universities
    fetch('http://localhost:5000/api/universities')
      .then(response => response.json())
      .then(data => setAllUniversities(data))
      .catch(error => console.error('Error fetching universities:', error));
  }, []);

  useEffect(() => {
    // Get compared universities from localStorage
    const comparedIds = JSON.parse(localStorage.getItem('comparedUniversities') || '[]');
    const compared = allUniversities.filter(uni => comparedIds.includes(uni.id));
    setComparedUniversities(compared);
  }, [allUniversities]);

  const removeFromComparison = (id: number) => {
    const comparedIds = JSON.parse(localStorage.getItem('comparedUniversities') || '[]');
    const newIds = comparedIds.filter((uniId: number) => uniId !== id);
    localStorage.setItem('comparedUniversities', JSON.stringify(newIds));
    setComparedUniversities(prev => prev.filter(uni => uni.id !== id));
  };

  if (comparedUniversities.length === 0) {
    return (
      <section id="comparison" className="px-6 py-20">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Сравнение университетов</h2>
            <p className="text-white/60">Добавьте университеты для сравнения, нажав на кнопку "Сравнить" в карточках.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="comparison" className="px-6 py-20">
      <div className="max-w-[1400px] mx-auto">
        <h2 className="text-3xl font-bold mb-8">Сравнение университетов</h2>

        <div className="overflow-x-auto">
          <table className="w-full glass rounded-xl overflow-hidden">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left p-4">Характеристика</th>
                {comparedUniversities.map(uni => (
                  <th key={uni.id} className="text-left p-4 min-w-[200px]">
                    <div className="flex items-center justify-between">
                      <span>{uni.name}</span>
                      <button
                        onClick={() => removeFromComparison(uni.id)}
                        className="p-1 rounded hover:bg-white/10"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-white/5">
                <td className="p-4 font-medium">Город</td>
                {comparedUniversities.map(uni => (
                  <td key={uni.id} className="p-4">{uni.city}</td>
                ))}
              </tr>
              <tr className="border-b border-white/5">
                <td className="p-4 font-medium">Стоимость обучения (год)</td>
                {comparedUniversities.map(uni => (
                  <td key={uni.id} className="p-4">{Math.round(uni.tuition_fee / 1000000)}M KZT</td>
                ))}
              </tr>
              <tr className="border-b border-white/5">
                <td className="p-4 font-medium">Средняя зарплата</td>
                {comparedUniversities.map(uni => (
                  <td key={uni.id} className="p-4">{Math.round(uni.graduate_salary / 1000)}K KZT</td>
                ))}
              </tr>
              <tr className="border-b border-white/5">
                <td className="p-4 font-medium">Уровень трудоустройства</td>
                {comparedUniversities.map(uni => (
                  <td key={uni.id} className="p-4">{uni.employment_rate}%</td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium">Описание</td>
                {comparedUniversities.map(uni => (
                  <td key={uni.id} className="p-4 text-sm text-white/60">{uni.description}</td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
