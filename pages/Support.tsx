
import React from 'react';
import { MessageCircle, Mail, Phone, ExternalLink, HelpCircle, ChevronRight } from 'lucide-react';

const Support: React.FC = () => {
  const faqs = [
    "Como rastrear a minha encomenda?",
    "Quais os métodos de pagamento aceites?",
    "Política de devolução e reembolsos",
    "Quanto tempo demora a entrega?",
  ];

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-2">
        <h2 className="text-2xl font-display font-bold">Suporte Victória</h2>
        <p className="text-sm text-gray-500">Estamos aqui para ajudar. Escolha como prefere contactar-nos.</p>
      </div>

      {/* Contact Cards */}
      <div className="grid grid-cols-1 gap-4">
        <a 
          href="https://wa.me/yournumber" 
          className="bg-[#25D366]/10 border border-[#25D366]/20 p-6 rounded-3xl flex items-center gap-5 hover:bg-[#25D366]/20 transition-all"
        >
          <div className="w-14 h-14 bg-[#25D366] text-white rounded-2xl flex items-center justify-center shadow-lg">
            <MessageCircle size={32} />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-lg text-green-800">WhatsApp</h3>
            <p className="text-sm text-green-700/80">Resposta imediata em tempo real</p>
          </div>
          <ExternalLink size={20} className="text-green-800/40" />
        </a>

        <div className="bg-amber-50 border border-amber-100 p-6 rounded-3xl flex items-center gap-5">
          <div className="w-14 h-14 bg-amber-500 text-white rounded-2xl flex items-center justify-center shadow-lg">
            <Mail size={32} />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-lg text-amber-800">Email</h3>
            <p className="text-sm text-amber-700/80">suporte@victoriaexpress.com</p>
          </div>
        </div>

        <div className="bg-gray-100 border border-gray-200 p-6 rounded-3xl flex items-center gap-5">
          <div className="w-14 h-14 bg-black text-white rounded-2xl flex items-center justify-center shadow-lg">
            <Phone size={32} />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-lg">Chamada</h3>
            <p className="text-sm text-gray-500">+351 900 000 000</p>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <HelpCircle size={20} className="text-amber-500" />
          <h3 className="font-bold">Perguntas Frequentes</h3>
        </div>
        <div className="bg-white rounded-3xl border border-gray-100 divide-y divide-gray-50">
          {faqs.map((q, idx) => (
            <button 
              key={idx}
              className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
            >
              <span className="text-sm font-medium">{q}</span>
              <ChevronRight size={18} className="text-gray-300" />
            </button>
          ))}
        </div>
      </section>

      {/* Working Hours */}
      <div className="bg-white p-6 rounded-3xl border border-gray-100 text-center space-y-1">
         <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Horário de Atendimento</p>
         <p className="text-sm font-bold">Segunda a Sexta: 09:00 - 19:00</p>
         <p className="text-sm font-bold">Sábado: 09:00 - 13:00</p>
      </div>
    </div>
  );
};

export default Support;
