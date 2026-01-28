
import React, { useState, useEffect } from 'react';
import { X, Sparkles, Briefcase, GraduationCap, User, CheckCircle2, Loader2, DollarSign } from 'lucide-react';
import anime from 'animejs';

interface BecomeAdvisorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (advisorData: { name: string, work: string, experience: string, price: string }) => void;
  userName: string;
}

const BecomeAdvisorModal: React.FC<BecomeAdvisorModalProps> = ({ isOpen, onClose, onSuccess, userName }) => {
  const [formData, setFormData] = useState({
    name: userName,
    experience: '',
    work: '',
    price: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setFormData(prev => ({ ...prev, name: userName }));
      setIsSuccess(false);
      anime({
        targets: '.advisor-modal-content',
        scale: [0.9, 1],
        opacity: [0, 1],
        easing: 'easeOutBack',
        duration: 500
      });
    }
  }, [isOpen, userName]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.experience || !formData.work || !formData.price) {
      alert("Por favor completa todos los campos para tu postulación.");
      return;
    }

    setIsSubmitting(true);
    // Simular proceso de validación por IA
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        onSuccess(formData);
        onClose();
      }, 2000);
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[250] flex items-center justify-center p-4 bg-[#0A0E1A]/60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="advisor-modal-content bg-white w-full max-w-xl rounded-[56px] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.4)] overflow-hidden relative border border-gray-100">
        
        {/* Decorative Background */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-fintal-green/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

        {/* Header */}
        <div className="p-10 border-b border-gray-50 flex items-center justify-between relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-fintal-green/10 rounded-2xl flex items-center justify-center text-fintal-green">
              <Sparkles size={24} fill="currentColor" />
            </div>
            <div>
              <h3 className="text-2xl font-black text-[#0A0E1A] tracking-tight">Postularse como Asesor</h3>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Únete al marketplace de expertos FINTAL</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-12 h-12 flex items-center justify-center bg-gray-50 rounded-full hover:bg-gray-100 transition-colors text-gray-400"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-10 relative z-10">
          {isSuccess ? (
            <div className="py-12 flex flex-col items-center text-center animate-in zoom-in-95 duration-500">
              <div className="w-24 h-24 bg-fintal-green rounded-full flex items-center justify-center text-white mb-8 shadow-2xl shadow-fintal-green/30">
                <CheckCircle2 size={48} strokeWidth={3} />
              </div>
              <h4 className="text-3xl font-black text-[#0A0E1A] mb-4">¡Postulación Recibida!</h4>
              <p className="text-gray-400 font-medium max-w-sm">
                Nuestro equipo (e IA) revisará tu perfil. Aparecerás en la sección "Explorar" en breve.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">
                  <User size={12} /> Nombre Completo
                </label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-gray-50 border-2 border-transparent rounded-[24px] px-8 py-4 font-bold text-[#0A0E1A] text-lg focus:bg-white focus:border-fintal-green/20 transition-all outline-none"
                  placeholder="Tu nombre profesional"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">
                    <Briefcase size={12} /> Trabajo Actual
                  </label>
                  <input 
                    type="text" 
                    value={formData.work}
                    onChange={(e) => setFormData({...formData, work: e.target.value})}
                    className="w-full bg-gray-50 border-2 border-transparent rounded-[24px] px-8 py-4 font-bold text-[#0A0E1A] text-md focus:bg-white focus:border-fintal-green/20 transition-all outline-none"
                    placeholder="Ej: CPA, Coach..."
                  />
                </div>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">
                    <DollarSign size={12} /> Monto/Hora
                  </label>
                  <div className="relative">
                    <span className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300 font-black">$</span>
                    <input 
                      type="number" 
                      value={formData.price}
                      onChange={(e) => setFormData({...formData, price: e.target.value})}
                      className="w-full bg-gray-50 border-2 border-transparent rounded-[24px] pl-10 pr-6 py-4 font-bold text-[#0A0E1A] text-md focus:bg-white focus:border-fintal-green/20 transition-all outline-none"
                      placeholder="Ej: 1500"
                    />
                  </div>
                  <p className="text-[9px] font-black text-fintal-green uppercase tracking-tighter ml-4">(Se te quitará un 10% de comisión)</p>
                </div>
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">
                  <GraduationCap size={12} /> Experiencia & Especialidad
                </label>
                <textarea 
                  value={formData.experience}
                  onChange={(e) => setFormData({...formData, experience: e.target.value})}
                  rows={3}
                  className="w-full bg-gray-50 border-2 border-transparent rounded-[24px] px-8 py-4 font-medium text-[#0A0E1A] text-sm focus:bg-white focus:border-fintal-green/20 transition-all outline-none resize-none"
                  placeholder="Cuéntanos sobre tu trayectoria..."
                />
              </div>

              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#0A0E1A] text-white py-6 rounded-[32px] font-black text-[13px] uppercase tracking-[0.25em] shadow-[0_20px_40px_-10px_rgba(0,0,0,0.3)] hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3"
              >
                {isSubmitting ? (
                  <Loader2 className="animate-spin" size={20} />
                ) : (
                  <>Publicar Perfil Profesional</>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Footer info */}
        <div className="p-8 bg-gray-50/50 flex items-center justify-center gap-3 border-t border-gray-50">
          <CheckCircle2 className="text-fintal-green" size={16} />
          <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Sujeto a verificación de credenciales oficiales</span>
        </div>
      </div>
    </div>
  );
};

export default BecomeAdvisorModal;
