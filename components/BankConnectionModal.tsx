
import React, { useState, useEffect } from 'react';
import { X, ShieldCheck, Lock, Landmark, Check, Loader2, Key, CreditCard } from 'lucide-react';
import anime from 'animejs';

interface Bank {
  id: string;
  name: string;
  color: string;
  logo: string;
}

interface BankConnectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (bank: Bank) => void;
}

// URLs verificadas de Wikimedia Commons (PNG para máxima compatibilidad)
const banks: Bank[] = [
  { id: 'bbva', name: 'BBVA México', color: '#004481', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Logo_BBVA.svg/512px-Logo_BBVA.svg.png' },
  { id: 'banorte', name: 'Banorte', color: '#B11D23', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Logo_Banorte.svg/512px-Logo_Banorte.svg.png' },
  { id: 'santander', name: 'Santander', color: '#EC0000', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Santander_Logotipo.svg/512px-Santander_Logotipo.svg.png' },
  { id: 'hsbc', name: 'HSBC México', color: '#DB0011', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/HSBC_logo_%282018%29.svg/512px-HSBC_logo_%282018%29.svg.png' },
  { id: 'nu', name: 'Nu México', color: '#820AD1', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Nu_logo.svg/512px-Nu_logo.svg.png' },
  { id: 'hey', name: 'Hey Banco', color: '#000000', logo: 'https://api.dicebear.com/7.x/initials/svg?seed=Hey&backgroundColor=000000&fontFamily=Inter&fontWeight=800' },
  { id: 'scotia', name: 'Scotiabank', color: '#ED0722', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Scotiabank_logo.svg/512px-Scotiabank_logo.svg.png' },
  { id: 'citi', name: 'Citibanamex', color: '#004691', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Citibanamex_logo.svg/512px-Citibanamex_logo.svg.png' }
];

const LogoWithFallback: React.FC<{ src: string; alt: string; color: string }> = ({ src, alt, color }) => {
  const [error, setError] = useState(false);
  
  if (error) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-50" style={{ color }}>
        <Landmark size={24} />
      </div>
    );
  }

  return (
    <img 
      src={src} 
      alt={alt} 
      className="w-full h-full object-contain"
      onError={() => setError(true)}
    />
  );
};

const BankConnectionModal: React.FC<BankConnectionModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [step, setStep] = useState<'selection' | 'credentials' | 'token' | 'syncing' | 'success'>('selection');
  const [selectedBank, setSelectedBank] = useState<Bank | null>(null);
  const [credentials, setCredentials] = useState({ user: '', pass: '' });
  const [token, setToken] = useState('');
  
  useEffect(() => {
    if (isOpen) {
      setStep('selection');
      setSelectedBank(null);
      setCredentials({ user: '', pass: '' });
      setToken('');
      
      anime({
        targets: '.bank-modal-content',
        translateY: [20, 0],
        opacity: [0, 1],
        easing: 'easeOutQuart',
        duration: 500
      });

      setTimeout(() => {
        anime({
          targets: '.bank-item',
          scale: [0.9, 1],
          opacity: [0, 1],
          delay: anime.stagger(50),
          easing: 'easeOutBack',
          duration: 600
        });
      }, 100);
    }
  }, [isOpen]);

  const handleBankSelect = (bank: Bank) => {
    setSelectedBank(bank);
    setStep('credentials');
  };

  const handleCredentials = () => {
    if (!credentials.user || !credentials.pass) return;
    setStep('token');
  };

  const handleToken = () => {
    if (token.length < 4) return;
    setStep('syncing');
    
    setTimeout(() => {
      setStep('success');
      setTimeout(() => {
        if (selectedBank) onSuccess(selectedBank);
        onClose();
      }, 2000);
    }, 2500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-[#0A0E1A]/60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bank-modal-content bg-white w-full max-w-xl rounded-[48px] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.3)] overflow-hidden relative">
        <div className="p-10 border-b border-gray-50 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-fintal-green/10 rounded-2xl flex items-center justify-center text-fintal-green">
              <Landmark size={24} />
            </div>
            <div>
              <h3 className="text-2xl font-black text-[#0A0E1A] tracking-tight">Vincular Banco</h3>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Protocolo Seguro de API Bancaria</p>
            </div>
          </div>
          <button onClick={onClose} className="w-12 h-12 flex items-center justify-center bg-gray-50 rounded-full hover:bg-gray-100 transition-colors">
            <X className="text-gray-400" />
          </button>
        </div>

        <div className="p-10 min-h-[440px] flex flex-col">
          {step === 'selection' && (
            <div className="step-container space-y-8 h-full">
              <h4 className="text-xl font-black text-[#0A0E1A]">Selecciona tu institución</h4>
              <div className="grid grid-cols-2 gap-4">
                {banks.map((bank, i) => (
                  <button 
                    key={i}
                    onClick={() => handleBankSelect(bank)}
                    className="bank-item group flex items-center gap-4 p-5 border border-gray-100 rounded-[28px] hover:border-fintal-green/30 hover:bg-fintal-green/5 transition-all text-left"
                  >
                    <div className="w-14 h-14 rounded-xl flex items-center justify-center p-3 bg-white shadow-sm border border-gray-100 group-hover:scale-110 transition-transform overflow-hidden">
                      <LogoWithFallback src={bank.logo} alt={bank.name} color={bank.color} />
                    </div>
                    <span className="text-sm font-black text-[#0A0E1A] group-hover:text-fintal-green transition-colors">{bank.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 'credentials' && (
            <div className="step-container flex-1 flex flex-col items-center justify-center text-center animate-in slide-in-from-right-4 duration-500">
              <div className="w-24 h-24 bg-white shadow-xl rounded-[32px] flex items-center justify-center mb-8 p-4 border border-gray-50 overflow-hidden">
                <LogoWithFallback src={selectedBank?.logo || ''} alt={selectedBank?.name || ''} color={selectedBank?.color || '#00D13C'} />
              </div>
              <h4 className="text-3xl font-black text-[#0A0E1A] mb-2">Acceso a {selectedBank?.name}</h4>
              <p className="text-gray-400 text-sm mb-10 max-w-xs">Introduce tus credenciales de banca móvil.</p>
              
              <div className="w-full space-y-4 mb-10">
                <input 
                  type="text" 
                  placeholder="Número de cliente o Tarjeta"
                  value={credentials.user}
                  onChange={e => setCredentials({...credentials, user: e.target.value})}
                  className="w-full bg-gray-50 border-none rounded-[24px] px-8 py-5 font-bold text-[#0A0E1A] outline-none focus:ring-2 focus:ring-fintal-green/20"
                />
                <input 
                  type="password" 
                  placeholder="Contraseña de acceso"
                  value={credentials.pass}
                  onChange={e => setCredentials({...credentials, pass: e.target.value})}
                  className="w-full bg-gray-50 border-none rounded-[24px] px-8 py-5 font-bold text-[#0A0E1A] outline-none focus:ring-2 focus:ring-fintal-green/20"
                />
              </div>

              <button 
                onClick={handleCredentials}
                className="w-full bg-[#0A0E1A] text-white py-6 rounded-[28px] font-black text-[12px] uppercase tracking-widest hover:scale-[1.02] transition-all flex items-center justify-center gap-3"
              >
                <Lock size={18} /> Continuar Seguro
              </button>
            </div>
          )}

          {step === 'token' && (
            <div className="step-container flex-1 flex flex-col items-center justify-center text-center animate-in zoom-in-95 duration-500">
              <div className="w-20 h-20 bg-fintal-green/10 text-fintal-green rounded-full flex items-center justify-center mb-8 animate-pulse">
                <Key size={32} />
              </div>
              <h4 className="text-3xl font-black text-[#0A0E1A] mb-2">Token Dinámico</h4>
              <p className="text-gray-400 text-sm mb-10">Ingresa el código de 6 dígitos de tu app {selectedBank?.name}.</p>
              
              <input 
                type="text" 
                maxLength={6}
                placeholder="0 0 0 0 0 0"
                value={token}
                onChange={e => setToken(e.target.value)}
                className="w-full max-w-[280px] bg-gray-50 border-none rounded-[24px] px-8 py-6 font-black text-[#0A0E1A] text-4xl text-center tracking-[0.2em] outline-none focus:ring-2 focus:ring-fintal-green/20 mb-10"
              />

              <button 
                onClick={handleToken}
                className="w-full bg-fintal-green text-white py-6 rounded-[28px] font-black text-[12px] uppercase tracking-widest hover:scale-[1.02] transition-all"
              >
                Validar Acceso
              </button>
            </div>
          )}

          {step === 'syncing' && (
            <div className="step-container flex-1 flex flex-col items-center justify-center text-center">
              <div className="relative mb-12">
                <div className="w-32 h-32 rounded-full border-4 border-gray-100 flex items-center justify-center">
                  <Loader2 size={64} className="text-fintal-green animate-spin" />
                </div>
                <div className="absolute inset-0 bg-fintal-green/5 rounded-full animate-ping"></div>
              </div>
              <h4 className="text-2xl font-black text-[#0A0E1A] mb-2">Vinculando Cuentas</h4>
              <p className="text-gray-400 text-sm animate-pulse">Consultando saldos y movimientos en tiempo real...</p>
            </div>
          )}

          {step === 'success' && (
            <div className="step-container flex-1 flex flex-col items-center justify-center text-center animate-in zoom-in-95 duration-700">
              <div className="w-24 h-24 bg-fintal-green rounded-full flex items-center justify-center text-white mb-8 shadow-2xl shadow-fintal-green/30">
                <Check size={48} strokeWidth={4} />
              </div>
              <h4 className="text-3xl font-black text-[#0A0E1A] mb-2">¡Vinculación Exitosa!</h4>
              <p className="text-gray-400 text-sm mb-12">Tus cuentas de {selectedBank?.name} han sido sincronizadas.</p>
              <div className="w-full p-6 bg-gray-50 rounded-[32px] flex items-center gap-4">
                <ShieldCheck className="text-fintal-green" size={24} />
                <p className="text-left text-[10px] font-black text-gray-500 uppercase tracking-widest leading-tight">
                  Protección Bancaria Activa.<br/>Tu información está encriptada.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="p-8 bg-gray-50 border-t border-gray-100 flex items-center justify-center gap-3">
          <ShieldCheck className="text-gray-300" size={16} />
          <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Protocolo Seguro FINTAL v2.7</span>
        </div>
      </div>
    </div>
  );
};

export default BankConnectionModal;
