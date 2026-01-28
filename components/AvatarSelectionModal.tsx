
import React, { useEffect } from 'react';
import { X, Check, Camera, Sparkles } from 'lucide-react';
import anime from 'animejs';

interface AvatarSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (avatarUrl: string) => void;
  currentAvatar: string;
}

const avatarOptions = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
  'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=250',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Emiliano',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Sofia',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Luna',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Milo',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Zoe',
];

const AvatarSelectionModal: React.FC<AvatarSelectionModalProps> = ({ isOpen, onClose, onSelect, currentAvatar }) => {
  useEffect(() => {
    if (isOpen) {
      anime({
        targets: '.avatar-option',
        scale: [0.8, 1],
        opacity: [0, 1],
        delay: anime.stagger(40),
        easing: 'easeOutBack',
        duration: 500
      });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-[#0A0E1A]/60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-2xl rounded-[56px] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.4)] overflow-hidden relative border border-gray-100 animate-in zoom-in-95 duration-300">
        
        {/* Header */}
        <div className="p-10 border-b border-gray-50 flex items-center justify-between bg-white relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-fintal-green/10 rounded-2xl flex items-center justify-center text-fintal-green">
              <Camera size={24} />
            </div>
            <div>
              <h3 className="text-2xl font-black text-[#0A0E1A] tracking-tight">Cambiar Imagen</h3>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Personaliza tu identidad en FINTAL</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-12 h-12 flex items-center justify-center bg-gray-50 rounded-full hover:bg-gray-100 transition-colors text-gray-400"
          >
            <X size={24} />
          </button>
        </div>

        {/* Avatar Grid */}
        <div className="p-10 max-h-[60vh] overflow-y-auto custom-scrollbar bg-gray-50/50">
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-6">
            {avatarOptions.map((url, i) => {
              const isSelected = url === currentAvatar;
              return (
                <button
                  key={i}
                  onClick={() => onSelect(url)}
                  className={`avatar-option group relative aspect-square rounded-[32px] overflow-hidden border-4 transition-all hover:scale-105 active:scale-95 ${
                    isSelected ? 'border-fintal-green shadow-lg shadow-fintal-green/20' : 'border-white hover:border-fintal-green/30 shadow-sm'
                  }`}
                >
                  <img src={url} className="w-full h-full object-cover" alt={`Avatar ${i}`} />
                  {isSelected && (
                    <div className="absolute inset-0 bg-fintal-green/20 flex items-center justify-center backdrop-blur-[2px]">
                      <div className="w-8 h-8 bg-fintal-green rounded-full flex items-center justify-center text-white shadow-lg">
                        <Check size={18} strokeWidth={4} />
                      </div>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-[10px] font-black text-white uppercase tracking-widest">Elegir</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="p-8 bg-white border-t border-gray-50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="text-fintal-green w-4 h-4" />
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Nuevos avatares cada temporada</span>
          </div>
          <button 
            onClick={onClose}
            className="px-8 py-3 bg-[#0A0E1A] text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg"
          >
            Cerrar Ventana
          </button>
        </div>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #EBFBF0;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #00D13C;
        }
      `}</style>
    </div>
  );
};

export default AvatarSelectionModal;
