
import React, { useState } from 'react';
import { X, Check } from 'lucide-react';

interface RecordFlowModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: { type: 'ingreso' | 'egreso', amount: number, category: string, concept: string }) => void;
}

const RecordFlowModal: React.FC<RecordFlowModalProps> = ({ isOpen, onClose, onSave }) => {
  const [type, setType] = useState<'egreso' | 'ingreso'>('egreso');
  const [amount, setAmount] = useState<string>('0.00');
  const [category, setCategory] = useState('General');
  const [concept, setConcept] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    const numAmount = parseFloat(amount);
    if (numAmount <= 0 || !concept.trim()) {
        alert("Por favor introduce un monto y un concepto válido.");
        return;
    }
    
    setIsSaving(true);
    // Simulate API call and Sync
    setTimeout(() => {
      onSave({
        type,
        amount: numAmount,
        category,
        concept: concept.trim()
      });
      setIsSaving(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
        // Reset form
        setAmount('0.00');
        setConcept('');
        setType('egreso');
      }, 1500);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-[#0A0E1A]/40 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-[500px] rounded-[32px] sm:rounded-[56px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.25)] p-6 sm:p-12 relative animate-in zoom-in-95 duration-300">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-8 sm:right-8 w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center bg-gray-50 rounded-full hover:bg-gray-100 transition-all text-gray-400 hover:text-gray-600"
        >
          <X size={24} />
        </button>

        {/* Header */}
        <div className="mb-8 sm:mb-12 pr-0 sm:pr-12">
          <h2 className="text-3xl sm:text-[40px] font-black text-[#0A0E1A] leading-tight mb-2 tracking-tight">Registrar Flujo</h2>
          <p className="text-gray-400 font-medium text-base sm:text-lg leading-tight">
            Tu IA detectará automáticamente si es un Gasto Hormiga al repetirse 4 veces.
          </p>
        </div>

        {/* Toggle EGRESO / INGRESO */}
        <div className="bg-[#F4F7F9] p-2 rounded-[32px] flex mb-12 relative h-20">
          <div 
            className={`absolute top-2 bottom-2 w-[calc(50%-8px)] rounded-[24px] shadow-lg transition-all duration-500 ease-out ${
              type === 'egreso' 
                ? 'translate-x-0 bg-[#FF5F5F] shadow-[#FF5F5F]/30' 
                : 'translate-x-[calc(100%+8px)] bg-fintal-green shadow-fintal-green/30'
            }`}
          />
          <button 
            onClick={() => setType('egreso')}
            className={`relative flex-1 text-[11px] font-black uppercase tracking-[0.25em] transition-all duration-300 ${type === 'egreso' ? 'text-white' : 'text-gray-400'}`}
          >
            EGRESO
          </button>
          <button 
            onClick={() => setType('ingreso')}
            className={`relative flex-1 text-[11px] font-black uppercase tracking-[0.25em] transition-all duration-300 ${type === 'ingreso' ? 'text-white' : 'text-gray-400'}`}
          >
            INGRESO
          </button>
        </div>

        {/* Inputs Grid */}
        <div className="grid grid-cols-2 gap-6 mb-8">
          <div className="space-y-3">
            <label className="text-[10px] font-black text-gray-300 uppercase tracking-widest ml-4">MONTO (MXN)</label>
            <div className="relative">
               <span className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 text-2xl font-black">$</span>
               <input 
                  type="number"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full bg-[#F4F7F9] border-2 border-transparent focus:border-fintal-green/30 focus:bg-white rounded-[28px] pl-12 pr-8 py-6 text-[#0A0E1A] font-black text-2xl transition-all outline-none"
               />
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-[10px] font-black text-gray-300 uppercase tracking-widest ml-4">CATEGORÍA</label>
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-[#F4F7F9] border-2 border-transparent focus:border-fintal-green/30 focus:bg-white rounded-[28px] px-8 py-6 text-[#0A0E1A] font-black text-xl transition-all outline-none appearance-none cursor-pointer"
            >
              <option value="General">General</option>
              <option value="Alimentos">Alimentos</option>
              <option value="Transporte">Transporte</option>
              <option value="Ocio">Ocio</option>
              <option value="Suscripciones">Suscripciones</option>
            </select>
          </div>
        </div>

        {/* Concept Input */}
        <div className="space-y-3 mb-12">
          <label className="text-[10px] font-black text-gray-300 uppercase tracking-widest ml-4">CONCEPTO (EJ: CAFÉ, OXXO, TAXI)</label>
          <input 
            type="text"
            value={concept}
            onChange={(e) => setConcept(e.target.value)}
            placeholder="Introduce el nombre del comercio..."
            className="w-full bg-[#F4F7F9] border-2 border-transparent focus:border-fintal-green/30 focus:bg-white rounded-[32px] px-8 py-8 text-[#0A0E1A] font-bold text-lg transition-all outline-none placeholder:text-gray-300"
          />
        </div>

        {/* Submit Button */}
        <button 
          onClick={handleSave}
          disabled={isSaving || isSuccess}
          className={`w-full py-8 rounded-[36px] font-black text-[13px] uppercase tracking-[0.25em] transition-all shadow-2xl flex items-center justify-center gap-3 active:scale-95 ${
            isSuccess 
              ? 'bg-fintal-green text-white shadow-fintal-green/40' 
              : 'bg-[#0A0E1A] text-white shadow-black/30 hover:bg-[#1a1f2e]'
          }`}
        >
          {isSaving ? (
            <div className="w-6 h-6 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
          ) : isSuccess ? (
            <>
              <Check size={20} /> REGISTRO EXITOSO
            </>
          ) : (
            'GUARDAR REGISTRO FINANCIERO'
          )}
        </button>
      </div>
    </div>
  );
};

export default RecordFlowModal;
