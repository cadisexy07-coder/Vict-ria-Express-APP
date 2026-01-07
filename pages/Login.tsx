
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Smartphone, Download } from 'lucide-react';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate authentication and redirect to Profile so user can "Cadastrar Produto"
    navigate('/profile');
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col items-center justify-center p-6 pb-12">
      <div className="w-full max-w-md bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-8 flex flex-col items-center">
          {/* Logo - Matching the Kikolo Style */}
          <div className="mb-4">
            <div className="w-16 h-16 bg-[#F58220] rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/20">
              <span className="text-white font-serif text-4xl font-bold italic">V</span>
            </div>
          </div>

          <h1 className="text-2xl font-bold text-[#F58220] mb-1">Victória Express</h1>
          <p className="text-gray-600 text-[13px] mb-8">
            {isRegistering ? 'Crie sua conta com email ou telefone' : 'Entra com o seu email ou telefone e senha'}
          </p>

          <form onSubmit={handleSubmit} className="w-full space-y-4">
            {/* Identifier Field (Email or Phone) */}
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700 ml-1">
                Email ou Telefone
              </label>
              <input
                type="text"
                placeholder="Introduza o seu email ou número"
                className="w-full bg-[#EDF2F7] border border-gray-200 rounded-lg py-3 px-4 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-gray-800"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                required
              />
            </div>

            {/* Password Field */}
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700 ml-1">
                Senha
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder=".........."
                  className="w-full bg-white border border-[#B0C4DE] rounded-lg py-3 px-4 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-gray-800"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#F58220] text-white py-3 rounded-lg font-bold shadow-md hover:bg-orange-600 transition-all active:scale-[0.98] mt-2"
            >
              {isRegistering ? 'Criar Conta' : 'Entrar'}
            </button>
          </form>

          {/* Switch between Login and Register */}
          <div className="mt-8 text-[13px] text-gray-500 font-medium">
            {isRegistering ? (
              <>Já tem uma conta? <button onClick={() => setIsRegistering(false)} className="text-[#007BFF] hover:underline">Entrar aqui</button></>
            ) : (
              <>Não tem uma conta? <button onClick={() => setIsRegistering(true)} className="text-[#007BFF] hover:underline">Criar conta</button></>
            )}
          </div>
        </div>

        {/* Footer Link */}
        {!isRegistering && (
          <div className="bg-[#F8F9FB] py-4 text-center border-t border-gray-100">
            <p className="text-[13px] text-gray-500">
              Esqueceu sua senha? <button className="text-[#007BFF] hover:underline underline-offset-4 decoration-1">Redefinir</button>
            </p>
          </div>
        )}
      </div>

      {/* Android Download Option below the login card */}
      <div className="mt-12 flex flex-col items-center space-y-4">
        <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Ou use a nossa aplicação</p>
        <button 
          onClick={() => alert('O download do Victória Express para Android começará agora...')}
          className="flex items-center gap-3 bg-white border border-gray-200 px-6 py-3 rounded-2xl shadow-sm hover:border-primary transition-all active:scale-95"
        >
          <Smartphone className="text-primary" size={20} />
          <div className="text-left">
            <p className="text-[9px] font-bold uppercase opacity-50 leading-none">Baixar para</p>
            <p className="text-sm font-black text-secondary leading-tight">Android <span className="text-primary">APK</span></p>
          </div>
          <Download size={16} className="text-gray-300 ml-2" />
        </button>
      </div>
    </div>
  );
};

export default Login;
