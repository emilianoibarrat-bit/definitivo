
import React, { useState, useEffect, useMemo } from 'react';
import { X, Play, Pause, Volume2, Maximize, Sparkles, ShieldCheck, Zap, ChevronRight, ChevronLeft } from 'lucide-react';

interface TutorialModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TutorialModal: React.FC<TutorialModalProps> = ({ isOpen, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  // Imágenes proporcionadas para el tutorial
  const tutorialSteps = useMemo(() => [
    {
      title: "Panel de Control",
      description: "Visualiza tu patrimonio neto, gastos hormiga y tendencias en tiempo real.",
      image: "https://r.jina.ai/i/9e67176461f3493bbd2a8f89531ca878" // Panel Image
    },
    {
      title: "Comunidad Fintal",
      description: "Interactúa con otros inversionistas y expertos del mercado mexicano.",
      image: "https://r.jina.ai/i/4b67329da75841058223d6a2a5146522" // Comunidad Image
    },
    {
      title: "Explorar Expertos",
      description: "Encuentra y agenda sesiones con asesores financieros certificados.",
      image: "https://r.jina.ai/i/05e2694935474447ba331c5f3e098be2" // Explorar Image
    },
    {
      title: "Gestión de Perfil",
      description: "Vincula tus cuentas bancarias de forma segura con encriptación bancaria.",
      image: "https://r.jina.ai/i/6f905500e95c464b97f0753a8f4c4786" // Perfil Image
    }
  ], []);

  // Calcular qué imagen mostrar basado en el progreso (0-100)
  const currentStepIndex = Math.min(
    Math.floor((progress / 100) * tutorialSteps.length),
    tutorialSteps.length - 1
  );

  const currentStep = tutorialSteps[currentStepIndex];

  useEffect(() => {
    let interval: any;
    if (isOpen && isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => (prev >= 100 ? 0 : prev + 0.2)); // Velocidad ajustada para 25 segundos aprox
      }, 50);
    }
    return () => clearInterval(interval);
  }, [isOpen, isPlaying]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-[#0A0E1A]/90 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="bg-[#0A0E1A] w-full max-w-6xl aspect-video rounded-[48px] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.5)] border border-white/10 overflow-hidden relative flex flex-col animate-in zoom-in-95 duration-500">
        
        {/* Header Overlay */}
        <div className="absolute top-0 left-0 right-0 p-8 flex justify-between items-start z-20 bg-gradient-to-b from-black/80 to-transparent">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-fintal-green rounded-2xl flex items-center justify-center text-white shadow-lg shadow-fintal-green/20">
              <Zap size={24} fill="currentColor" />
            </div>
            <div>
              <h3 className="text-white font-black text-xl tracking-tight">Tour del Ecosistema FINTAL</h3>
              <p className="text-fintal-green text-[10px] font-black uppercase tracking-[0.2em]">Paso {currentStepIndex + 1} de {tutorialSteps.length} • Demostración</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-14 h-14 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-full transition-all text-white backdrop-blur-md border border-white/10"
          >
            <X size={28} />
          </button>
        </div>

        {/* Video Content: Image sequence */}
        <div className="flex-1 relative bg-black overflow-hidden flex items-center justify-center">
          {tutorialSteps.map((step, idx) => (
            <div 
              key={idx}
              className={`absolute inset-0 transition-all duration-1000 ease-in-out flex items-center justify-center ${
                idx === currentStepIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
              }`}
            >
              <img 
                src={step.image} 
                className="w-full h-full object-contain" 
                alt={step.title} 
              />
              
              {/* Overlay de información por paso */}
              <div className="absolute bottom-32 left-12 right-12 z-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
                <div className="max-w-xl bg-black/40 backdrop-blur-xl p-8 rounded-[32px] border border-white/10">
                   <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-fintal-green/20 rounded-full mb-4 border border-fintal-green/30">
                      <Sparkles size={14} className="text-fintal-green" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-white">Sección Activa</span>
                   </div>
                   <h4 className="text-4xl font-black text-white mb-2 tracking-tighter">{step.title}</h4>
                   <p className="text-white/70 font-medium text-lg">{step.description}</p>
                </div>
              </div>
            </div>
          ))}

          {/* Indicadores de navegación lateral visuales (informativos) */}
          <div className="absolute inset-y-0 left-8 flex items-center z-10 opacity-30">
            <ChevronLeft size={48} className="text-white" />
          </div>
          <div className="absolute inset-y-0 right-8 flex items-center z-10 opacity-30">
            <ChevronRight size={48} className="text-white" />
          </div>
        </div>

        {/* Video Controls Bar */}
        <div className="bg-black/60 backdrop-blur-2xl p-8 border-t border-white/5 z-20">
          <div className="flex items-center gap-8 mb-6">
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="text-white hover:text-fintal-green transition-colors"
            >
              {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" />}
            </button>
            
            <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden relative group cursor-pointer">
              <div 
                className="absolute top-0 left-0 h-full bg-fintal-green shadow-[0_0_15px_rgba(0,209,60,0.8)] transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
              <div 
                className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ left: `${progress}%` }}
              ></div>
            </div>

            <div className="flex items-center gap-4 text-white/40 font-black text-[10px] tracking-widest">
                <span>00:{(progress * 0.3).toFixed(0).padStart(2, '0')}</span>
                <span>/</span>
                <span>00:30</span>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex gap-4">
                <button className="p-2 text-white/60 hover:text-white transition-colors"><Volume2 size={20}/></button>
                <button className="p-2 text-white/60 hover:text-white transition-colors"><Maximize size={20}/></button>
            </div>
            <div className="flex items-center gap-6">
                <div className="flex gap-2">
                  {tutorialSteps.map((_, i) => (
                    <div 
                      key={i} 
                      className={`h-1.5 rounded-full transition-all duration-500 ${
                        i === currentStepIndex ? 'w-8 bg-fintal-green' : 'w-2 bg-white/20'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2 ml-4">
                    <ShieldCheck className="text-fintal-green w-4 h-4" />
                    <span className="text-[10px] font-black uppercase text-white/40 tracking-widest">Contenido Encriptado</span>
                </div>
                <button 
                  onClick={onClose}
                  className="bg-fintal-green text-white px-8 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:scale-105 transition-all shadow-lg shadow-fintal-green/20"
                >
                  Finalizar Tour
                </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TutorialModal;
