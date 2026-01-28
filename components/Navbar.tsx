
import React, { useState } from 'react';

interface NavbarProps {
  onAuth: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onAuth }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-50">
      <div className="flex items-center justify-between px-4 sm:px-6 md:px-8 py-4 md:py-5">
      <div className="flex items-center gap-2.5 cursor-pointer group" onClick={scrollToTop}>
        <div className="w-9 h-9 bg-[#0A0E1A] rounded-lg flex items-center justify-center shadow-lg transition-transform group-hover:scale-105">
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

      <div className="hidden lg:flex items-center gap-10">
        <a href="#" onClick={(e) => { e.preventDefault(); onAuth(); }} className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-500 hover:text-fintal-green transition-colors">Educación</a>
        <a href="#" onClick={(e) => { e.preventDefault(); onAuth(); }} className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-500 hover:text-fintal-green transition-colors">Comunidad</a>
        <a href="#" onClick={(e) => { e.preventDefault(); onAuth(); }} className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400 hover:text-fintal-green transition-colors">Asesores</a>
      </div>

      <div className="flex items-center gap-3 sm:gap-6">
        {/* Mobile menu button */}
        <button
          type="button"
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-2xl border border-gray-100 bg-white/70 hover:bg-white transition"
          aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setIsMobileMenuOpen(v => !v)}
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {isMobileMenuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>

        <button onClick={() => { setIsMobileMenuOpen(false); onAuth(); }} className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#0A0E1A] hover:text-fintal-green transition-colors">Entrar</button>
        <button onClick={() => { setIsMobileMenuOpen(false); onAuth(); }} className="bg-[#0A0E1A] text-white px-4 sm:px-6 md:px-8 py-2.5 sm:py-3 rounded-2xl text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-gray-800 transition-all shadow-xl shadow-black/10">
          Registro
        </button>
      </div>

      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden px-4 sm:px-6 md:px-8 pb-4">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] p-4 flex flex-col gap-3">
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); onAuth(); }}
              className="py-2 px-3 rounded-2xl text-[11px] font-bold uppercase tracking-[0.2em] text-gray-600 hover:bg-gray-50"
            >
              Educación
            </a>
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); onAuth(); }}
              className="py-2 px-3 rounded-2xl text-[11px] font-bold uppercase tracking-[0.2em] text-gray-600 hover:bg-gray-50"
            >
              Comunidad
            </a>
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); onAuth(); }}
              className="py-2 px-3 rounded-2xl text-[11px] font-bold uppercase tracking-[0.2em] text-gray-500 hover:bg-gray-50"
            >
              Asesores
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
