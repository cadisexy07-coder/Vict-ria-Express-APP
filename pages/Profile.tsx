
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, LayoutPanelTop, DollarSign, Share2, Users, 
  Archive, Upload, Puzzle, ShoppingCart, 
  CheckCircle2, MapPin, LogOut, ChevronRight 
} from 'lucide-react';

const Profile: React.FC = () => {
  const navigate = useNavigate();

  const sections = [
    {
      title: 'VENDAS',
      items: [
        { icon: LayoutPanelTop, label: 'Painel do vendedor', extra: '🔥', path: '#' },
        { icon: DollarSign, label: 'Minhas Vendas', path: '#' },
        { icon: Share2, label: 'Para Afiliados', path: '#' },
        { icon: Users, label: 'Para Parceiros', path: '#' },
      ]
    },
    {
      title: 'PRODUTOS',
      items: [
        { icon: Archive, label: 'Meus Produtos', path: '#' },
        { icon: Upload, label: 'Cadastrar Produto', path: '/register-product' },
        { icon: Puzzle, label: 'Apps & Integrações', badge: 'Novo', path: '#' },
      ]
    },
    {
      title: 'COMPRAS',
      items: [
        { icon: ShoppingCart, label: 'Minhas compras', path: '#' },
      ]
    },
    {
      title: 'DIFINIÇÕES DA CONTA',
      items: [
        { icon: User, label: 'Perfil', active: true, path: '#' },
        { icon: CheckCircle2, label: 'Verificar minha conta', path: '/verify-account' },
        { icon: MapPin, label: 'Meus endereços', path: '/addresses' },
      ]
    }
  ];

  return (
    <div className="max-w-md mx-auto animate-in slide-in-from-bottom-4 duration-500 pb-10">
      {/* Header Profile Summary */}
      <div className="flex items-center gap-4 mb-8 px-2">
        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-primary border-2 border-white shadow-md">
          <User size={32} />
        </div>
        <div>
          <h2 className="text-xl font-black text-secondary">Maria Victória</h2>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Vendedor Diamante</p>
        </div>
      </div>

      {/* Menu Sections */}
      <div className="space-y-8">
        {sections.map((section, sIdx) => (
          <div key={sIdx} className="space-y-2">
            <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.2em] px-4">
              {section.title}
            </h3>
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
              {section.items.map((item, iIdx) => (
                <button
                  key={iIdx}
                  onClick={() => item.path !== '#' && navigate(item.path)}
                  className={`w-full px-5 py-4 flex items-center gap-4 transition-all active:bg-gray-50 border-l-4 ${
                    item.active ? 'border-primary bg-orange-50/30' : 'border-transparent'
                  }`}
                >
                  <div className={`${item.active ? 'text-primary' : 'text-gray-400'}`}>
                    <item.icon size={20} />
                  </div>
                  <span className={`flex-1 text-left text-sm font-medium ${item.active ? 'text-primary font-bold' : 'text-gray-700'}`}>
                    {item.label} {item.extra}
                  </span>
                  {item.badge && (
                    <span className="bg-green-50 text-green-600 text-[10px] font-black px-2 py-0.5 rounded-full border border-green-200 uppercase">
                      {item.badge}
                    </span>
                  )}
                  {!item.active && <ChevronRight size={16} className="text-gray-300" />}
                </button>
              ))}
            </div>
          </div>
        ))}

        {/* Logout Section */}
        <div className="pt-4 px-2">
          <button 
            onClick={() => navigate('/login')}
            className="w-full flex items-center gap-4 px-5 py-4 text-red-500 font-bold bg-white rounded-2xl border border-red-50 active:bg-red-50 transition-colors shadow-sm"
          >
            <LogOut size={20} />
            <span className="text-sm">Terminar sessão</span>
          </button>
        </div>
      </div>

      <div className="mt-12 text-center text-[10px] text-gray-300 font-bold uppercase tracking-[0.3em]">
        Victória Express © 2024
      </div>
    </div>
  );
};

export default Profile;
