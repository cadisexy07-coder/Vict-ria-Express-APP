
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Upload, Package, DollarSign, List, FileText, CheckCircle2 } from 'lucide-react';

const RegisterProduct: React.FC = () => {
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => navigate('/profile'), 2000);
  };

  if (success) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-4 animate-in zoom-in duration-500">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600">
          <CheckCircle2 size={48} />
        </div>
        <h2 className="text-2xl font-black text-secondary">Produto Registado!</h2>
        <p className="text-sm text-gray-500 text-center px-10">O seu produto foi enviado para revisão e estará disponível em breve no catálogo.</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto space-y-6 pb-10 animate-in slide-in-from-right-4 duration-500">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 bg-white rounded-full shadow-sm border border-gray-100">
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-2xl font-black text-secondary italic">Cadastrar Produto</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Image Upload Area */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest ml-1">Fotos do Produto</label>
          <div className="aspect-video bg-gray-50 border-2 border-dashed border-gray-200 rounded-3xl flex flex-col items-center justify-center space-y-2 cursor-pointer hover:border-primary transition-colors">
            <Upload size={32} className="text-gray-300" />
            <p className="text-xs font-bold text-gray-400">Clique para carregar imagens</p>
            <p className="text-[10px] text-gray-300 uppercase">Mínimo 3 fotos reais</p>
          </div>
        </div>

        {/* Product Details */}
        <div className="space-y-4 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
              <Package size={14} className="text-primary" /> Nome do Produto
            </label>
            <input 
              required
              placeholder="Ex: iPhone 15 Pro Max Selado"
              className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-3 px-4 text-sm outline-none focus:border-primary transition-all font-medium"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                <DollarSign size={14} className="text-primary" /> Preço (Kz)
              </label>
              <input 
                required
                type="number"
                placeholder="0.00"
                className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-3 px-4 text-sm outline-none focus:border-primary transition-all font-medium"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                <List size={14} className="text-primary" /> Categoria
              </label>
              <select className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-3 px-4 text-sm outline-none focus:border-primary transition-all font-medium appearance-none">
                <option>Eletrónicos</option>
                <option>Moda</option>
                <option>Casa</option>
                <option>Beleza</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
              <FileText size={14} className="text-primary" /> Descrição Completa
            </label>
            <textarea 
              required
              rows={4}
              placeholder="Detalhes técnicos, estado do produto, garantia..."
              className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-3 px-4 text-sm outline-none focus:border-primary transition-all font-medium resize-none"
            />
          </div>
        </div>

        <div className="bg-orange-50 border border-orange-100 p-4 rounded-2xl">
          <p className="text-[10px] text-primary font-bold uppercase tracking-tight leading-snug">
            Nota: Todos os produtos registados passam por uma verificação de 24h para garantir a segurança dos nossos compradores em Angola.
          </p>
        </div>

        <button 
          type="submit"
          className="w-full bg-primary text-white py-5 rounded-[2rem] font-black uppercase tracking-widest shadow-xl shadow-primary/30 active:scale-95 transition-all"
        >
          Publicar Produto
        </button>
      </form>
    </div>
  );
};

export default RegisterProduct;
