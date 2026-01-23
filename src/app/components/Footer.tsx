import { Github, Twitter, Linkedin, Mail, Heart } from 'lucide-react';

export function Footer() {
  const currentYear = 2026;

  const handleLinkClick = (link: string) => {
    alert(`Переход к: ${link}\n\nЭта функция будет реализована в полной версии сайта.`);
  };

  const handleSocialClick = (platform: string) => {
    alert(`Открытие ${platform}\n\nСсылка будет добавлена в полной версии.`);
  };

  const footerLinks = {
    Продукт: ['Вузы', 'Профессии', 'ROI Tracker', 'Сравнение', 'API'],
    Ресурсы: ['Документация', 'Блог', 'Исследования', 'Вебинары', 'FAQ'],
    Компания: ['О нас', 'Карьера', 'Пресс-кит', 'Контакты', 'Партнёры'],
    Юридическое: ['Условия', 'Конфиденциальность', 'Cookies', 'Лицензии'],
  };

  const socialLinks = [
    { icon: Twitter, label: 'Twitter', href: '#' },
    { icon: Linkedin, label: 'LinkedIn', href: '#' },
    { icon: Github, label: 'GitHub', href: '#' },
    { icon: Mail, label: 'Email', href: '#' },
  ];

  return (
    <footer id="footer" className="relative px-6 py-20 mt-20">
      <div className="max-w-[1400px] mx-auto">
        {/* Top Section */}
        <div className="glass rounded-[24px] p-12 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#06B6D4] flex items-center justify-center">
                  <div className="w-6 h-6 border-2 border-white rounded-lg rotate-45"></div>
                </div>
                <span className="text-xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
                  EduVector
                </span>
              </div>
              <p className="text-white/60 text-sm mb-6">
                Платформа нового поколения для выбора университета на основе 
                данных о карьере и реальной окупаемости инвестиций.
              </p>
              
              {/* Social Links */}
              <div className="flex items-center gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <button
                      key={social.label}
                      onClick={() => handleSocialClick(social.label)}
                      aria-label={social.label}
                      className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-all hover:border-[#8B5CF6]/30"
                    >
                      <Icon className="w-4 h-4" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Links Sections */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="text-sm font-medium mb-4 text-white/90">{category}</h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <button
                        onClick={() => handleLinkClick(link)}
                        className="text-sm text-white/60 hover:text-white transition-colors text-left"
                      >
                        {link}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/60">
          <div className="flex items-center gap-2">
            <span>© {currentYear} EduVector.</span>
            <span className="hidden md:inline">Все права защищены.</span>
          </div>

          <div className="flex items-center gap-2">
            <span>Создано с</span>
            <Heart className="w-4 h-4 text-[#EF4444] fill-[#EF4444]" />
            <span>для будущего образования</span>
          </div>

          <div className="flex items-center gap-1">
            <span className="font-mono text-[#8B5CF6]">v2.0.26</span>
            <span>•</span>
            <span>Next-Gen Platform</span>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#8B5CF6]/50 to-transparent"></div>
    </footer>
  );
}
 