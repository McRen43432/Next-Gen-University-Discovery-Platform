import { Link } from 'react-router-dom';
import { BookOpen, TrendingUp, Users, Award, Calendar, ArrowRight, ExternalLink } from 'lucide-react';
import { Navigation } from './Navigation';
import { Footer } from './Footer';

export function Resources() {
  const articles = [
    {
      id: 1,
      title: 'ТОП-10 самых востребованных профессий 2026 года',
      excerpt: 'Анализ рынка труда Казахстана и прогнозы на ближайшие годы',
      category: 'Аналитика',
      readTime: '5 мин',
      date: '22 янв 2026',
      featured: true
    },
    {
      id: 2,
      title: 'Как правильно выбрать университет: полное руководство',
      excerpt: 'Шаг за шагом: от выбора специальности до поступления',
      category: 'Руководство',
      readTime: '8 мин',
      date: '20 янв 2026',
      featured: false
    },
    {
      id: 3,
      title: 'ROI образования: окупается ли высшее образование?',
      excerpt: 'Расчет экономической эффективности инвестиций в образование',
      category: 'Финансы',
      readTime: '6 мин',
      date: '18 янв 2026',
      featured: false
    },
    {
      id: 4,
      title: 'Карьерные возможности выпускников технических вузов',
      excerpt: 'Где работают и сколько зарабатывают IT-специалисты',
      category: 'Карьера',
      readTime: '7 мин',
      date: '15 янв 2026',
      featured: false
    },
    {
      id: 5,
      title: 'Международные стипендии и гранты для казахстанских студентов',
      excerpt: 'Полный гид по возможностям финансирования образования',
      category: 'Стипендии',
      readTime: '10 мин',
      date: '12 янв 2026',
      featured: false
    },
    {
      id: 6,
      title: 'Будущее образования: онлайн-курсы vs традиционные университеты',
      excerpt: 'Сравнение эффективности разных форм обучения',
      category: 'Тренды',
      readTime: '9 мин',
      date: '10 янв 2026',
      featured: false
    }
  ];

  const resources = [
    {
      title: 'Калькулятор ROI',
      description: 'Рассчитайте окупаемость инвестиций в образование',
      icon: TrendingUp,
      link: '/#roi',
      color: '#8B5CF6'
    },
    {
      title: 'Сравнение вузов',
      description: 'Сравните университеты по ключевым показателям',
      icon: Award,
      link: '/#comparison',
      color: '#06B6D4'
    },
    {
      title: 'Каталог профессий',
      description: 'Изучите востребованные специальности',
      icon: Users,
      link: '/professions',
      color: '#10B981'
    },
    {
      title: 'Список университетов',
      description: 'Полная база вузов Казахстана',
      icon: BookOpen,
      link: '/',
      color: '#F59E0B'
    }
  ];

  const stats = [
    { label: 'Университетов в базе', value: '25+', icon: BookOpen },
    { label: 'Профессий проанализировано', value: '50+', icon: Users },
    { label: 'Студентов ежегодно', value: '150K+', icon: Award },
    { label: 'Средний ROI образования', value: '150%', icon: TrendingUp }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-6">
        <div className="max-w-[900px] mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <BookOpen className="w-5 h-5 text-[#8B5CF6]" />
            <span className="text-sm text-[#8B5CF6] font-mono">ОБРАЗОВАНИЕ И КАРЬЕРА</span>
          </div>
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">
            Ресурсы и аналитика
          </h1>
          <p className="text-lg text-white/60">
            Полезные материалы, исследования и инструменты для выбора образования
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-6 pb-20">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {stats.map((stat, index) => (
              <div key={index} className="glass p-6 rounded-xl text-center">
                <stat.icon className="w-8 h-8 text-[#8B5CF6] mx-auto mb-4" />
                <div className="text-3xl font-bold mb-2">{stat.value}</div>
                <div className="text-sm text-white/60">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Quick Resources */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-8">Быстрый доступ</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {resources.map((resource, index) => (
                <Link
                  key={index}
                  to={resource.link}
                  className="glass hover-lift p-6 rounded-xl block"
                >
                  <resource.icon className="w-8 h-8 mb-4" style={{ color: resource.color }} />
                  <h3 className="text-xl font-bold mb-2">{resource.title}</h3>
                  <p className="text-white/60 mb-4">{resource.description}</p>
                  <div className="flex items-center gap-2 text-sm" style={{ color: resource.color }}>
                    <span>Перейти</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Featured Article */}
          {articles.filter(article => article.featured).map(article => (
            <div key={article.id} className="glass rounded-[24px] p-8 mb-12">
              <div className="flex items-center gap-2 mb-4">
                <span className="px-3 py-1 bg-[#8B5CF6]/20 text-[#8B5CF6] rounded-full text-sm font-mono">
                  {article.category}
                </span>
                <span className="text-white/40">•</span>
                <span className="text-white/40 text-sm">{article.readTime}</span>
                <span className="text-white/40">•</span>
                <span className="text-white/40 text-sm">{article.date}</span>
              </div>
              <h2 className="text-3xl font-bold mb-4">{article.title}</h2>
              <p className="text-lg text-white/80 mb-6">{article.excerpt}</p>
              <button className="inline-flex items-center gap-2 px-6 py-3 bg-[#8B5CF6] hover:bg-[#8B5CF6]/80 rounded-xl transition-all">
                <span>Читать статью</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}

          {/* Articles Grid */}
          <div>
            <h2 className="text-3xl font-bold mb-8">Все статьи</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {articles.filter(article => !article.featured).map(article => (
                <article key={article.id} className="glass hover-lift p-6 rounded-xl">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2 py-1 bg-white/10 text-white/60 rounded-full text-xs font-mono">
                      {article.category}
                    </span>
                    <span className="text-white/40 text-xs">{article.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{article.title}</h3>
                  <p className="text-white/70 mb-4">{article.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-white/40 text-sm">{article.date}</span>
                    <button className="flex items-center gap-2 text-[#8B5CF6] hover:text-[#8B5CF6]/80 transition-colors">
                      <span className="text-sm">Читать</span>
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="px-6 py-20">
        <div className="max-w-[900px] mx-auto text-center">
          <div className="glass rounded-[24px] p-12">
            <h2 className="text-3xl font-bold mb-4">Подпишитесь на обновления</h2>
            <p className="text-white/60 mb-8">
              Получайте свежие аналитики рынка образования и карьерные советы
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#8B5CF6] transition-colors"
              />
              <button className="px-6 py-3 bg-[#8B5CF6] hover:bg-[#8B5CF6]/80 rounded-xl transition-all">
                Подписаться
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}