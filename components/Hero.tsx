
import React, { useEffect, useRef, useState, useMemo } from 'react';
import anime from 'animejs';

interface HeroProps {
    onStart: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStart }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Pool de frases financieras dinámicas
  const phrases = useMemo(() => [
    {
      title: "Domina tu Riqueza Juntos",
      quote: "La mejor inversión es la que haces con información, comunidad y tecnología."
    },
    {
      title: "Tu Libertad Comienza Hoy",
      quote: "No se trata de cuánto dinero ganas, sino de cuánto dinero guardas y cuánto trabaja para ti."
    },
    {
      title: "Inversión Inteligente",
      quote: "El interés compuesto es la octava maravilla del mundo. Quien lo entiende, lo gana; quien no, lo paga."
    },
    {
      title: "Futuro Sin Límites",
      quote: "Regla número 1: Nunca pierdas dinero. Regla número 2: Nunca olvides la regla número 1."
    },
    {
      title: "Patrimonio con Propósito",
      quote: "Cuida de los pequeños gastos; un pequeño agujero puede hundir un gran barco."
    }
  ], []);

  // Seleccionar una frase aleatoria al montar el componente
  const selectedPhrase = useMemo(() => {
    return phrases[Math.floor(Math.random() * phrases.length)];
  }, [phrases]);

  useEffect(() => {
    anime({
      targets: '.hero-reveal',
      translateY: [40, 0],
      opacity: [0, 1],
      delay: anime.stagger(150),
      easing: 'easeOutExpo',
      duration: 1200
    });
  }, []);

  return (
    <section ref={containerRef} className="relative pt-32 sm:pt-40 pb-24 sm:pb-32 px-6 flex flex-col items-center text-center overflow-hidden bg-white">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-40">
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-fintal-green/5 rounded-full blur-[140px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-fintal-green/5 rounded-full blur-[120px]"></div>
      </div>

      <div className="hero-reveal inline-block px-5 py-2 mb-10 rounded-full border border-fintal-green/15 bg-fintal-green/5 text-fintal-green text-[11px] font-bold uppercase tracking-[0.25em] cursor-pointer" onClick={onStart}>
        Financial Ecosystem México
      </div>

      <h1 className="hero-reveal text-4xl sm:text-6xl md:text-9xl font-black text-[#0A0E1A] leading-[0.95] mb-10 tracking-tighter max-w-5xl cursor-default">
        {selectedPhrase.title.split(' ').map((word, i) => (
          <React.Fragment key={i}>
            {word === 'Juntos' || word === 'Hoy' || word === 'Límites' || word === 'Propósito' ? (
              <span className="text-fintal-green italic">{word}</span>
            ) : word}
            {i !== selectedPhrase.title.split(' ').length - 1 ? ' ' : ''}
            {i === 1 && <br className="hidden md:block" />}
          </React.Fragment>
        ))}
      </h1>

      <p className="hero-reveal text-gray-500 italic text-base sm:text-xl md:text-2xl max-w-3xl mb-12 sm:mb-14 leading-relaxed opacity-80 cursor-default">
        "{selectedPhrase.quote}"
      </p>

      <div className="hero-reveal flex flex-col sm:flex-row items-center gap-5 z-10">
        <button 
            onClick={onStart}
            className="group bg-fintal-green text-white px-10 py-5 rounded-2xl flex items-center gap-3 font-bold text-lg transition-all hover:scale-105 shadow-[0_15px_45px_-12px_rgba(0,209,60,0.6)]"
        >
          Empezar Ahora
          <svg className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
        <button 
            onClick={onStart}
            className="bg-white text-[#0A0E1A] px-10 py-5 rounded-2xl font-bold text-lg border border-gray-100 shadow-sm hover:shadow-md transition-all hover:bg-gray-50"
        >
          Explorar Expertos
        </button>
      </div>
    </section>
  );
};

export default Hero;
