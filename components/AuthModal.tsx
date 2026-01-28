
import React, { useState, useEffect, useRef } from 'react';
import { X, Check, Loader2, User as UserIcon } from 'lucide-react';
import anime from 'animejs';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (userName?: string) => void;
  userAvatar?: string;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLogin, userAvatar }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [googleStep, setGoogleStep] = useState<'none' | 'select' | 'authorizing'>('none');
  const [faceIdStep, setFaceIdStep] = useState<'none' | 'scanning' | 'verified'>('none');
  const [selectedGoogleAccount, setSelectedGoogleAccount] = useState<string | null>(null);
  
  const scanLineRef = useRef<HTMLDivElement>(null);
  const ringRefs = useRef<HTMLDivElement[]>([]);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Reset fields when the modal opens
  useEffect(() => {
    if (isOpen) {
      setFullName('');
      setEmail('');
      setPassword('');
      setGoogleStep('none');
      setFaceIdStep('none');
      setSelectedGoogleAccount(null);

      // Animate modal entry
      anime({
        targets: '.auth-modal-content',
        scale: [0.95, 1],
        opacity: [0, 1],
        easing: 'easeOutQuart',
        duration: 400
      });
    }
  }, [isOpen]);

  // Google Select Stagger
  useEffect(() => {
    if (googleStep === 'select') {
      anime({
        targets: '.google-acc-item',
        translateX: [-20, 0],
        opacity: [0, 1],
        delay: anime.stagger(80),
        easing: 'easeOutBack',
        duration: 600
      });
    }
  }, [googleStep]);

  // Face ID Animation
  useEffect(() => {
    if (faceIdStep === 'scanning') {
      // Loop laser line
      anime({
        targets: scanLineRef.current,
        top: ['0%', '100%'],
        duration: 1500,
        direction: 'alternate',
        loop: true,
        easing: 'easeInOutQuad'
      });

      // Pulse rings
      anime({
        targets: '.face-ring',
        scale: [1, 1.2],
        opacity: [0.5, 0],
        delay: anime.stagger(400),
        duration: 1200,
        loop: true,
        easing: 'easeOutSine'
      });
    }
  }, [faceIdStep]);

  if (!isOpen) return null;

  const handleAction = () => {
    if (mode === 'register' && !fullName.trim()) {
      alert("Por favor, introduce tu nombre completo.");
      return;
    }
    if (!email.trim() || !password.trim()) {
      alert("Por favor, completa tus credenciales.");
      return;
    }
    onLogin(mode === 'register' ? fullName : undefined);
  };

  const handleGoogleSelect = (name: string) => {
    setSelectedGoogleAccount(name);
    setGoogleStep('authorizing');
    
    setTimeout(() => {
      onLogin(name);
    }, 2200);
  };

  const triggerFaceId = () => {
    setFaceIdStep('scanning');
    
    setTimeout(() => {
      setFaceIdStep('verified');
      setTimeout(() => {
        onLogin();
      }, 1200);
    }, 2500);
  };

  const fakeAccounts = [
    { name: 'Emiliano Martínez', email: 'emiliano.m@fintal.io', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emiliano' },
    { name: 'Sofía Macías', email: 'sofia.invierte@gmail.com', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100' },
    { name: 'Usuario Demo', email: 'test@gmail.com', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Demo' }
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-white/40 backdrop-blur-md animate-in fade-in duration-300">
      <div className="auth-modal-content bg-white w-full max-w-[440px] rounded-[32px] sm:rounded-[48px] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.15)] p-6 sm:p-10 relative border border-gray-50 overflow-hidden">
        
        {/* Face ID Flow Overlay */}
        {faceIdStep !== 'none' && (
          <div className="absolute inset-0 z-[60] bg-white/95 backdrop-blur-md p-6 sm:p-10 flex flex-col items-center justify-center text-center animate-in fade-in duration-300">
            <div className="relative mb-12">
              <div className="face-ring absolute -inset-6 rounded-full border-2 border-fintal-green/20"></div>
              <div className="face-ring absolute -inset-4 rounded-full border-4 border-fintal-green/10"></div>
              
              <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-white shadow-2xl z-10">
                <img 
                  src={userAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'} 
                  className={`w-full h-full object-cover transition-all duration-1000 ${faceIdStep === 'scanning' ? 'blur-[2px] scale-110' : 'blur-0 scale-100'}`} 
                />
                
                {faceIdStep === 'scanning' && (
                  <div ref={scanLineRef} className="absolute inset-x-0 h-1 bg-fintal-green shadow-[0_0_15px_#00D13C] z-20"></div>
                )}

                {faceIdStep === 'verified' && (
                  <div className="absolute inset-0 bg-fintal-green/40 flex items-center justify-center animate-in zoom-in duration-300">
                    <Check size={64} className="text-white drop-shadow-lg" strokeWidth={4} />
                  </div>
                )}
              </div>
            </div>

            <h3 className="text-2xl font-black text-[#0A0E1A] mb-3 tracking-tight">
              {faceIdStep === 'scanning' ? 'Escaneando Rostro...' : 'Identidad Verificada'}
            </h3>
            <p className="text-gray-400 text-sm font-medium">
              {faceIdStep === 'scanning' ? 'Mantén tu mirada fija en la cámara' : 'Acceso concedido. Entrando al ecosistema...'}
            </p>

            <button 
              onClick={() => setFaceIdStep('none')}
              className="mt-12 text-[10px] font-black uppercase tracking-widest text-gray-300 hover:text-red-400 transition-colors"
            >
              Cancelar Biometría
            </button>
          </div>
        )}

        {/* Google Flow Overlay */}
        {googleStep !== 'none' && (
          <div className="absolute inset-0 z-50 bg-white p-10 flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-2">
                <svg viewBox="0 0 24 24" className="w-6 h-6">
                  <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.92 3.24-2 4.24-1.28 1.28-3.28 2.68-6.32 2.68-5.08 0-9.2-4.12-9.2-9.2s4.12-9.2 9.2-9.2c2.76 0 4.8 1.08 6.28 2.48l2.32-2.32c-2.04-1.92-4.72-3.08-8.6-3.08-7.72 0-14 6.28-14 14s6.28 14 14 14c4.16 0 7.32-1.36 9.76-3.88 2.52-2.52 3.32-6.12 3.32-8.88 0-.68-.04-1.32-.12-1.92h-12.96z" fill="#4285F4"/>
                </svg>
                <span className="text-sm font-bold text-gray-500">Google</span>
              </div>
              {googleStep === 'select' && (
                <button onClick={() => setGoogleStep('none')} className="p-2 hover:bg-gray-100 rounded-full text-gray-400">
                  <X size={20} />
                </button>
              )}
            </div>

            {googleStep === 'select' ? (
              <div className="flex-1 flex flex-col">
                <h3 className="text-2xl font-black text-[#0A0E1A] mb-2 tracking-tight">Elige una cuenta</h3>
                <p className="text-gray-400 text-sm mb-8">para continuar en <span className="text-fintal-green font-bold">FINTAL</span></p>
                
                <div className="space-y-2 mb-8">
                  {fakeAccounts.map((acc, i) => (
                    <button 
                      key={i} 
                      onClick={() => handleGoogleSelect(acc.name)}
                      className="google-acc-item w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-all text-left group"
                    >
                      <img src={acc.avatar} className="w-10 h-10 rounded-full object-cover shadow-sm border border-gray-100" />
                      <div className="flex-1">
                        <p className="text-sm font-bold text-[#0A0E1A] group-hover:text-fintal-green transition-colors">{acc.name}</p>
                        <p className="text-xs text-gray-400">{acc.email}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center animate-in zoom-in-95 duration-500">
                <div className="relative mb-8">
                  <div className="w-24 h-24 rounded-full border-4 border-gray-50 flex items-center justify-center p-1">
                    <img src={fakeAccounts.find(a => a.name === selectedGoogleAccount)?.avatar} className="w-full h-full rounded-full object-cover" />
                  </div>
                  <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-500 border-r-red-500 border-b-yellow-500 border-l-green-500 animate-spin"></div>
                </div>
                <h3 className="text-xl font-black text-[#0A0E1A] mb-2 tracking-tight">Verificando Credenciales</h3>
                <p className="text-gray-400 text-sm">Autorizando acceso para {selectedGoogleAccount}...</p>
                <div className="mt-12">
                  <Loader2 className="w-6 h-6 text-fintal-green animate-spin mx-auto" />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Normal Mode UI */}
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-[#0A0E1A] rounded-lg flex items-center justify-center shadow-lg">
              <svg viewBox="0 0 24 24" className="w-6 h-6">
                <path d="M17 18h2V10h-2v8z" fill="#CBD5E1"/>
                <path d="M13 18h2v-5h-2v5z" fill="#94A3B8"/>
                <path d="M9 18h2v-3H9v3z" fill="#64748B"/>
                <path d="M4 11l14-7v5L4 16v-5z" fill="#00D13C"/>
              </svg>
            </div>
            <span className="text-2xl font-bold tracking-tight text-[#0A0E1A]">
              FIN<span className="text-fintal-green">TAL</span>
            </span>
          </div>
          <button 
            onClick={onClose}
            className="w-12 h-12 flex items-center justify-center bg-gray-50 rounded-full hover:bg-gray-100 transition-colors"
          >
            <X className="w-6 h-6 text-[#0A0E1A]" />
          </button>
        </div>

        <div className="bg-[#F0F4F8] p-1.5 rounded-[24px] flex mb-10 relative">
          <div className={`absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] bg-white rounded-[20px] shadow-sm transition-all duration-300 ${mode === 'register' ? 'translate-x-[calc(100%+6px)]' : 'translate-x-0'}`}/>
          <button onClick={() => setMode('login')} className={`relative flex-1 py-4 text-[11px] font-black uppercase tracking-[0.2em] transition-colors ${mode === 'login' ? 'text-fintal-green' : 'text-gray-400'}`}>Entrar</button>
          <button onClick={() => setMode('register')} className={`relative flex-1 py-4 text-[11px] font-black uppercase tracking-[0.2em] transition-colors ${mode === 'register' ? 'text-fintal-green' : 'text-gray-400'}`}>Registro</button>
        </div>

        <div className="space-y-4 mb-8">
          {mode === 'register' && (
            <input 
              type="text" 
              placeholder="Nombre Completo"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full bg-[#F5F8FA] border-none rounded-[28px] px-8 py-6 text-[#0A0E1A] font-bold text-lg focus:ring-2 focus:ring-fintal-green/20 transition-all outline-none"
            />
          )}
          <input 
            type="email" 
            placeholder="Correo institucional"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-[#F5F8FA] border-none rounded-[28px] px-8 py-6 text-[#0A0E1A] font-bold text-lg focus:ring-2 focus:ring-fintal-green/20 transition-all outline-none"
          />
          <input 
            type="password" 
            placeholder="Contraseña secreta"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-[#F5F8FA] border-none rounded-[28px] px-8 py-6 text-[#0A0E1A] font-bold text-lg focus:ring-2 focus:ring-fintal-green/20 transition-all outline-none"
          />
        </div>

        <button onClick={handleAction} className="w-full bg-[#0A0E1A] text-white py-6 rounded-[32px] font-black text-[13px] uppercase tracking-[0.25em] shadow-[0_20px_40px_-10px_rgba(0,0,0,0.3)] hover:scale-[1.02] active:scale-95 transition-all mb-16">
          {mode === 'login' ? 'Acceder al Panel' : 'Crear Cuenta'}
        </button>

        <div className="text-center">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#90A4AE] mb-12">Smart Access</p>
          <div className="flex justify-center gap-6">
            <button onClick={triggerFaceId} className="group w-36 h-36 rounded-full border border-gray-100 flex flex-col items-center justify-center hover:bg-gray-50 transition-all">
              <div className="mb-4 transition-transform group-hover:scale-110">
                <svg viewBox="0 0 24 24" className="w-12 h-12 text-fintal-green fill-current">
                   <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-5-9c.83 0 1.5-.67 1.5-1.5S7.83 8 7 8s-1.5.67-1.5 1.5S6.17 11 7 11zm10 0c.83 0 1.5-.67 1.5-1.5S17.83 8 17 8s-1.5.67-1.5 1.5s.67 1.5 1.5 1.5zm-5 4c-2.33 0-4.31 1.46-5.11 3.5h10.22c-.8-2.04-2.78-3.5-5.11-3.5z"/>
                </svg>
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.15em] text-[#0A0E1A]">Face ID</span>
            </button>
            <button onClick={() => setGoogleStep('select')} className="group w-36 h-36 rounded-full border border-gray-100 flex flex-col items-center justify-center hover:bg-gray-50 transition-all">
              <div className="w-12 h-12 bg-[#0A0E1A] rounded-full flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-white fill-current">
                  <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.92 3.24-2 4.24-1.28 1.28-3.28 2.68-6.32 2.68-5.08 0-9.2-4.12-9.2-9.2s4.12-9.2 9.2-9.2c2.76 0 4.8 1.08 6.28 2.48l2.32-2.32c-2.04-1.92-4.72-3.08-8.6-3.08-7.72 0-14 6.28-14 14s6.28 14 14 14c4.16 0 7.32-1.36 9.76-3.88 2.52-2.52 3.32-6.12 3.32-8.88 0-.68-.04-1.32-.12-1.92h-12.96z"/>
                </svg>
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.15em] text-[#0A0E1A]">Google</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
