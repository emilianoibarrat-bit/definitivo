
import React, { useEffect, useState } from 'react';
import { X, Send, Video, Calendar, Clock, DollarSign, CheckCircle2 } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  expert: {
    name: string;
    image: string;
    price: string;
    role: string;
  } | null;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, expert }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => setIsVisible(true), 100);
    } else {
      setIsVisible(false);
      setShowConfirmation(false);
    }
  }, [isOpen]);

  if (!isOpen || !expert) return null;

  // Generate dynamic meeting info
  const meetingDate = new Date();
  meetingDate.setDate(meetingDate.getDate() + 2);
  const dateStr = meetingDate.toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' });
  const timeStr = "11:00 AM (CST)";
  const zoomLink = `https://zoom.us/j/fintal-${expert.name.toLowerCase().replace(/\s+/g, '-')}`;

  const predefinedMessage = `¡Hola! He recibido tu solicitud. He agendado nuestra sesión de consultoría estratégica para el ${dateStr} a las ${timeStr}. El costo de la sesión es de ${expert.price} MXN. Nos conectaremos vía Zoom en el siguiente enlace: ${zoomLink}. ¡Nos vemos pronto para potenciar tus finanzas!`;

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-end p-6 bg-[#0A0E1A]/40 backdrop-blur-sm animate-in fade-in duration-300">
      <div 
        className={`bg-white w-full max-w-[450px] h-[90vh] rounded-[48px] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.3)] flex flex-col overflow-hidden transition-all duration-500 ease-out transform ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}
      >
        {/* Chat Header */}
        <div className="p-8 border-b border-gray-50 flex items-center justify-between bg-white sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img src={expert.image} className="w-14 h-14 rounded-full object-cover border-2 border-fintal-green" alt={expert.name} />
              <div className="absolute bottom-0 right-0 w-4 h-4 bg-fintal-green border-2 border-white rounded-full"></div>
            </div>
            <div>
              <h3 className="text-xl font-black text-[#0A0E1A] leading-none mb-1">{expert.name}</h3>
              <p className="text-[10px] font-black text-fintal-green uppercase tracking-widest">{expert.role}</p>
            </div>
          </div>
          <button onClick={onClose} className="w-12 h-12 flex items-center justify-center bg-gray-50 rounded-full hover:bg-gray-100 transition-colors">
            <X size={20} className="text-gray-400" />
          </button>
        </div>

        {/* Chat Messages Area */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8 bg-[#F9FAFB]/50">
          {/* Expert Message */}
          <div className="flex gap-4 animate-in slide-in-from-bottom-4 duration-500 delay-300">
            <img src={expert.image} className="w-10 h-10 rounded-full object-cover shadow-sm self-end" />
            <div className="flex-1">
              <div className="bg-white p-6 rounded-[32px] rounded-bl-none shadow-sm border border-gray-100">
                <p className="text-sm font-medium text-gray-700 leading-relaxed">
                  {predefinedMessage}
                </p>
              </div>
              <span className="text-[9px] font-black text-gray-300 uppercase tracking-widest mt-2 block ml-1">Recibido hace 1 min</span>
            </div>
          </div>

          {/* Meeting Summary Card */}
          <div className="bg-[#0A0E1A] rounded-[32px] p-6 text-white shadow-2xl animate-in slide-in-from-bottom-6 duration-700 delay-500">
            <div className="flex items-center gap-3 mb-6">
              <Video className="text-fintal-green" size={20} />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-fintal-green">Confirmación de Cita</span>
            </div>
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4">
                <Calendar size={18} className="text-gray-500" />
                <span className="text-sm font-bold">{dateStr}</span>
              </div>
              <div className="flex items-center gap-4">
                <Clock size={18} className="text-gray-500" />
                <span className="text-sm font-bold">{timeStr}</span>
              </div>
              <div className="flex items-center gap-4">
                <DollarSign size={18} className="text-gray-500" />
                <span className="text-sm font-bold">{expert.price} MXN</span>
              </div>
            </div>
            <a 
              href={zoomLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="block w-full bg-white text-[#0A0E1A] py-4 rounded-2xl text-center text-[11px] font-black uppercase tracking-widest hover:bg-fintal-green hover:text-white transition-all"
            >
              Unirse a Zoom
            </a>
          </div>
        </div>

        {/* Chat Input Bar */}
        <div className="p-8 bg-white border-t border-gray-50">
          <div className="flex gap-4 items-center">
            <div className="flex-1 bg-gray-50 rounded-full px-6 py-4 flex items-center border border-gray-100 focus-within:bg-white focus-within:ring-2 focus-within:ring-fintal-green/20 transition-all">
              <input 
                type="text" 
                placeholder="Escribe un mensaje..." 
                className="bg-transparent border-none focus:ring-0 flex-1 text-sm font-medium text-gray-600"
                readOnly
                value="¡Perfecto! Nos vemos en la cita."
              />
            </div>
            <button 
              onClick={() => setShowConfirmation(true)}
              className="w-14 h-14 bg-fintal-green text-white rounded-full flex items-center justify-center shadow-lg shadow-fintal-green/30 hover:scale-105 active:scale-95 transition-all"
            >
              <Send size={20} className="ml-0.5" />
            </button>
          </div>
          <p className="text-center text-[9px] font-black text-gray-300 uppercase tracking-widest mt-4">Respuesta rápida automática activa</p>
        </div>

        {/* Success Overlay */}
        {showConfirmation && (
          <div className="absolute inset-0 bg-white/90 backdrop-blur-md z-20 flex flex-col items-center justify-center p-12 text-center animate-in fade-in duration-300">
            <div className="w-24 h-24 bg-fintal-green/10 rounded-full flex items-center justify-center text-fintal-green mb-8 animate-bounce">
              <CheckCircle2 size={48} />
            </div>
            <h4 className="text-3xl font-black text-[#0A0E1A] mb-4">Cita Agendada</h4>
            <p className="text-gray-500 font-medium mb-10">Hemos enviado la confirmación a tu correo y calendario.</p>
            <button 
              onClick={onClose}
              className="bg-[#0A0E1A] text-white px-10 py-5 rounded-[24px] font-black text-[11px] uppercase tracking-widest shadow-xl"
            >
              Entendido
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingModal;
