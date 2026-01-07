
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Star, ShoppingCart, Heart, Share2, ShieldCheck, Truck } from 'lucide-react';
import { PRODUCTS } from '../data';

interface ProductDetailsProps {
  addToCart: (productId: string) => void;
}

const ProductDetails: React.FC<ProductDetailsProps> = ({ addToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isLiked, setIsLiked] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const product = PRODUCTS.find(p => p.id === id);

  if (!product) return <div className="p-8 text-center font-bold">Produto não encontrado</div>;

  const formatCurrency = (value: number) => {
    return value.toLocaleString('pt-AO').split(',')[0] + ' Kz';
  };

  return (
    <div className="pb-10 animate-in slide-in-from-right-4 duration-500">
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-6">
        <button onClick={() => navigate(-1)} className="p-2 bg-white rounded-full shadow-sm border border-gray-100 active:scale-90 transition-transform">
          <ChevronLeft size={24} />
        </button>
        <div className="flex gap-2">
          <button onClick={() => setIsLiked(!isLiked)} className="p-2 bg-white rounded-full shadow-sm border border-gray-100 active:scale-90 transition-transform">
            <Heart size={20} className={isLiked ? 'fill-red-500 text-red-500' : 'text-gray-400'} />
          </button>
          <button className="p-2 bg-white rounded-full shadow-sm border border-gray-100 active:scale-90 transition-transform">
            <Share2 size={20} className="text-gray-400" />
          </button>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="aspect-square rounded-3xl overflow-hidden bg-white mb-6 border border-gray-100 shadow-2xl shadow-gray-200/50">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
      </div>

      {/* Info */}
      <div className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black bg-primary/10 text-primary px-3 py-1 rounded-full uppercase tracking-widest">Original & Selado</span>
            <div className="flex items-center gap-1">
              <Star size={14} className="fill-primary text-primary" />
              <span className="text-xs font-bold text-gray-400">{product.rating} (Mais de 50 vendidos)</span>
            </div>
          </div>
          <h2 className="text-2xl font-black text-secondary leading-tight tracking-tight">{product.name}</h2>
          <p className="text-3xl font-black text-primary">{formatCurrency(product.price)}</p>
        </div>

        <div className="p-5 bg-white rounded-3xl border border-gray-100 space-y-3 shadow-sm">
          <h3 className="text-xs font-black text-secondary uppercase tracking-widest border-b border-gray-50 pb-2">Sobre este produto</h3>
          <p className="text-gray-500 text-sm leading-relaxed font-medium">
            {product.description}
          </p>
        </div>

        {/* Retail Badges */}
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-3 bg-white p-4 rounded-3xl border border-gray-100 shadow-sm">
            <div className="w-11 h-11 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
              <Truck size={22} />
            </div>
            <div>
              <p className="text-[10px] font-black text-secondary uppercase">Entrega em Luanda</p>
              <p className="text-[9px] text-gray-400 font-bold">Hoje ou amanhã</p>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-white p-4 rounded-3xl border border-gray-100 shadow-sm">
            <div className="w-11 h-11 bg-green-50 rounded-2xl flex items-center justify-center text-green-600">
              <ShieldCheck size={22} />
            </div>
            <div>
              <p className="text-[10px] font-black text-secondary uppercase">Pagamento Seguro</p>
              <p className="text-[9px] text-gray-400 font-bold">Garantia Victória</p>
            </div>
          </div>
        </div>

        {/* Quantity Selection */}
        <div className="flex items-center justify-between p-4 bg-gray-100 rounded-[2rem]">
          <span className="text-xs font-black text-secondary uppercase ml-3 tracking-widest">Quantidade</span>
          <div className="flex items-center bg-white rounded-2xl px-2 border border-gray-200 shadow-sm">
            <button 
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-12 h-12 flex items-center justify-center font-black text-secondary text-lg"
            >-</button>
            <span className="w-10 text-center font-black text-base">{quantity}</span>
            <button 
              onClick={() => setQuantity(quantity + 1)}
              className="w-12 h-12 flex items-center justify-center font-black text-primary text-lg"
            >+</button>
          </div>
        </div>

        {/* Primary Action */}
        <button 
          onClick={() => addToCart(product.id)}
          className="w-full bg-primary text-white py-5 rounded-[2rem] font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl shadow-primary/30 active:scale-95 transition-all sticky bottom-4 z-10"
        >
          <ShoppingCart size={22} />
          Adicionar ao carrinho
        </button>
        
        <p className="text-[10px] text-center text-gray-400 font-bold uppercase tracking-tighter">
          Vendido e entregue por Victória Express Angola
        </p>
      </div>
    </div>
  );
};

export default ProductDetails;
