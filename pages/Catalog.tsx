
import React, { useState, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Search, Star, ShoppingCart, SlidersHorizontal } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../data';

const Catalog: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'all');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, activeCategory]);

  const formatCurrency = (value: number) => {
    return value.toLocaleString('pt-AO').split(',')[0] + ' Kz';
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      {/* Search Bar */}
      <div className="flex gap-3 sticky top-[68px] z-40 bg-gray-50/95 backdrop-blur-sm py-2">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="O que procura hoje?"
            className="w-full bg-white border border-gray-200 rounded-2xl py-3.5 pl-11 pr-4 text-sm font-medium focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="bg-secondary text-white p-3.5 rounded-2xl shadow-lg active:scale-95 transition-all">
          <SlidersHorizontal size={20} />
        </button>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`whitespace-nowrap px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition-all border ${
              activeCategory === cat.id 
                ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20' 
                : 'bg-white border-gray-100 text-gray-400 hover:border-primary/50'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-4">
        {filteredProducts.map(product => (
          <div 
            key={product.id}
            onClick={() => navigate(`/product/${product.id}`)}
            className="bg-white rounded-3xl p-3 border border-gray-100 shadow-sm active:shadow-md transition-all flex flex-col h-full group"
          >
            <div className="relative aspect-square rounded-2xl overflow-hidden mb-3 bg-gray-50">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              {product.isNew && (
                <span className="absolute top-2 left-2 bg-primary text-white text-[9px] font-black px-2 py-1 rounded-lg">NEW</span>
              )}
            </div>
            <div className="space-y-1 flex-1 flex flex-col">
              <div className="flex items-center gap-1">
                <Star size={10} className="fill-primary text-primary" />
                <span className="text-[10px] font-bold text-gray-400">{product.rating}</span>
              </div>
              <h4 className="font-bold text-xs leading-tight flex-1 text-secondary line-clamp-2">{product.name}</h4>
              <div className="pt-3 flex items-center justify-between">
                <span className="text-primary font-black text-[13px]">{formatCurrency(product.price)}</span>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                  className="bg-gray-50 text-secondary p-2 rounded-xl border border-gray-100 active:bg-primary active:text-white transition-colors"
                >
                  <ShoppingCart size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-20 opacity-50">
          <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search size={32} />
          </div>
          <p className="font-bold text-secondary uppercase text-sm tracking-widest">Nenhum resultado</p>
          <p className="text-xs text-gray-400 mt-1">Tente outra palavra-passe ou categoria.</p>
        </div>
      )}
    </div>
  );
};

export default Catalog;
