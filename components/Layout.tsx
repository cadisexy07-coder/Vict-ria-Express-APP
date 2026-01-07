
import React, { ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Home, Search, ShoppingBag, User, Bell, UserCircle, Smartphone, Download } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
  cartCount: number;
}

const Layout: React.FC<LayoutProps> = ({ children, cartCount }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Hide nav/header on login page
  const isLoginPage = location.pathname === '/login';

  const navItems = [
    { icon: Home, label: 'Início', path: '/' },
    { icon: Search, label: 'Catálogo', path: '/catalog' },
    { icon: ShoppingBag, label: 'Carrinho', path: '/cart', badge: cartCount },
    // Changed path to /login to ensure the "Perfil" option opens the login/reg tab as requested
    { icon: User, label: 'Perfil', path: '/login' },
  ];

  if (isLoginPage) return <>{children}</>;

  return (
    <div className="flex flex-col min-h-screen pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100 px-4 py-3 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl italic">V</span>
          </div>
          <h1 className="text-xl tracking-tight font-extrabold text-secondary">
            Victória <span className="text-primary uppercase text-sm tracking-widest">Express</span>
          </h1>
        </div>
        
        <div className="flex items-center gap-1">
          <button className="p-2 relative text-gray-400 hover:text-primary transition-colors">
            <Bell size={22} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border border-white"></span>
          </button>
          
          {/* Top Right Login/Register Button */}
          <button 
            onClick={() => navigate('/login')}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-gray-50 transition-all text-secondary group"
          >
            <div className="text-gray-400 group-hover:text-primary">
              <UserCircle size={24} />
            </div>
            <div className="hidden sm:flex flex-col items-start leading-none">
              <span className="text-[10px] font-bold uppercase text-gray-400">Minha Conta</span>
              <span className="text-xs font-black uppercase tracking-tighter">Entrar / Criar</span>
            </div>
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 w-full max-w-2xl mx-auto">
        <div className="px-4 py-4">
          {children}

          {/* Footer with Android Download Option */}
          <footer className="mt-12 mb-8 pt-8 border-t border-gray-100 text-center space-y-6">
            <div className="space-y-2">
              <h4 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em]">Experiência Completa</h4>
              <p className="text-[13px] text-gray-500 font-medium px-10">Desfrute de uma navegação mais rápida e notificações exclusivas com o nosso app oficial.</p>
            </div>

            <button 
              onClick={() => alert('O download do Victória Express APK começará em instantes...')}
              className="inline-flex items-center gap-4 bg-secondary text-white px-8 py-4 rounded-2xl shadow-xl hover:bg-black active:scale-95 transition-all group"
            >
              <div className="p-2 bg-white/10 rounded-lg group-hover:bg-primary transition-colors">
                <Smartphone size={24} className="text-white" />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-60 leading-none">Disponível para</p>
                <p className="text-lg font-black tracking-tight leading-tight">Android <span className="text-primary italic">APK</span></p>
              </div>
              <Download size={20} className="ml-2 animate-bounce" />
            </button>

            <div className="pt-4 opacity-20">
              <p className="text-[9px] font-black uppercase tracking-[0.5em]">Victória Express Angola © 2024</p>
            </div>
          </footer>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-2 flex justify-between items-center z-50 safe-area-bottom">
        {navItems.map((item) => (
          <button
            key={item.label}
            onClick={() => navigate(item.path)}
            className={`flex flex-col items-center gap-1 transition-colors ${
              (location.pathname === item.path || (item.path === '/login' && location.pathname === '/profile')) ? 'text-primary' : 'text-gray-400'
            }`}
          >
            <div className="relative">
              <item.icon size={24} strokeWidth={(location.pathname === item.path || (item.path === '/login' && location.pathname === '/profile')) ? 2.5 : 2} />
              {item.badge !== undefined && item.badge > 0 && (
                <span className="absolute -top-1 -right-2 bg-primary text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white">
                  {item.badge}
                </span>
              )}
            </div>
            <span className="text-[10px] font-bold uppercase tracking-tighter">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default Layout;
