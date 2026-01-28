
import React, { useState, useEffect } from 'react';
import { 
  User, 
  Settings, 
  Plus, 
  ShieldCheck, 
  Building2,
  CreditCard,
  Check,
  Camera,
  X,
  Landmark,
  GraduationCap
} from 'lucide-react';
import { UserProfile } from '../types';
import BankConnectionModal from './BankConnectionModal';
import AvatarSelectionModal from './AvatarSelectionModal';
import BecomeAdvisorModal from './BecomeAdvisorModal';

interface Account {
  id: string;
  name: string;
  color: string;
  balance: number;
  type: 'bank' | 'card';
  logo?: string;
}

interface PerfilProps {
  user: UserProfile;
  onUpdateUser: (updatedUser: UserProfile) => void;
  accounts: Account[];
  onAddAccount: (newAcc: Account) => void;
  onAddAdvisor: (advisorData: { name: string, work: string, experience: string, price: string }) => void;
}

const LogoWithFallback: React.FC<{ src: string; alt: string; color: string; type: 'bank' | 'card' }> = ({ src, alt, color, type }) => {
  const [error, setError] = useState(false);
  
  if (error || !src) {
    return (
      <div className="w-full h-full flex items-center justify-center" style={{ color }}>
        {type === 'bank' ? <Building2 size={32} /> : <CreditCard size={32} />}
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

const Perfil: React.FC<PerfilProps> = ({ user, onUpdateUser, accounts, onAddAccount, onAddAdvisor }) => {
  const [formData, setFormData] = useState<UserProfile>({ ...user });
  const [isSaved, setIsSaved] = useState(false);
  const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);
  const [isBankModalOpen, setIsBankModalOpen] = useState(false);
  const [isAdvisorModalOpen, setIsAdvisorModalOpen] = useState(false);

  useEffect(() => {
    setFormData({ ...user });
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAvatarSelect = (newAvatar: string) => {
    const updated = { ...formData, avatar: newAvatar };
    setFormData(updated);
    onUpdateUser(updated); // Actualizar globalmente para que cambie en la sidebar
    setIsAvatarModalOpen(false);
  };

  const handleSubmit = () => {
    onUpdateUser(formData);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleBankSuccess = (bank: any) => {
    const newAccount: Account = {
      id: `${bank.id}-${Date.now()}`,
      name: bank.name,
      color: bank.color,
      balance: Math.floor(Math.random() * 85000) + 12000, 
      type: bank.name.toLowerCase().includes('nu') || bank.name.toLowerCase().includes('hey') ? 'card' : 'bank',
      logo: bank.logo
    };
    
    onAddAccount(newAccount);
  };

  const handleAdvisorSuccess = (advisorData: { name: string, work: string, experience: string, price: string }) => {
    onAddAdvisor(advisorData);
  };

  return (
    <div className="p-12 max-w-7xl mx-auto animate-in fade-in duration-500 relative">
      <div className="flex items-center gap-10 mb-16">
        <div className="relative group">
          <div className="w-48 h-48 rounded-[60px] overflow-hidden shadow-2xl border-4 border-white transition-all group-hover:brightness-90 bg-gray-100">
            <img 
              src={formData.avatar} 
              className="w-full h-full object-cover"
              alt="Profile"
            />
          </div>
          <button 
            onClick={() => setIsAvatarModalOpen(true)}
            className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 rounded-[60px] text-white"
          >
            <div className="bg-white/20 backdrop-blur-md p-4 rounded-full border border-white/30">
              <Camera size={32} />
            </div>
          </button>
          <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-fintal-green rounded-2xl flex items-center justify-center text-white shadow-lg shadow-fintal-green/30 border-4 border-white">
            <ShieldCheck size={24} />
          </div>
        </div>
        <div>
          <h1 className="text-6xl font-black text-[#0A0E1A] mb-4 tracking-tighter">Mi Perfil</h1>
          <p className="text-gray-400 text-xl font-medium mb-6">Gestiona tu identidad digital y conexiones bancarias.</p>
          <div className="flex items-center gap-3 flex-wrap">
            <span className="bg-[#EBFBF0] text-fintal-green text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-widest border border-fintal-green/10">FINTAL PRO VERIFICADO</span>
            <span className="bg-[#E8F0FE] text-[#3B82F6] text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-widest border border-[#3B82F6]/10">KYC VALIDADO</span>
            <button 
              onClick={() => setIsAdvisorModalOpen(true)}
              className="bg-[#F3E8FF] text-[#9333EA] text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-widest border border-[#9333EA]/10 hover:bg-[#9333EA] hover:text-white transition-all flex items-center gap-2 group"
            >
              <GraduationCap size={14} className="group-hover:scale-110 transition-transform" />
              Ser asesor
            </button>
          </div>
        </div>
      </div>

      <hr className="border-gray-100 mb-16" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div className="space-y-12">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-12 h-12 bg-[#EBFBF0] rounded-2xl flex items-center justify-center text-fintal-green">
              <User size={24} />
            </div>
            <h2 className="text-4xl font-black text-[#0A0E1A] tracking-tight">Datos Personales</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-gray-300 uppercase tracking-widest ml-4">Nombre</label>
              <input 
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-gray-50 border border-transparent rounded-[28px] px-8 py-6 font-bold text-[#0A0E1A] text-lg focus:bg-white focus:border-fintal-green/20 transition-all outline-none"
              />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-gray-300 uppercase tracking-widest ml-4">Apellido</label>
              <input 
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Apellido..."
                className="w-full bg-gray-50 border border-transparent rounded-[28px] px-8 py-6 font-bold text-[#0A0E1A] text-lg focus:bg-white focus:border-fintal-green/20 transition-all outline-none placeholder:text-gray-300"
              />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-gray-300 uppercase tracking-widest ml-4">Correo</label>
              <input 
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-gray-50 border border-transparent rounded-[28px] px-8 py-6 font-bold text-[#0A0E1A] text-lg focus:bg-white focus:border-fintal-green/20 transition-all outline-none"
              />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-gray-300 uppercase tracking-widest ml-4">Celular</label>
              <input 
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full bg-gray-50 border border-transparent rounded-[28px] px-8 py-6 font-bold text-[#0A0E1A] text-lg focus:bg-white focus:border-fintal-green/20 transition-all outline-none"
              />
            </div>
          </div>

          <button 
            onClick={handleSubmit}
            className={`px-12 py-6 rounded-[32px] font-black text-[13px] uppercase tracking-[0.25em] shadow-[0_20px_40px_-10px_rgba(0,209,60,0.4)] hover:scale-[1.02] transition-all flex items-center gap-3 ${isSaved ? 'bg-[#0A0E1A] text-white' : 'bg-fintal-green text-white'}`}
          >
            {isSaved ? <><Check size={18} /> Perfil Guardado</> : 'Actualizar Perfil'}
          </button>
        </div>

        <div className="space-y-12">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-12 h-12 bg-[#EBFBF0] rounded-2xl flex items-center justify-center text-fintal-green">
              <Building2 size={24} />
            </div>
            <h2 className="text-4xl font-black text-[#0A0E1A] tracking-tight">Cuentas Vinculadas</h2>
          </div>

          <div className="space-y-6">
            {accounts.map((acc) => (
              <div key={acc.id} className="bg-white border border-gray-100 rounded-[48px] p-8 shadow-sm hover:shadow-md transition-all animate-in slide-in-from-bottom-4 duration-500 group overflow-hidden relative">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-5">
                    <div className="w-16 h-16 rounded-[24px] flex items-center justify-center p-3 bg-white border border-gray-100 shadow-sm transition-transform group-hover:scale-110 overflow-hidden">
                      <LogoWithFallback src={acc.logo || ''} alt={acc.name} color={acc.color} type={acc.type} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-black text-[#0A0E1A]">{acc.name}</h3>
                      <div className="flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-fintal-green animate-pulse"></div>
                        <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Sincronizado via FINTAL API</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-[32px] p-8 flex items-center justify-between group-hover:bg-fintal-green/5 transition-colors">
                  <div>
                    <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Saldo Disponible</p>
                    <p className="text-4xl font-black text-[#0A0E1A] tracking-tight">
                      ${acc.balance.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                  </div>
                  <button className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-gray-300 hover:text-fintal-green transition-colors shadow-sm">
                    <Settings size={20} />
                  </button>
                </div>
              </div>
            ))}

            <button 
              onClick={() => setIsBankModalOpen(true)}
              className="w-full py-10 border-4 border-dashed border-gray-100 rounded-[48px] flex flex-col items-center justify-center gap-4 text-gray-300 hover:border-fintal-green/20 hover:text-fintal-green hover:bg-fintal-green/5 transition-all group"
            >
              <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-fintal-green group-hover:text-white transition-all shadow-sm">
                <Plus size={24} />
              </div>
              <div className="text-center">
                <span className="text-xs font-black uppercase tracking-[0.2em]">Conectar Nueva Institución</span>
                <p className="text-[9px] font-bold text-gray-300 uppercase tracking-widest mt-1">Conexión Segura Estándar</p>
              </div>
            </button>
          </div>
        </div>
      </div>

      <BankConnectionModal 
        isOpen={isBankModalOpen} 
        onClose={() => setIsBankModalOpen(false)} 
        onSuccess={handleBankSuccess}
      />

      <AvatarSelectionModal 
        isOpen={isAvatarModalOpen} 
        onClose={() => setIsAvatarModalOpen(false)} 
        onSelect={handleAvatarSelect}
        currentAvatar={formData.avatar}
      />

      <BecomeAdvisorModal 
        isOpen={isAdvisorModalOpen} 
        onClose={() => setIsAdvisorModalOpen(false)} 
        userName={formData.name}
        onSuccess={handleAdvisorSuccess}
      />
    </div>
  );
};

export default Perfil;
