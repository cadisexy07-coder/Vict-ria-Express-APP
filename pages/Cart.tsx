
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, ArrowLeft, CreditCard, ShoppingBag, Truck, ShieldCheck } from 'lucide-react';
import { CartItem } from '../types';

interface CartProps {
  items: CartItem[];
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
}

const Cart: React.FC<CartProps> = ({ items, removeFromCart, updateQuantity }) => {
  const navigate = useNavigate();
  
  const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const delivery = subtotal > 50000 ? 0 : 2500;
  const total = subtotal + delivery;

  const formatCurrency = (value: number) => {
    return value.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' }).replace('AOA', 'Kz');
  };

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center space-y-6 animate-in fade-in zoom-in duration-500">
        <div className="w-28 h-28 bg-gray-100 rounded-full flex items-center justify-center text-gray-300">
          <ShoppingBag size={56} />
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-black text-secondary">Carrinho Vazio</h2>
          <p className="text-sm text-gray-500 px-10 leading-relaxed">Não perca as melhores ofertas. Encontre agora o que você precisa!</p>
        </div>
        <button 
          onClick={() => navigate('/catalog')}
          className="bg-primary text-white px-10 py-4 rounded-3xl font-black uppercase tracking-widest shadow-xl shadow-primary/20"
        >
          Explorar Loja
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-10 animate-in slide-in-from-left-4 duration-500">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 bg-white rounded-full shadow-sm border border-gray-100">
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-2xl font-black text-secondary tracking-tight italic">Meu Carrinho</h2>
      </div>

      <div className="space-y-4">
        {items.map(item => (
          <div key={item.id} className="bg-white rounded-3xl p-3 border border-gray-100 flex gap-4 shadow-sm relative overflow-hidden group">
            <div className="w-24 h-24 rounded-2xl overflow-hidden bg-gray-50 flex-shrink-0">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 flex flex-col justify-between py-1">
              <div className="flex justify-between items-start">
                <h3 className="font-bold text-sm leading-tight pr-6 text-secondary line-clamp-2">{item.name}</h3>
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="absolute top-3 right-3 text-gray-300 hover:text-red-500 transition-colors bg-gray-50 p-1.5 rounded-full"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              <div className="flex justify-between items-end">
                <span className="text-primary font-black text-sm">{formatCurrency(item.price)}</span>
                <div className="flex items-center bg-gray-50 rounded-xl px-1 border border-gray-100">
                  <button 
                    onClick={() => updateQuantity(item.id, -1)}
                    className="w-8 h-8 flex items-center justify-center text-xs font-black text-secondary"
                  >-</button>
                  <span className="w-6 text-center text-xs font-black text-secondary">{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, 1)}
                    className="w-8 h-8 flex items-center justify-center text-xs font-black text-primary"
                  >+</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="bg-secondary rounded-3xl p-6 text-white space-y-4 shadow-xl">
        <div className="space-y-3 text-sm border-b border-white/10 pb-4">
          <div className="flex justify-between text-gray-400">
            <span className="font-bold uppercase text-[10px]">Subtotal</span>
            <span className="font-bold">{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between text-gray-400">
            <span className="font-bold uppercase text-[10px]">Portes</span>
            <span className={delivery === 0 ? 'text-primary font-black' : 'font-bold'}>
              {delivery === 0 ? 'GRÁTIS' : formatCurrency(delivery)}
            </span>
          </div>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-black uppercase text-xs tracking-widest italic">Total</span>
          <span className="font-black text-2xl text-primary">{formatCurrency(total)}</span>
        </div>
      </div>

      {/* Checkout Actions */}
      <div className="space-y-4">
        <button 
          onClick={() => alert('Processando pagamento via Multicaixa Express...')}
          className="w-full bg-primary text-white py-5 rounded-3xl font-black uppercase tracking-widest shadow-xl shadow-primary/20 active:scale-95 transition-all flex items-center justify-center gap-3"
        >
          <CreditCard size={20} />
          Finalizar Compra
        </button>
        <div className="flex items-center justify-center gap-4 py-4 opacity-50">
           <div className="flex flex-col items-center gap-1">
              <Truck size={16} />
              <span className="text-[9px] font-black uppercase">Entrega Segura</span>
           </div>
           <div className="w-px h-8 bg-gray-300"></div>
           <div className="flex flex-col items-center gap-1">
              <ShieldCheck size={16} />
              <span className="text-[9px] font-black uppercase">Pagamento Local</span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;