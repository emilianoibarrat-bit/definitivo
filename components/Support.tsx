
import React, { useState, useEffect } from 'react';
import { Mail, Smartphone, MapPin, Play, Sparkles, TrendingUp, Users, ShieldCheck, Wallet } from 'lucide-react';

interface SupportProps {
  onOpenTutorial: () => void;
  onContact?: () => void;
}

const Support: React.FC<SupportProps> = ({ onOpenTutorial, onContact }) => {
  const [currentScreen, setCurrentScreen] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentScreen((prev) => (prev + 1) % 4);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const renderPreviewScreen = () => {
    switch (currentScreen) {
      case 0: // Dashboard Preview
        return (
          <div className="flex flex-col gap-4 animate-in fade-in zoom-in duration-1000">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/5">
                <div className="flex justify-between items-center mb-3">
                    <Wallet className="text-fintal-green w-4 h-4" />
                    <span className="text-[8px] font-black text-fintal-green uppercase tracking-widest">+12.4%</span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden mb-2">
                    <div className="h-full bg-fintal-green w-3/4 shadow-[0_0_10px_rgba(0,209,60,0.5)]"></div>
                </div>
                <p className="text-[14px] font-black text-white">$125,400.00</p>
            </div>
          </div>
        );
      case 1: // AI Preview
        return (
          <div className="flex flex-col gap-3 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <div className="bg-fintal-green/20 backdrop-blur-md rounded-2xl p-4 border border-fintal-green/20 self-start max-w-[80%]">
                <div className="flex items-center gap-2 mb-1">
                    <Sparkles className="text-fintal-green w-3 h-3" />
                    <span className="text-[8px] font-black text-fintal-green uppercase">FINTAL IA</span>
                </div>
                <p className="text-[10px] font-medium text-white leading-tight">He detectado una oportunidad de ahorro en tu gasto hormiga...</p>
            </div>
          </div>
        );
      case 2: // Experts Preview
        return (
          <div className="flex flex-col gap-3 animate-in fade-in slide-in-from-right-4 duration-1000">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-600 border border-fintal-green"></div>
                <div>
                    <p className="text-[10px] font-black text-white">Alejandra Rossi</p>
                    <p className="text-[8px] font-bold text-fintal-green uppercase">CPA Certificada</p>
                </div>
                <ShieldCheck className="text-fintal-green w-4 h-4 ml-auto" />
            </div>
          </div>
        );
      case 3: // Community Preview
        return (
          <div className="flex flex-col gap-3 animate-in fade-in zoom-in duration-1000">
             <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                <div className="flex items-center gap-2 mb-4">
                    <Users className="text-gray-400 w-4 h-4" />
                    <span className="text-[10px] font-black text-white uppercase tracking-widest">Tendencias</span>
                </div>
                <div className="space-y-2">
                    <div className="flex justify-between items-center">
                        <span className="text-[10px] text-gray-300">#CETES2025</span>
                        <TrendingUp className="text-fintal-green w-3 h-3" />
                    </div>
                    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                        <div className="w-full h-full bg-fintal-green opacity-40"></div>
                    </div>
                </div>
             </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section className="px-6 py-20 max-w-7xl mx-auto">
      <div className="bg-white rounded-[48px] shadow-[0_20px_80px_-20px_rgba(0,0,0,0.1)] overflow-hidden border border-gray-50 flex flex-col lg:flex-row">
        {/* Left Side: Content */}
        <div className="p-12 lg:p-24 lg:w-3/5">
            <div className="inline-flex items-center justify-center px-10 py-2.5 bg-[#E8F8EE] rounded-full mb-10">
                <div className="w-6 h-6 bg-fintal-green rounded-full flex items-center justify-center">
                    <span className="text-white text-[12px] font-bold">?</span>
                </div>
            </div>
            
            <h2 className="text-6xl md:text-7xl font-[900] text-[#0A0E1A] leading-[1] mb-10 tracking-tighter">
                Soporte &<br />
                <span className="text-fintal-green italic font-black">Fundadores</span>
            </h2>

            <p className="text-gray-500 text-xl font-medium leading-relaxed mb-16 max-w-sm">
                Impulsamos FINTAL para que cada mexicano tenga un asesor financiero de élite en su bolsillo.
            </p>

            <div className="space-y-12">
                <div className="flex items-center gap-8 group cursor-pointer" onClick={onContact}>
                    <div className="w-16 h-16 rounded-[24px] bg-white flex items-center justify-center shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-50 transition-transform group-hover:scale-105">
                        <Mail className="w-7 h-7 text-[#0A0E1A]" />
                    </div>
                    <div>
                        <p className="text-[11px] uppercase tracking-[0.2em] font-black text-gray-400 mb-2">Email de contacto</p>
                        <p className="text-2xl font-black text-[#0A0E1A]">fundadores@fintal.io</p>
                    </div>
                </div>

                <div className="flex items-center gap-8 group cursor-pointer" onClick={onContact}>
                    <div className="w-16 h-16 rounded-[24px] bg-white flex items-center justify-center shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-50 transition-transform group-hover:scale-105">
                        <Smartphone className="w-7 h-7 text-[#0A0E1A]" />
                    </div>
                    <div>
                        <p className="text-[11px] uppercase tracking-[0.2em] font-black text-gray-400 mb-2">WhatsApp Premium</p>
                        <p className="text-2xl font-black text-[#0A0E1A]">+52 (55) 1234 5678</p>
                    </div>
                </div>

                <div className="flex items-center gap-8 group cursor-pointer" onClick={onContact}>
                    <div className="w-16 h-16 rounded-[24px] bg-white flex items-center justify-center shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-50 transition-transform group-hover:scale-105">
                        <MapPin className="w-7 h-7 text-[#0A0E1A]" />
                    </div>
                    <div>
                        <p className="text-[11px] uppercase tracking-[0.2em] font-black text-gray-400 mb-2">Centro Tecnológico</p>
                        <p className="text-2xl font-black text-[#0A0E1A]">Paseo de la Reforma, CDMX</p>
                    </div>
                </div>
            </div>
        </div>

        {/* Right Side: Video Preview (Animated) */}
        <div className="lg:w-2/5 p-12 lg:pr-24 flex items-center justify-center relative bg-white">
            <div className="relative w-full max-w-md cursor-pointer" onClick={(e) => { e.stopPropagation(); onOpenTutorial(); }}>
                {/* Tutorial Tag */}
                <div className="absolute -top-6 -right-6 z-30 pointer-events-none">
                    <div className="bg-fintal-green text-white px-10 py-4 rounded-full text-[12px] font-black uppercase tracking-[0.3em] shadow-[0_15px_40px_-10px_rgba(0,209,60,0.5)]">
                        Tutorial
                    </div>
                </div>

                {/* Video Card with Animated Screens */}
                <div className="relative group">
                    <div className="absolute inset-0 bg-black/10 blur-[60px] translate-y-10 scale-90 opacity-40 group-hover:opacity-60 transition-opacity"></div>
                    <div className="relative bg-[#0A0E1A] aspect-[1.5/1] rounded-[48px] overflow-hidden flex flex-col justify-between p-10 shadow-2xl border border-white/5 group-hover:border-fintal-green/30 transition-all">
                        <div className="flex items-center justify-between z-20">
                            <div className="flex items-center gap-3">
                                <div className="w-2.5 h-2.5 rounded-full bg-fintal-green animate-pulse shadow-[0_0_10px_rgba(0,209,60,0.8)]"></div>
                                <span className="text-white text-[12px] font-black uppercase tracking-[0.15em] opacity-90">TOUR DEL ECOSISTEMA</span>
                            </div>
                            <span className="text-white text-[12px] font-bold opacity-60">03:50</span>
                        </div>

                        {/* Animated Preview Container */}
                        <div className="flex-1 flex flex-col justify-center py-6 px-2 relative">
                            {renderPreviewScreen()}
                            
                            {/* Overlay Play Button */}
                            <div className="absolute inset-0 flex items-center justify-center z-20">
                                <div className="relative w-20 h-20 rounded-full bg-fintal-green/90 backdrop-blur-sm flex items-center justify-center shadow-[0_0_50px_rgba(0,209,60,0.4)] group-hover:scale-110 transition-transform">
                                    <div className="absolute inset-0 bg-white/20 rounded-full animate-ping opacity-20"></div>
                                    <div className="w-10 h-10 rounded-full bg-[#0A0E1A] flex items-center justify-center">
                                        <Play fill="currentColor" className="w-4 h-4 ml-1 text-fintal-green" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="relative w-full h-1.5 bg-white/10 rounded-full overflow-hidden z-20">
                            <div 
                                className="absolute top-0 left-0 h-full bg-fintal-green rounded-full shadow-[0_0_15px_rgba(0,209,60,0.8)] transition-all duration-1000 ease-in-out"
                                style={{ width: `${(currentScreen + 1) * 25}%` }}
                            ></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Support;
