import { Search, Menu, User } from 'lucide-react';
import { useState } from 'react';

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-[1400px] mx-auto">
        <div className="glass rounded-[24px] px-8 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#06B6D4] flex items-center justify-center">
              <div className="w-6 h-6 border-2 border-white rounded-lg rotate-45"></div>
            </div>
            <span className="text-xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
              EduVector
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-white/90 hover:text-white transition-colors">
              Вузы
            </a>
            <a href="#" className="text-white/90 hover:text-white transition-colors">
              Профессии
            </a>
            <a href="#" className="text-white/90 hover:text-white transition-colors">
              Сравнение
            </a>
            <a href="#" className="text-white/90 hover:text-white transition-colors">
              ROI Tracker
            </a>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            <button className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 hover:bg-white/5 transition-all">
              <Search className="w-4 h-4" />
            </button>
            
            <button className="hidden md:flex items-center gap-2 px-5 py-2 rounded-xl border border-[#8B5CF6]/50 bg-[#8B5CF6]/10 text-[#8B5CF6] hover:bg-[#8B5CF6]/20 transition-all">
              <User className="w-4 h-4" />
              <span>Войти</span>
            </button>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 glass rounded-[24px] p-6">
            <div className="flex flex-col gap-4">
              <a href="#" className="text-white/90 hover:text-white transition-colors py-2">
                Вузы
              </a>
              <a href="#" className="text-white/90 hover:text-white transition-colors py-2">
                Профессии
              </a>
              <a href="#" className="text-white/90 hover:text-white transition-colors py-2">
                Сравнение
              </a>
              <a href="#" className="text-white/90 hover:text-white transition-colors py-2">
                ROI Tracker
              </a>
              <button className="mt-4 w-full px-5 py-3 rounded-xl border border-[#8B5CF6]/50 bg-[#8B5CF6]/10 text-[#8B5CF6] hover:bg-[#8B5CF6]/20 transition-all">
                Войти
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
