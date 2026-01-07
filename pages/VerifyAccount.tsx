
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Mail, 
  Smartphone, 
  Contact, 
  CheckCircle2, 
  XCircle, 
  Play, 
  User,
  ChevronRight
} from 'lucide-react';

const VerifyAccount: React.FC = () => {
  const navigate = useNavigate();
  
  // Mock states for the form fields
  const [emailCode, setEmailCode] = useState('');
  const [phoneCode, setPhoneCode] = useState('');
  const [biNumber, setBiNumber] = useState('');
  const [fullName, setFullName] = useState('Ricardo Soares');

  return (
    <div className="max-w-md mx-auto space-y-6 pb-20 animate-in slide-in-from-right-4 duration-500">
      {/* Top Header Section */}
      <div className="flex items-center gap-3 py-2">
        <button onClick={() => navigate(-1)} className="p-1 text-primary">
          <User size={28} className="fill-primary/10" />
        </button>
        <h2 className="text-xl font-black text-secondary tracking-tight">Verificar minha conta</h2>
      </div>

      {/* Help / Video Section */}
      <div className="flex flex-col items-start gap-2">
        <button className="relative w-20 h-14 bg-[#E91E63] rounded-xl flex items-center justify-center shadow-lg group active:scale-95 transition-all">
          <Play size={24} className="text-white fill-white" />
          <div className="absolute -right-1 -bottom-1">
             <div className="bg-white p-0.5 rounded-sm shadow-sm">
                <div className="w-4 h-4 bg-gray-200 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-gray-400 rotate-45"></div>
                </div>
             </div>
          </div>
        </button>
        <button className="text-[13px] font-bold text-secondary hover:underline">
          Como verificar conta?
        </button>
      </div>

      {/* Verification Forms Container */}
      <div className="space-y-6">
        
        {/* Email Verification Section */}
        <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="p-2 bg-blue-50 rounded-lg text-sky-500">
              <Mail size={24} />
            </div>
            <CheckCircle2 size={22} className="text-green-500" />
          </div>
          
          <div className="space-y-2">
            <label className="text-[13px] font-medium text-gray-600">Código de verificação por Email</label>
            <input 
              type="text"
              value={emailCode}
              onChange={(e) => setEmailCode(e.target.value)}
              className="w-full bg-white border border-gray-300 rounded-lg py-3 px-4 outline-none focus:border-sky-500 transition-all"
            />
            <p className="text-[12px] text-gray-400 text-center pt-1 font-medium">
              Email <span className="text-gray-600">cadisexv07@gmail.com</span> foi verificado
            </p>
          </div>
        </div>

        {/* Phone Verification Section */}
        <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="p-2 bg-blue-50 rounded-lg text-sky-500">
              <Smartphone size={24} />
            </div>
            <XCircle size={22} className="text-red-500" />
          </div>
          
          <div className="space-y-2">
            <label className="text-[13px] font-medium text-gray-600">Código de verificação por Telemóvel</label>
            <input 
              type="text"
              value={phoneCode}
              onChange={(e) => setPhoneCode(e.target.value)}
              className="w-full bg-white border border-gray-300 rounded-lg py-3 px-4 outline-none focus:border-sky-500 transition-all"
            />
            <p className="text-[12px] text-gray-400 leading-snug pt-1 font-medium">
              Insere o código de verificação de 6 dígitos que será enviado para <span className="text-gray-600">+244928893827</span>
            </p>
          </div>
        </div>

        {/* Identity Section (B.I. and Name) */}
        <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 rounded-lg text-sky-500">
              <Contact size={24} />
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between pr-1">
                <label className="text-[13px] font-medium text-gray-600">B.I</label>
                <XCircle size={18} className="text-red-500" />
              </div>
              <input 
                type="text"
                placeholder="Bilhete de Identidade"
                value={biNumber}
                onChange={(e) => setBiNumber(e.target.value)}
                className="w-full bg-white border border-gray-300 rounded-lg py-3 px-4 outline-none focus:border-sky-500 transition-all text-sm"
              />
              <p className="text-[11px] text-gray-400 leading-tight font-medium">
                Insere o seu número do Bilhete de Identidade
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between pr-1">
                <label className="text-[13px] font-medium text-gray-600">Nome completo</label>
                <XCircle size={18} className="text-red-500" />
              </div>
              <input 
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-white border border-gray-300 rounded-lg py-3 px-4 outline-none focus:border-sky-500 transition-all text-sm"
              />
            </div>
          </div>
        </div>

      </div>

      {/* Save Action */}
      <div className="pt-4">
        <button 
          onClick={() => {
            alert('Dados de verificação enviados!');
            navigate('/profile');
          }}
          className="w-full bg-primary text-white py-4 rounded-xl font-black uppercase tracking-widest shadow-xl shadow-primary/20 active:scale-95 transition-all"
        >
          Salvar Alterações
        </button>
      </div>

      <div className="text-center pt-10 pb-4 opacity-10">
        <p className="text-[10px] font-black uppercase tracking-[0.5em]">Victória Express Safety</p>
      </div>
    </div>
  );
};

export default VerifyAccount;
