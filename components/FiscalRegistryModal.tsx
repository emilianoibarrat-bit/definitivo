
import React from 'react';
import { X, Download, Printer } from 'lucide-react';
import { UserProfile } from '../types';

interface FiscalRegistryModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
}

const FiscalRegistryModal: React.FC<FiscalRegistryModalProps> = ({ isOpen, onClose, user }) => {
  if (!isOpen) return null;

  // Generate some semi-realistic fake IDs based on user name
  const nameInitial = user.name.substring(0, 2).toUpperCase();
  const lastNameInitial = (user.lastName || 'X').substring(0, 2).toUpperCase();
  const fakeBirth = "950101"; // Default fake birth date
  const fakeRFC = `${lastNameInitial}${nameInitial}${fakeBirth}XXX`;
  const fakeCURP = `${lastNameInitial}${nameInitial}${fakeBirth}HDFRXX01`;

  const currentDate = new Date().toLocaleDateString('es-MX', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-[#0A0E1A]/60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-[48px] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.3)] flex flex-col overflow-hidden animate-in zoom-in-95 duration-300">
        {/* Toolbar */}
        <div className="bg-white border-b border-gray-100 p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-fintal-green/10 rounded-xl flex items-center justify-center text-fintal-green">
              <Download size={20} />
            </div>
            <div>
              <h3 className="text-lg font-black text-[#0A0E1A]">Constancia de Situación Fiscal</h3>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Documento Digital Generado</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-3 bg-gray-50 rounded-2xl hover:bg-gray-100 text-gray-400 transition-colors">
              <Printer size={20} />
            </button>
            <button 
              onClick={onClose}
              className="w-12 h-12 flex items-center justify-center bg-[#0A0E1A] text-white rounded-2xl hover:scale-105 transition-all shadow-lg shadow-black/20"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Document Content */}
        <div className="flex-1 overflow-y-auto p-12 bg-gray-50/50">
          <div className="bg-white w-full aspect-[1/1.414] shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-gray-200 p-12 mx-auto max-w-3xl flex flex-col font-serif">
            
            {/* SAT Header */}
            <div className="flex justify-between items-start mb-8 pb-8 border-b-2 border-gray-100">
              <div className="flex items-center gap-6">
                <div className="flex flex-col">
                  <span className="text-xl font-bold text-[#444] tracking-tighter">SHCP</span>
                  <span className="text-[7px] text-gray-400 uppercase font-sans">Secretaría de Hacienda y Crédito Público</span>
                </div>
                <div className="w-px h-10 bg-gray-200"></div>
                <div className="flex items-center gap-2">
                  <div className="grid grid-cols-2 gap-0.5">
                    <div className="w-1.5 h-1.5 bg-[#004481]"></div>
                    <div className="w-1.5 h-1.5 bg-[#004481]"></div>
                    <div className="w-1.5 h-1.5 bg-[#004481]"></div>
                    <div className="w-1.5 h-1.5 bg-[#004481]"></div>
                  </div>
                  <span className="text-2xl font-black text-[#0A0E1A] font-sans">SAT</span>
                </div>
              </div>
              <div className="text-right font-sans">
                <p className="text-[8px] font-black uppercase text-gray-400 mb-1">Cédula de Identificación Fiscal</p>
                <div className="w-32 h-1 bg-gray-100 rounded-full ml-auto"></div>
              </div>
            </div>

            {/* Document Title */}
            <div className="text-center mb-12">
              <div className="inline-block border-2 border-[#0A0E1A] px-10 py-3 bg-gray-50 mb-4">
                <h2 className="text-xl font-bold tracking-[0.2em] text-[#0A0E1A] uppercase font-sans">Constancia de Situación Fiscal</h2>
              </div>
              <p className="text-[10px] text-gray-500 font-sans uppercase font-bold tracking-widest">Lugar y Fecha de Emisión: CIUDAD DE MÉXICO, {currentDate.toUpperCase()}</p>
            </div>

            {/* Main Body */}
            <div className="flex gap-12 mb-12">
              {/* QR and Barcode Side */}
              <div className="w-1/3 flex flex-col items-center">
                <div className="w-40 h-40 border-2 border-gray-100 p-2 mb-6">
                  {/* Fake QR Code */}
                  <div className="w-full h-full bg-gray-50 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 grid grid-cols-8 gap-1 opacity-20">
                        {Array.from({length: 64}).map((_, i) => (
                            <div key={i} className={`w-full h-full ${Math.random() > 0.5 ? 'bg-black' : 'bg-transparent'}`}></div>
                        ))}
                    </div>
                    <span className="text-[8px] font-bold text-gray-300 z-10 font-sans">QR VALIDATION</span>
                  </div>
                </div>
                <div className="w-full flex flex-col items-center gap-2">
                    <div className="flex gap-0.5 h-8 w-full items-end justify-center">
                        {Array.from({length: 30}).map((_, i) => (
                            <div key={i} className="bg-black" style={{ width: Math.random() > 0.3 ? '1px' : '2px', height: `${Math.random() * 60 + 40}%` }}></div>
                        ))}
                    </div>
                    <p className="text-[8px] font-black font-sans">{fakeRFC}</p>
                </div>
              </div>

              {/* Data Table */}
              <div className="flex-1 font-sans">
                <div className="border-2 border-gray-200">
                    <div className="bg-gray-100 p-2 border-b-2 border-gray-200">
                        <p className="text-[9px] font-black uppercase text-gray-600">Datos de Identificación del Contribuyente</p>
                    </div>
                    
                    <div className="flex border-b border-gray-200">
                        <div className="w-1/3 p-2 bg-gray-50 border-r border-gray-200"><p className="text-[8px] font-bold text-gray-500 uppercase">RFC:</p></div>
                        <div className="flex-1 p-2"><p className="text-[10px] font-black text-[#0A0E1A]">{fakeRFC}</p></div>
                    </div>
                    
                    <div className="flex border-b border-gray-200">
                        <div className="w-1/3 p-2 bg-gray-50 border-r border-gray-200"><p className="text-[8px] font-bold text-gray-500 uppercase">CURP:</p></div>
                        <div className="flex-1 p-2"><p className="text-[10px] font-black text-[#0A0E1A]">{fakeCURP}</p></div>
                    </div>

                    <div className="flex border-b border-gray-200">
                        <div className="w-1/3 p-2 bg-gray-50 border-r border-gray-200"><p className="text-[8px] font-bold text-gray-500 uppercase">Nombre(s):</p></div>
                        <div className="flex-1 p-2"><p className="text-[10px] font-black text-[#0A0E1A] uppercase">{user.name}</p></div>
                    </div>

                    <div className="flex border-b border-gray-200">
                        <div className="w-1/3 p-2 bg-gray-50 border-r border-gray-200"><p className="text-[8px] font-bold text-gray-500 uppercase">Primer Apellido:</p></div>
                        <div className="flex-1 p-2"><p className="text-[10px] font-black text-[#0A0E1A] uppercase">{user.lastName || 'NO REGISTRADO'}</p></div>
                    </div>

                    <div className="flex border-b border-gray-200">
                        <div className="w-1/3 p-2 bg-gray-50 border-r border-gray-200"><p className="text-[8px] font-bold text-gray-500 uppercase">Correo:</p></div>
                        <div className="flex-1 p-2"><p className="text-[10px] font-black text-[#0A0E1A]">{user.email}</p></div>
                    </div>

                    <div className="flex">
                        <div className="w-1/3 p-2 bg-gray-50 border-r border-gray-200"><p className="text-[8px] font-bold text-gray-500 uppercase">Celular:</p></div>
                        <div className="flex-1 p-2"><p className="text-[10px] font-black text-[#0A0E1A]">{user.phone}</p></div>
                    </div>
                </div>
              </div>
            </div>

            {/* Verification Footer */}
            <div className="mt-auto pt-10 border-t-2 border-gray-100 font-sans">
              <div className="flex justify-between items-end">
                <div className="max-w-xs">
                    <p className="text-[7px] text-gray-400 leading-tight">
                        La autenticidad de este documento puede ser verificada mediante el código QR que se encuentra en la parte superior izquierda. 
                        Este documento es para fines educativos en la plataforma FINTAL.
                    </p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="w-24 h-px bg-gray-300 mb-2"></div>
                    <p className="text-[7px] font-black text-gray-400 uppercase">Sello Digital SAT</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-8 bg-gray-50 flex justify-center gap-4">
          <button 
            onClick={() => {
                alert("Descargando PDF simulado...");
            }}
            className="flex items-center gap-3 bg-fintal-green text-white px-10 py-4 rounded-2xl font-black text-[12px] uppercase tracking-widest shadow-xl shadow-fintal-green/20 hover:scale-105 transition-all"
          >
            <Download size={18} /> Descargar PDF
          </button>
        </div>
      </div>
    </div>
  );
};

export default FiscalRegistryModal;
