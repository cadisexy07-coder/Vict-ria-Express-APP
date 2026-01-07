
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Plus, Trash2, Home, Briefcase, Map as MapIcon, ChevronRight } from 'lucide-react';

interface Address {
  id: string;
  label: string;
  province: string;
  city: string;
  neighborhood: string;
  details: string;
  type: 'home' | 'work' | 'other';
}

const Addresses: React.FC = () => {
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);
  const [addresses, setAddresses] = useState<Address[]>([
    {
      id: '1',
      label: 'Minha Casa',
      province: 'Luanda',
      city: 'Belas',
      neighborhood: 'Talatona',
      details: 'Condomínio Dolce Vita, Casa 24',
      type: 'home'
    }
  ]);

  const [formData, setFormData] = useState({
    label: '',
    province: 'Luanda',
    city: '',
    neighborhood: '',
    details: '',
    type: 'home' as const
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const newAddr: Address = {
      ...formData,
      id: Date.now().toString()
    };
    setAddresses([...addresses, newAddr]);
    setShowForm(false);
    setFormData({ label: '', province: 'Luanda', city: '', neighborhood: '', details: '', type: 'home' });
  };

  const removeAddress = (id: string) => {
    setAddresses(addresses.filter(a => a.id !== id));
  };

  return (
    <div className="max-w-md mx-auto space-y-6 pb-20 animate-in slide-in-from-right-4 duration-500">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 bg-white rounded-full shadow-sm border border-gray-100 active:scale-95 transition-transform">
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-2xl font-black text-secondary italic">Meus Endereços</h2>
      </div>

      {!showForm ? (
        <div className="space-y-6">
          <p className="text-sm text-gray-500 px-1 leading-relaxed">
            Mantenha os seus endereços actualizados para facilitar a entrega dos seus produtos e agilizar as suas compras.
          </p>

          <div className="space-y-4">
            {addresses.map(addr => (
              <div key={addr.id} className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm flex items-start gap-4 group">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary flex-shrink-0">
                  {addr.type === 'home' ? <Home size={22} /> : addr.type === 'work' ? <Briefcase size={22} /> : <MapPin size={22} />}
                </div>
                <div className="flex-1 space-y-1">
                  <h3 className="font-black text-secondary text-sm flex items-center gap-2 uppercase tracking-tight">
                    {addr.label}
                  </h3>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-tighter">
                    {addr.province}, {addr.city}
                  </p>
                  <p className="text-xs text-gray-500 leading-snug">
                    {addr.neighborhood} - {addr.details}
                  </p>
                </div>
                <button 
                  onClick={() => removeAddress(addr.id)}
                  className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}

            <button 
              onClick={() => setShowForm(true)}
              className="w-full py-5 border-2 border-dashed border-gray-200 rounded-3xl flex flex-col items-center justify-center gap-2 text-gray-400 hover:border-primary hover:text-primary transition-all active:bg-primary/5"
            >
              <Plus size={24} />
              <span className="text-xs font-black uppercase tracking-widest">Adicionar Novo Endereço</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="animate-in slide-in-from-bottom-4 duration-300">
          <form onSubmit={handleAdd} className="space-y-6 bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-xl">
            <div className="text-center space-y-1 mb-4">
              <h3 className="text-xl font-black text-secondary italic">Novo Local</h3>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Preencha os detalhes reais</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest ml-1">Apelido do Local</label>
                <input 
                  required
                  placeholder="Ex: Minha Casa, Escritório"
                  value={formData.label}
                  onChange={e => setFormData({...formData, label: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-3 px-4 text-sm outline-none focus:border-primary transition-all font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest ml-1">Província</label>
                  <select 
                    value={formData.province}
                    onChange={e => setFormData({...formData, province: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-3 px-4 text-sm outline-none focus:border-primary transition-all font-medium appearance-none"
                  >
                    <option>Luanda</option>
                    <option>Benguela</option>
                    <option>Huíla</option>
                    <option>Cabinda</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest ml-1">Município</label>
                  <input 
                    required
                    placeholder="Ex: Belas"
                    value={formData.city}
                    onChange={e => setFormData({...formData, city: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-3 px-4 text-sm outline-none focus:border-primary transition-all font-medium"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest ml-1">Bairro / Zona</label>
                <input 
                  required
                  placeholder="Ex: Talatona, Benfica, Morro Bento"
                  value={formData.neighborhood}
                  onChange={e => setFormData({...formData, neighborhood: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-3 px-4 text-sm outline-none focus:border-primary transition-all font-medium"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest ml-1">Ponto de Referência / Rua</label>
                <textarea 
                  required
                  rows={2}
                  placeholder="Ex: Próximo à bomba da Sonangol, Condomínio X Casa Y"
                  value={formData.details}
                  onChange={e => setFormData({...formData, details: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-3 px-4 text-sm outline-none focus:border-primary transition-all font-medium resize-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest ml-1">Tipo de Endereço</label>
                <div className="flex gap-2">
                  {(['home', 'work', 'other'] as const).map(type => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setFormData({...formData, type})}
                      className={`flex-1 py-3 rounded-xl border flex items-center justify-center gap-2 transition-all ${
                        formData.type === type 
                        ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20' 
                        : 'bg-white border-gray-100 text-gray-400'
                      }`}
                    >
                      {type === 'home' ? <Home size={14} /> : type === 'work' ? <Briefcase size={14} /> : <MapPin size={14} />}
                      <span className="text-[10px] font-black uppercase tracking-tighter">{type}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button 
                type="button"
                onClick={() => setShowForm(false)}
                className="flex-1 bg-gray-100 text-gray-500 py-4 rounded-2xl font-black uppercase text-xs tracking-widest active:scale-95 transition-all"
              >
                Cancelar
              </button>
              <button 
                type="submit"
                className="flex-[2] bg-primary text-white py-4 rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl shadow-primary/20 active:scale-95 transition-all"
              >
                Salvar Endereço
              </button>
            </div>
          </form>
        </div>
      )}

      {addresses.length > 0 && !showForm && (
        <div className="flex items-center gap-3 p-4 bg-blue-50 border border-blue-100 rounded-3xl">
           <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-primary shadow-sm">
              <MapIcon size={20} />
           </div>
           <p className="text-[10px] text-blue-800 font-bold leading-snug uppercase tracking-tight">
             Ter endereços salvos garante que os nossos entregadores cheguem até si com mais rapidez e segurança em Luanda.
           </p>
        </div>
      )}
    </div>
  );
};

export default Addresses;
