import { Search, Menu, User } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/app/components/ui/dialog';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // Placeholder login logic
    alert(`Вход выполнен для: ${email}`);
    setIsLoginOpen(false);
    setEmail('');
    setPassword('');
  };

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
            <Link to="/" className="text-white/90 hover:text-white transition-colors">
              Главная
            </Link>
            <Link to="/professions" className="text-white/90 hover:text-white transition-colors">
              Профессии
            </Link>
            <Link to="/resources" className="text-white/90 hover:text-white transition-colors">
              Ресурсы
            </Link>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            <button onClick={() => scrollToSection('hero')} className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 hover:bg-white/5 transition-all">
              <Search className="w-4 h-4" />
            </button>
            
            <Dialog open={isLoginOpen} onOpenChange={setIsLoginOpen}>
              <DialogTrigger asChild>
                <button className="hidden md:flex items-center gap-2 px-5 py-2 rounded-xl border border-[#8B5CF6]/50 bg-[#8B5CF6]/10 text-[#8B5CF6] hover:bg-[#8B5CF6]/20 transition-all">
                  <User className="w-4 h-4" />
                  <span>Войти</span>
                </button>
              </DialogTrigger>
              <DialogContent className="glass border-white/10 backdrop-blur-xl">
                <DialogHeader>
                  <DialogTitle>Вход в EduVector</DialogTitle>
                  <DialogDescription>
                    Войдите в свой аккаунт для доступа к персональным рекомендациям
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="glass border-white/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Пароль</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="glass border-white/20"
                    />
                  </div>
                  <Button onClick={handleLogin} className="w-full bg-[#8B5CF6] hover:bg-[#8B5CF6]/80">
                    Войти
                  </Button>
                  <p className="text-center text-sm text-white/60">
                    Нет аккаунта? <button className="text-[#8B5CF6] hover:underline">Зарегистрироваться</button>
                  </p>
                </div>
              </DialogContent>
            </Dialog>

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
              <Link to="/" className="text-white/90 hover:text-white transition-colors py-2 text-left" onClick={() => setIsMenuOpen(false)}>
                Главная
              </Link>
              <Link to="/professions" className="text-white/90 hover:text-white transition-colors py-2 text-left" onClick={() => setIsMenuOpen(false)}>
                Профессии
              </Link>
              <Link to="/resources" className="text-white/90 hover:text-white transition-colors py-2 text-left" onClick={() => setIsMenuOpen(false)}>
                Ресурсы
              </Link>
              <button onClick={() => { setIsLoginOpen(true); setIsMenuOpen(false); }} className="mt-4 w-full px-5 py-3 rounded-xl border border-[#8B5CF6]/50 bg-[#8B5CF6]/10 text-[#8B5CF6] hover:bg-[#8B5CF6]/20 transition-all">
                Войти
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
