
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Star, ShoppingCart, Zap, TrendingUp, ShieldCheck, LayoutGrid, Smartphone, Shirt, Home as HomeIcon, Sparkles } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../data';

const iconMap: Record<string, React.ElementType> = {
  LayoutGrid,
  Smartphone,
  Shirt,
  Home: HomeIcon,
  Sparkles
};

const Home: React.FC = () => {
  const navigate = useNavigate();
  const featured = PRODUCTS.slice(0, 4);

  const formatCurrency = (value: number) => {
    return value.toLocaleString('pt-AO').split(',')[0] + ' Kz';
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-6">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-primary h-52 flex items-center p-6 shadow-xl shadow-primary/20">
        <div className="z-10 relative space-y-3">
          <div className="flex items-center gap-2 bg-white/25 backdrop-blur-md w-fit px-3 py-1 rounded-full">
            <Zap size={14} className="text-white fill-white" />
            <span className="text-white font-black text-[10px] tracking-widest uppercase">Promoções da Semana</span>
          </div>
          <h2 className="text-white text-3xl font-black leading-tight">O maior shopping<br/>no seu bolso</h2>
          <button 
            onClick={() => navigate('/catalog')}
            className="bg-white text-primary mt-2 px-6 py-3 rounded-full text-sm font-black flex items-center gap-2 shadow-lg active:scale-95 transition-all"
          >
            Explorar agora <ArrowRight size={18} />
          </button>
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-[60%] overflow-hidden pointer-events-none">
           <img 
            src="https://images.unsplash.com/photo-1607082349566-187342175e2f?q=80&w=800&auto=format&fit=crop" 
            alt="Promoção Angola" 
            className="h-full w-full object-cover opacity-80 mix-blend-overlay" 
           />
           <div className="absolute inset-0 bg-gradient-to-l from-transparent via-primary/50 to-primary"></div>
        </div>
      </div>

      {/* Categories Grid - Professional Retail Style */}
      <section className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-base font-black text-secondary uppercase tracking-tight">Categorias</h3>
          <button onClick={() => navigate('/catalog')} className="text-primary text-xs font-bold hover:underline">Ver todas</button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
          {CATEGORIES.map((cat) => {
            const Icon = iconMap[cat.icon] || LayoutGrid;
            return (
              <button
                key={cat.id}
                onClick={() => navigate(`/catalog?category=${cat.id}`)}
                className="flex flex-col items-center gap-2 min-w-[75px]"
              >
                <div className="w-16 h-16 bg-white border border-gray-100 rounded-2xl flex items-center justify-center shadow-sm active:bg-primary active:border-primary group transition-all duration-200">
                  <Icon size={26} className="text-primary group-active:text-white transition-colors" strokeWidth={2.5} />
                </div>
                <span className="text-[11px] font-bold text-gray-500 text-center leading-tight">{cat.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Grid - Amazon/E-commerce Style */}
      <section className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <TrendingUp size={20} className="text-primary" />
            <h3 className="text-base font-black text-secondary uppercase tracking-tight">Mais Procurados em Angola</h3>
          </div>
          <button onClick={() => navigate('/catalog')} className="text-primary text-xs font-bold hover:underline">Explorar</button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {featured.map((product) => (
            <div 
              key={product.id}
              onClick={() => navigate(`/product/${product.id}`)}
              className="bg-white rounded-2xl p-2.5 border border-gray-100 shadow-sm hover:shadow-md transition-all group flex flex-col h-full active:scale-[0.98]"
            >
              <div className="relative aspect-square rounded-xl overflow-hidden mb-3 bg-gray-50">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                {product.isNew && (
                  <span className="absolute top-2 left-2 bg-primary text-white text-[9px] font-black px-2 py-0.5 rounded-md shadow-lg">NOVO</span>
                )}
              </div>
              <div className="space-y-1.5 flex-1 flex flex-col px-1 pb-1">
                <div className="flex items-center gap-1">
                  <Star size={12} className="fill-primary text-primary" />
                  <span className="text-[10px] font-bold text-gray-400">{product.rating}</span>
                </div>
                <h4 className="font-bold text-xs line-clamp-2 leading-snug flex-1 text-secondary">{product.name}</h4>
                <div className="pt-2 flex flex-col gap-2">
                  <span className="text-primary font-black text-[15px]">{formatCurrency(product.price)}</span>
                  <button className="w-full bg-secondary text-white py-2 rounded-lg active:bg-primary transition-colors flex items-center justify-center gap-2">
                    <ShoppingCart size={14} />
                    <span className="text-[10px] font-bold uppercase">Adicionar</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trust & Rewards Banner */}
      <div className="bg-secondary rounded-3xl p-6 relative overflow-hidden shadow-2xl">
          <div className="relative z-10 flex items-center justify-between">
            <div className="space-y-1.5 max-w-[65%]">
              <h4 className="text-white font-black text-xl italic tracking-tight">Victória Rewards</h4>
              <p className="text-[11px] text-gray-400 leading-snug font-medium">Ganhe 5% de reembolso em Kwanza em todas as suas compras pelo aplicativo.</p>
              <button className="mt-3 bg-primary text-white text-[10px] font-black px-5 py-2 rounded-full uppercase tracking-widest shadow-lg active:scale-95 transition-all">Ativar Benefícios</button>
            </div>
            <div className="w-20 h-20 bg-primary/15 rounded-full flex items-center justify-center border border-primary/20">
              <ShieldCheck size={44} className="text-primary" />
            </div>
          </div>
          <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
      </div>
    </div>
  );
};

export default Home;
