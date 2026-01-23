import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, DollarSign, TrendingUp, Users, Award, Calendar, Star } from 'lucide-react';
import { Navigation } from './Navigation';
import { Footer } from './Footer';

interface University {
  id: number;
  name: string;
  city: string;
  tuition_fee: number;
  graduate_salary: number;
  employment_rate: number;
  description: string;
}

export function UniversityDetail() {
  const { id } = useParams<{ id: string }>();
  const [university, setUniversity] = useState<University | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      fetch(`/api/universities/${id}`)
        .then(response => {
          if (!response.ok) throw new Error('University not found');
          return response.json();
        })
        .then(data => {
          setUniversity(data);
          setLoading(false);
        })
        .catch(error => {
          setError(error.message);
          setLoading(false);
        });
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <div className="px-6 py-20">
          <div className="max-w-[1400px] mx-auto">
            <div className="animate-pulse">
              <div className="h-8 bg-white/10 rounded w-1/4 mb-8"></div>
              <div className="glass rounded-[24px] p-8">
                <div className="h-64 bg-white/10 rounded-xl mb-8"></div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="h-32 bg-white/10 rounded-xl"></div>
                  <div className="h-32 bg-white/10 rounded-xl"></div>
                  <div className="h-32 bg-white/10 rounded-xl"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !university) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <div className="px-6 py-20">
          <div className="max-w-[900px] mx-auto text-center">
            <h1 className="text-4xl font-bold mb-4">Университет не найден</h1>
            <p className="text-white/60 mb-8">Запрашиваемый университет не существует или был удален.</p>
            <Link to="/" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#8B5CF6] hover:bg-[#8B5CF6]/80 transition-all">
              <ArrowLeft className="w-4 h-4" />
              Вернуться на главную
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const roi = Math.round((university.graduate_salary / university.tuition_fee) * 100);
  const breakEvenYears = Math.ceil(university.tuition_fee / university.graduate_salary);

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-6">
        <div className="max-w-[1400px] mx-auto">
          <Link to="/" className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" />
            Назад к списку
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Side - Info */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#06B6D4] flex items-center justify-center">
                  <span className="text-white font-bold">#{university.id}</span>
                </div>
                <div className="flex items-center gap-2 text-[#8B5CF6]">
                  <Award className="w-4 h-4" />
                  <span className="text-sm font-mono">ТОП УНИВЕРСИТЕТ</span>
                </div>
              </div>

              <h1 className="text-4xl lg:text-6xl font-bold mb-4">{university.name}</h1>

              <div className="flex items-center gap-2 text-white/60 mb-6">
                <MapPin className="w-4 h-4" />
                <span>{university.city}, Казахстан</span>
              </div>

              <p className="text-lg text-white/80 mb-8">{university.description}</p>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="glass p-4 rounded-xl">
                  <div className="flex items-center gap-2 text-[#06B6D4] mb-2">
                    <DollarSign className="w-4 h-4" />
                    <span className="text-sm">Зарплата</span>
                  </div>
                  <div className="text-2xl font-bold">{Math.round(university.graduate_salary / 1000)}K ₸</div>
                </div>
                <div className="glass p-4 rounded-xl">
                  <div className="flex items-center gap-2 text-[#10B981] mb-2">
                    <Users className="w-4 h-4" />
                    <span className="text-sm">Трудоустройство</span>
                  </div>
                  <div className="text-2xl font-bold">{university.employment_rate}%</div>
                </div>
              </div>
            </div>

            {/* Right Side - Hero Image */}
            <div className="relative">
              <div className="glass rounded-[24px] p-8 h-full">
                <div className="bg-gradient-to-br from-[#8B5CF6]/20 to-[#06B6D4]/20 h-64 rounded-xl flex items-center justify-center mb-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#8B5CF6] to-[#06B6D4] rounded-xl flex items-center justify-center mx-auto mb-4">
                      <Star className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Кампус {university.name}</h3>
                    <p className="text-white/60">Современная инфраструктура</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#8B5CF6] mb-1">{roi}%</div>
                    <div className="text-sm text-white/60">ROI</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#06B6D4] mb-1">{breakEvenYears}</div>
                    <div className="text-sm text-white/60">Лет окупаемости</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Stats */}
      <section className="px-6 py-20">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="text-3xl font-bold mb-12">Подробная информация</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="glass p-6 rounded-xl">
              <div className="flex items-center gap-2 text-[#8B5CF6] mb-4">
                <DollarSign className="w-5 h-5" />
                <span className="font-medium">Стоимость обучения</span>
              </div>
              <div className="text-3xl font-bold mb-2">{Math.round(university.tuition_fee / 1000000)}M ₸</div>
              <div className="text-sm text-white/60">в год</div>
            </div>

            <div className="glass p-6 rounded-xl">
              <div className="flex items-center gap-2 text-[#06B6D4] mb-4">
                <TrendingUp className="w-5 h-5" />
                <span className="font-medium">Средняя зарплата</span>
              </div>
              <div className="text-3xl font-bold mb-2">{Math.round(university.graduate_salary / 1000)}K ₸</div>
              <div className="text-sm text-white/60">в месяц</div>
            </div>

            <div className="glass p-6 rounded-xl">
              <div className="flex items-center gap-2 text-[#10B981] mb-4">
                <Users className="w-5 h-5" />
                <span className="font-medium">Трудоустройство</span>
              </div>
              <div className="text-3xl font-bold mb-2">{university.employment_rate}%</div>
              <div className="text-sm text-white/60">выпускников</div>
            </div>

            <div className="glass p-6 rounded-xl">
              <div className="flex items-center gap-2 text-[#F59E0B] mb-4">
                <Calendar className="w-5 h-5" />
                <span className="font-medium">Окупаемость</span>
              </div>
              <div className="text-3xl font-bold mb-2">{breakEvenYears} лет</div>
              <div className="text-sm text-white/60">до выхода в плюс</div>
            </div>
          </div>

          {/* Programs Section */}
          <div className="glass rounded-[24px] p-8">
            <h3 className="text-2xl font-bold mb-6">Направления подготовки</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                'Информационные технологии',
                'Экономика и бизнес',
                'Медицина',
                'Инженерия',
                'Право',
                'Педагогика',
                'Искусство',
                'Естественные науки'
              ].map((program, index) => (
                <div key={index} className="flex items-center gap-3 p-4 bg-white/5 rounded-xl">
                  <div className="w-8 h-8 bg-gradient-to-br from-[#8B5CF6] to-[#06B6D4] rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">{index + 1}</span>
                  </div>
                  <span className="font-medium">{program}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}