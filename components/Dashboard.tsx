
import React, { useState, useMemo, useEffect, useRef } from 'react';
import anime from 'animejs';
import { 
  Users, 
  Compass, 
  LayoutGrid, 
  User, 
  Download, 
  Sparkles, 
  Plus, 
  TrendingUp, 
  TrendingDown, 
  Wallet,
  Bot,
  Building2,
  CreditCard,
  ArrowUpRight,
  ArrowDownLeft,
  Calendar,
  ShieldCheck,
  PiggyBank,
  Check
} from 'lucide-react';
import Explorar from './Explorar';
import Comunidad from './Comunidad';
import Perfil from './Perfil';
import FiscalRegistryModal from './FiscalRegistryModal';
import RecordFlowModal from './RecordFlowModal';
import { UserProfile, Expert } from '../types';

interface Transaction {
  id: number;
  type: 'ingreso' | 'egreso';
  amount: number;
  category: string;
  concept: string;
  date: Date;
}

interface Account {
  id: string;
  name: string;
  color: string;
  balance: number;
  type: 'bank' | 'card';
  logo?: string;
}

interface DashboardProps {
  user: UserProfile;
  onUpdateUser: (updatedUser: UserProfile) => void;
  onOpenAI: () => void;
  onHome: () => void;
}

const initialExperts: Expert[] = [
    {
        id: 1,
        name: "Alejandra Rossi",
        role: "CPA CERTIFICADA",
        description: "Estratega fiscal para freelancers. Te ayudo a optimizar tus declaraciones y maximizar tus retornos legales.",
        rating: 4.9,
        reviews: 124,
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
        tags: ["#SAT", "#TAXES"],
        price: "1,200"
    },
    {
        id: 2,
        name: "Carlos Méndez",
        role: "ANALISTA AMIB L3",
        description: "Especialista en portafolios de inversión de alto rendimiento. Enfoque en ETFs y acciones internacionales.",
        rating: 5,
        reviews: 42,
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200",
        tags: ["#INVERSIONES", "#ETFS"],
        price: "2,500"
    },
    {
        id: 3,
        name: "Elena Vázquez",
        role: "RETIRO & PENSIONES",
        description: "Planificadora financiera enfocada en retiro joven. Estrategias de PPR e interés compuesto a largo plazo.",
        rating: 4.8,
        reviews: 89,
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
        tags: ["#PPR", "#RETIRO"],
        price: "1,500"
    },
    {
        id: 4,
        name: "Sofía Macías",
        role: "CULTURA FINANCIERA",
        description: "Referente en finanzas personales. Te enseño a dominar el presupuesto y la psicología del dinero desde cero.",
        rating: 5.0,
        reviews: 1450,
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200",
        tags: ["#PRESUPUESTO", "#LIBROS"],
        price: "3,500"
    },
    {
        id: 5,
        name: "Héctor Sosa",
        role: "INVERSIÓN PASIVA",
        description: "Especialista en Crowdfunding y modelos de inversión pasiva en México. Diversificación inteligente sin complicaciones.",
        rating: 4.9,
        reviews: 320,
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
        tags: ["#PASIVO", "#CROWDFUNDING"],
        price: "2,200"
    },
    {
        id: 6,
        name: "Dra. Lorena Ruíz",
        role: "LEGAL & FINTECH",
        description: "Asesoría legal-financiera para la constitución de empresas y protección de propiedad intelectual en el ecosistema Fintech.",
        rating: 4.8,
        reviews: 64,
        image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=200",
        tags: ["#LEGALTECH", "#PYMES"],
        price: "2,800"
    },
    {
        id: 7,
        name: "Marco Polo",
        role: "ANALISTA DE FIBRAS",
        description: "Análisis profundo de fideicomisos de bienes raíces. Construcción de rentas mensuales a través de la bolsa mexicana.",
        rating: 4.7,
        reviews: 95,
        image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=200",
        tags: ["#FIBRAS", "#INMUEBLES"],
        price: "1,900"
    },
    {
        id: 8,
        name: "Mónica Silva",
        role: "ESTRATEGA PATRIMONIAL",
        description: "Experta en blindaje patrimonial para familias y análisis de seguros de inversión con beneficios fiscales.",
        rating: 4.9,
        reviews: 210,
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
        tags: ["#SEGUROS", "#PROTECCIÓN"],
        price: "2,000"
    },
    {
        id: 9,
        name: "Javier López",
        role: "COACH DE DEUDA",
        description: "Te ayudo a salir de deudas de tarjetas de crédito y mejorar tu Score en el Buró de Crédito rápidamente.",
        rating: 5,
        reviews: 33,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
        tags: ["#CRÉDITOS", "#BURÓ"],
        price: "800"
    },
    {
        id: 10,
        name: "Ricardo Ruiz",
        role: "CRYPTO ESTRATEGA",
        description: "Asesoría en activos digitales, seguridad de carteras frías y estrategias de Yield Farming para perfiles arriesgados.",
        rating: 4.7,
        reviews: 156,
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200",
        tags: ["#BITCOIN", "#WEB3"],
        price: "1,800"
    }
];

const LogoWithFallback: React.FC<{ src: string; alt: string; color: string; type: 'bank' | 'card' }> = ({ src, alt, color, type }) => {
  const [error, setError] = useState(false);
  if (error || !src) {
    return (
      <div className="w-full h-full flex items-center justify-center" style={{ color }}>
        {type === 'bank' ? <Building2 size={24} /> : <CreditCard size={24} />}
      </div>
    );
  }
  return <img src={src} alt={alt} className="w-full h-full object-contain" onError={() => setError(true)} />;
};

const Dashboard: React.FC<DashboardProps> = ({ user, onUpdateUser, onOpenAI, onHome }) => {
  const [activeView, setActiveView] = useState<'panel' | 'explorar' | 'comunidad' | 'perfil'>('panel');
  const [isRegistryOpen, setIsRegistryOpen] = useState(false);
  const [isFlowModalOpen, setIsFlowModalOpen] = useState(false);
  const [hoveredPoint, setHoveredPoint] = useState<{ x: number, y: number, val: number, label: string, color: string } | null>(null);

  const [expertsList, setExpertsList] = useState<Expert[]>(initialExperts);

  const [accounts, setAccounts] = useState<Account[]>([
    { id: 'bbva-1', name: 'BBVA México', color: '#004481', balance: 45230.50, type: 'bank', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Logo_BBVA.svg/512px-Logo_BBVA.svg.png' },
    { id: 'nu-1', name: 'Nu México', color: '#820AD1', balance: 12400.00, type: 'card', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Nu_logo.svg/512px-Nu_logo.svg.png' },
    { id: 'santander-1', name: 'Santander', color: '#EC0000', balance: 2150.20, type: 'bank', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Santander_Logotipo.svg/512px-Santander_Logotipo.svg.png' }
  ]);

  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: 1, type: 'egreso', amount: 55, category: 'Alimentos', concept: 'Café', date: new Date() },
    { id: 2, type: 'egreso', amount: 55, category: 'Alimentos', concept: 'Café', date: new Date() },
    { id: 3, type: 'egreso', amount: 55, category: 'Alimentos', concept: 'Café', date: new Date() },
    { id: 4, type: 'egreso', amount: 55, category: 'Alimentos', concept: 'Café', date: new Date() },
    { id: 5, type: 'egreso', amount: 55, category: 'Alimentos', concept: 'Café', date: new Date() },
  ]);

  useEffect(() => {
    anime({
      targets: '.stat-card',
      scale: [0.95, 1],
      opacity: [0, 1],
      delay: anime.stagger(100),
      easing: 'easeOutExpo',
      duration: 800
    });
  }, [activeView]);

  const handleAddTransaction = (newTx: Omit<Transaction, 'id' | 'date'>) => {
    const tx: Transaction = { ...newTx, id: Date.now(), date: new Date() };
    setTransactions(prev => [tx, ...prev]);
  };

  const handleAddAccount = (newAcc: Account) => {
    setAccounts(prev => [newAcc, ...prev]);
  };

  const handleAddAdvisor = (advisorData: { name: string, work: string, experience: string, price: string }) => {
    const newExpert: Expert = {
      id: Date.now(),
      name: advisorData.name,
      role: advisorData.work.toUpperCase(),
      description: advisorData.experience,
      rating: 5.0,
      reviews: 0,
      image: user.avatar,
      tags: ["#NUEVO", "#FINTAL_PRO"],
      price: advisorData.price
    };
    
    setExpertsList(prev => [newExpert, ...prev]);
    setActiveView('explorar');
    
    // Scroll a tope para ver el marketplace
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const stats = useMemo(() => {
    const baseCapital = accounts.reduce((acc, curr) => acc + curr.balance, 0);
    const currentIngresos = transactions.filter(t => t.type === 'ingreso').reduce((acc, t) => acc + t.amount, 0);
    const currentEgresos = transactions.filter(t => t.type === 'egreso').reduce((acc, t) => acc + t.amount, 0);
    
    const totalIngresos = currentIngresos + 25000;
    const totalEgresos = currentEgresos + 5000;

    const getY = (val: number) => 200 - Math.min((val / 50000) * 150 + 20, 180);
    
    // Cálculos para gasto hormiga
    const counts: Record<string, { count: number, total: number }> = {};
    transactions.filter(t => t.type === 'egreso').forEach(t => {
      const concept = t.concept.toLowerCase().trim();
      if (!counts[concept]) counts[concept] = { count: 0, total: 0 };
      counts[concept].count += 1;
      counts[concept].total += t.amount;
    });

    let topHormiga = { concept: 'Ninguno', total: 0, count: 0 };
    Object.entries(counts).forEach(([concept, data]) => {
      if (data.total > topHormiga.total) {
        topHormiga = { concept: concept.charAt(0).toUpperCase() + concept.slice(1), total: data.total, count: data.count };
      }
    });

    return {
      capital: baseCapital + currentIngresos - currentEgresos,
      ingresos: totalIngresos,
      egresos: totalEgresos,
      hormiga: topHormiga,
      ingresosY: getY(totalIngresos),
      egresosY: getY(totalEgresos)
    };
  }, [transactions, accounts]);

  const renderContent = () => {
    switch (activeView) {
      case 'comunidad':
        return <Comunidad user={user} />;
      case 'explorar':
        return <Explorar experts={expertsList} />;
      case 'perfil':
        return (
          <Perfil 
            user={user} 
            onUpdateUser={onUpdateUser} 
            accounts={accounts} 
            onAddAccount={handleAddAccount}
            onAddAdvisor={handleAddAdvisor}
          />
        );
      case 'panel':
      default:
        return (
          <div className="p-12 animate-in fade-in duration-700">
            <header className="flex justify-between items-start mb-16">
              <div>
                <h1 className="text-5xl font-black text-[#0A0E1A] mb-3">Hola, {user.name} 👋</h1>
                <p className="text-gray-400 font-medium">
                  Tu patrimonio total asciende a <span className="text-fintal-green font-black">${stats.capital.toLocaleString('es-MX')}</span>
                </p>
              </div>
              <div className="flex items-center gap-4">
                <button onClick={() => setIsRegistryOpen(true)} className="flex items-center gap-2 px-8 py-4 rounded-3xl border border-gray-100 bg-white shadow-sm font-bold text-sm text-[#0A0E1A] hover:bg-gray-50 transition-all active:scale-95">
                  <Download size={18} /> Descargar Registro
                </button>
                <button onClick={onOpenAI} className="flex items-center gap-2 px-8 py-4 rounded-3xl bg-fintal-green text-white font-bold text-sm shadow-xl shadow-fintal-green/30 hover:scale-105 transition-all">
                  <Sparkles size={18} fill="currentColor" /> Asesor IA
                </button>
              </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              {[
                { label: 'Capital Total', value: stats.capital, icon: <Wallet size={24} />, color: 'bg-[#EBFBF0]', textColor: 'text-fintal-green', trend: '+8.4%' },
                { label: 'Gasto Hormiga', value: stats.hormiga.total, icon: <TrendingDown size={24} />, color: 'bg-[#FFF8F0]', textColor: 'text-[#FFB038]', trend: `Top: ${stats.hormiga.concept}` },
                { label: 'Egresos Mes', value: stats.egresos, icon: <TrendingDown size={24} />, color: 'bg-[#FFF0F0]', textColor: 'text-[#FF5F5F]', trend: 'Sincronizado' },
                { label: 'Ingresos Mes', value: stats.ingresos, icon: <TrendingUp size={24} />, color: 'bg-[#EBFBF0]', textColor: 'text-fintal-green', trend: 'En Vivo' }
              ].map((card, idx) => (
                <div key={idx} className="stat-card bg-white p-8 rounded-[48px] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.03)] border border-gray-50">
                  <div className="flex justify-between items-start mb-10">
                    <div className="w-14 h-14 bg-gray-50 rounded-[20px] flex items-center justify-center text-gray-300">{card.icon}</div>
                    <span className={`${card.color} ${card.textColor} text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest`}>{card.trend}</span>
                  </div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2">{card.label}</p>
                  <p className="text-4xl font-black text-[#0A0E1A] tracking-tight transition-all duration-500">${card.value.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</p>
                </div>
              ))}
            </div>

            {/* Fila central: Gráfica y Cuentas */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-12">
              <div className="lg:col-span-2">
                <div className="bg-white rounded-[48px] p-12 border border-gray-50 shadow-sm relative overflow-visible h-full">
                   <div className="flex justify-between items-center mb-12">
                    <h2 className="text-4xl font-black text-[#0A0E1A] tracking-tight">Tendencia Patrimonial</h2>
                    <button onClick={() => setIsFlowModalOpen(true)} className="flex items-center gap-3 bg-[#0A0E1A] text-white px-8 py-4 rounded-[24px] font-black text-[11px] uppercase tracking-widest shadow-xl hover:scale-105 transition-all">
                      <Plus size={16} /> Guardar Actividad
                    </button>
                  </div>
                  
                  <div className="w-full h-80 relative mt-8">
                    {/* Tooltip Dinámico */}
                    {hoveredPoint && (
                      <div 
                        className="absolute z-30 bg-[#0A0E1A] text-white px-4 py-2 rounded-2xl shadow-2xl border border-white/10 pointer-events-none transition-all duration-200 animate-in fade-in zoom-in-95"
                        style={{ left: `${hoveredPoint.x}%`, top: `${hoveredPoint.y - 60}px`, transform: 'translateX(-50%)' }}
                      >
                        <p className="text-[8px] font-black uppercase tracking-widest text-gray-400 mb-1">{hoveredPoint.label}</p>
                        <p className="text-sm font-black" style={{ color: hoveredPoint.color }}>${hoveredPoint.val.toLocaleString()}</p>
                        <div className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-3 h-3 bg-[#0A0E1A] rotate-45 border-r border-b border-white/10"></div>
                      </div>
                    )}

                    <svg className="w-full h-full overflow-visible" viewBox="0 0 1000 200" preserveAspectRatio="none">
                      {/* Líneas de cuadrícula sutiles */}
                      <line x1="0" y1="50" x2="1000" y2="50" stroke="#F1F5F9" strokeWidth="1" />
                      <line x1="0" y1="100" x2="1000" y2="100" stroke="#F1F5F9" strokeWidth="1" />
                      <line x1="0" y1="150" x2="1000" y2="150" stroke="#F1F5F9" strokeWidth="1" />

                      {/* Linea Egresos (Roja) */}
                      <path d={`M 0 150 Q 250 140 500 130 T 1000 ${stats.egresosY}`} fill="none" stroke="#FF5F5F" strokeWidth="6" strokeLinecap="round" className="opacity-80 transition-opacity hover:opacity-100" />
                      
                      {/* Linea Ingresos (Verde) */}
                      <path d={`M 0 100 Q 250 90 500 70 T 1000 ${stats.ingresosY}`} fill="none" stroke="#00D13C" strokeWidth="6" strokeLinecap="round" className="opacity-80 transition-opacity hover:opacity-100" />

                      {/* Puntos Interactivos (Hotspots) */}
                      {/* Egresos */}
                      <circle cx="0" cy="150" r="10" fill="transparent" onMouseEnter={() => setHoveredPoint({ x: 0, y: 150, val: 5000, label: 'Lunes / Egreso', color: '#FF5F5F' })} onMouseLeave={() => setHoveredPoint(null)} className="cursor-pointer" />
                      <circle cx="500" cy="130" r="10" fill="transparent" onMouseEnter={() => setHoveredPoint({ x: 50, y: 130, val: 5200, label: 'Jueves / Egreso', color: '#FF5F5F' })} onMouseLeave={() => setHoveredPoint(null)} className="cursor-pointer" />
                      <circle cx="1000" cy={stats.egresosY} r="15" fill="#FF5F5F" fillOpacity="0.2" />
                      <circle cx="1000" cy={stats.egresosY} r="6" fill="#FF5F5F" onMouseEnter={() => setHoveredPoint({ x: 100, y: stats.egresosY, val: stats.egresos, label: 'Hoy / Egreso', color: '#FF5F5F' })} onMouseLeave={() => setHoveredPoint(null)} className="cursor-pointer" />

                      {/* Ingresos */}
                      <circle cx="0" cy="100" r="10" fill="transparent" onMouseEnter={() => setHoveredPoint({ x: 0, y: 100, val: 20000, label: 'Lunes / Ingreso', color: '#00D13C' })} onMouseLeave={() => setHoveredPoint(null)} className="cursor-pointer" />
                      <circle cx="500" cy="70" r="10" fill="transparent" onMouseEnter={() => setHoveredPoint({ x: 50, y: 70, val: 22500, label: 'Jueves / Ingreso', color: '#00D13C' })} onMouseLeave={() => setHoveredPoint(null)} className="cursor-pointer" />
                      <circle cx="1000" cy={stats.ingresosY} r="15" fill="#00D13C" fillOpacity="0.2" />
                      <circle cx="1000" cy={stats.ingresosY} r="6" fill="#00D13C" onMouseEnter={() => setHoveredPoint({ x: 100, y: stats.ingresosY, val: stats.ingresos, label: 'Hoy / Ingreso', color: '#00D13C' })} onMouseLeave={() => setHoveredPoint(null)} className="cursor-pointer" />
                    </svg>

                    <div className="flex justify-between text-[11px] font-black uppercase tracking-widest text-gray-300 mt-8">
                      <span>LUN</span><span>MAR</span><span>MIE</span><span>JUE</span><span>VIE</span><span>SAB</span><span>DOM</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-12 h-full">
                <div className="bg-[#0A0E1A] rounded-[48px] p-10 text-white shadow-2xl relative overflow-hidden h-full">
                  <div className="relative z-10">
                    <h3 className="text-2xl font-black mb-8 flex items-center gap-3">
                      <ShieldCheck className="text-fintal-green" /> Cuentas
                    </h3>
                    <div className="space-y-6">
                      {accounts.map((acc) => (
                        <div key={acc.id} className="flex items-center justify-between p-4 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-white rounded-xl p-2 flex items-center justify-center">
                              <LogoWithFallback src={acc.logo || ''} alt={acc.name} color={acc.color} type={acc.type} />
                            </div>
                            <div>
                              <p className="text-sm font-black">{acc.name}</p>
                              <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">{acc.type === 'bank' ? 'Banca Móvil' : 'T. Crédito'}</p>
                            </div>
                          </div>
                          <p className="text-sm font-black">${acc.balance.toLocaleString()}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Estrategia de Optimización IA */}
            <div className="bg-[#0A0E1A] rounded-[48px] p-12 relative overflow-hidden text-white shadow-2xl">
              <div className="absolute top-10 right-10 opacity-[0.05] pointer-events-none">
                <PiggyBank size={240} strokeWidth={1} />
              </div>
              
              <div className="flex items-center gap-4 mb-10 relative z-10">
                <div className="w-14 h-14 bg-fintal-green rounded-[20px] flex items-center justify-center text-[#0A0E1A]">
                  <Sparkles size={28} fill="currentColor" />
                </div>
                <div>
                  <h2 className="text-3xl font-black tracking-tight">Estrategia de Optimización IA</h2>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Análisis de fugas de capital</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
                <div>
                  <p className="text-2xl font-medium mb-10 text-gray-100">
                    Hemos detectado que gastas <span className="text-fintal-green font-black">${stats.hormiga.total.toLocaleString()}</span> al mes en conceptos recurrentes (Hormiga).
                  </p>
                  
                  <div className="bg-[#141B2D] border border-white/5 rounded-[40px] p-10 max-w-md">
                    <div className="flex justify-between items-center mb-8">
                      <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Principal Offender</p>
                      <span className="text-fintal-green text-xs font-black uppercase tracking-widest">{stats.hormiga.count} VECES</span>
                    </div>
                    <h3 className="text-6xl font-black mb-4">{stats.hormiga.concept}</h3>
                    <p className="text-gray-400 font-bold text-lg">${stats.hormiga.total.toLocaleString()} MXN acumulados</p>
                  </div>
                </div>

                <div className="relative">
                  <div className="inline-block bg-fintal-green text-[#0A0E1A] px-8 py-3 rounded-full text-[11px] font-black uppercase tracking-widest mb-4 translate-y-4 translate-x-4 z-20 relative shadow-lg">
                    Plan de Inversión IA
                  </div>
                  <div className="w-full aspect-[1.8/1] rounded-[40px] border-2 border-white/5 bg-white/5 backdrop-blur-sm relative overflow-hidden flex items-center justify-center">
                    <svg className="absolute inset-0 w-full h-full opacity-30">
                      <path d="M 0 120 Q 250 100 500 130 T 1000 110" fill="none" stroke="#00D13C" strokeWidth="3" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F9FAFB]">
      <aside className="w-80 bg-white border-r border-gray-100 flex flex-col p-8 fixed h-full z-10">
        <div className="cursor-pointer flex items-center gap-2.5 mb-16 px-2 group" onClick={onHome}>
          <div className="w-8 h-8 bg-[#0A0E1A] rounded-lg flex items-center justify-center shadow-md transition-transform group-hover:scale-105">
            <svg viewBox="0 0 24 24" className="w-5 h-5">
              <path d="M17 18h2V10h-2v8z" fill="#CBD5E1"/>
              <path d="M13 18h2v-5h-2v5z" fill="#94A3B8"/>
              <path d="M9 18h2v-3H9v3z" fill="#64748B"/>
              <path d="M4 11l14-7v5L4 16v-5z" fill="#00D13C"/>
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight text-[#0A0E1A]">FIN<span className="text-fintal-green">TAL</span></span>
        </div>

        <nav className="flex-1 space-y-4">
          <button onClick={() => setActiveView('panel')} className={`w-full flex items-center gap-4 px-6 py-4 font-black text-sm transition-all rounded-[24px] ${activeView === 'panel' ? 'bg-[#EBFBF0] text-fintal-green shadow-sm' : 'text-gray-400 hover:bg-gray-50'}`}>
            <LayoutGrid size={22} strokeWidth={activeView === 'panel' ? 3 : 2} /> Panel
          </button>
          <button onClick={() => setActiveView('comunidad')} className={`w-full flex items-center gap-4 px-6 py-4 font-black text-sm transition-all rounded-[24px] ${activeView === 'comunidad' ? 'bg-[#EBFBF0] text-fintal-green shadow-sm' : 'text-gray-400 hover:bg-gray-50'}`}>
            <Users size={22} strokeWidth={activeView === 'comunidad' ? 3 : 2} /> Comunidad
          </button>
          <button onClick={() => setActiveView('explorar')} className={`w-full flex items-center gap-4 px-6 py-4 font-black text-sm transition-all rounded-[24px] ${activeView === 'explorar' ? 'bg-[#EBFBF0] text-fintal-green shadow-sm' : 'text-gray-400 hover:bg-gray-50'}`}>
            <Compass size={22} strokeWidth={activeView === 'explorar' ? 3 : 2} /> Explorar
          </button>
          <button onClick={() => setActiveView('perfil')} className={`w-full flex items-center gap-4 px-6 py-4 font-black text-sm transition-all rounded-[24px] ${activeView === 'perfil' ? 'bg-[#EBFBF0] text-fintal-green shadow-sm' : 'text-gray-400 hover:bg-gray-50'}`}>
            <User size={22} strokeWidth={activeView === 'perfil' ? 3 : 2} /> Perfil
          </button>
        </nav>

        <div className="flex items-center gap-4 mb-10 px-2 pt-8 border-t border-gray-50">
          <div className="relative">
            <div className="p-[3px] rounded-full border-[1.5px] border-gray-100 flex items-center justify-center">
              <img src={user.avatar} className="w-14 h-14 rounded-full object-cover shadow-sm" alt={user.name} />
            </div>
            <div className="absolute bottom-1 right-1 w-4 h-4 bg-fintal-green border-[2.5px] border-white rounded-full shadow-sm"></div>
          </div>
          <div className="flex flex-col">
            <h3 className="text-[17px] font-black text-[#0A0E1A] leading-tight tracking-tight">{user.name.toLowerCase()}</h3>
            <p className="text-[13px] font-bold text-[#60A5FA] opacity-90 leading-tight">@{user.name.toLowerCase().replace(/\s+/g, '')}</p>
          </div>
        </div>

        <div className="bg-[#EBFBF0] rounded-[35px] p-7 border border-fintal-green/10 flex items-center gap-5 shadow-sm hover:scale-[1.02] transition-transform cursor-pointer">
          <div className="w-12 h-12 bg-fintal-green rounded-[18px] flex items-center justify-center text-[#0A0E1A] shadow-lg shadow-fintal-green/20">
            <div className="w-5 h-5 border-2 border-[#0A0E1A] rounded-md flex items-center justify-center">
              <span className="text-[10px] font-black">★</span>
            </div>
          </div>
          <div>
            <h4 className="text-fintal-green font-black text-[13px] uppercase tracking-[0.1em] leading-none mb-1.5">Fintal Pro Activo</h4>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Nivel de cuenta: VIP</p>
          </div>
        </div>
      </aside>

      <div className="flex-1 ml-80 min-h-screen">
        {renderContent()}
      </div>
      
      <FiscalRegistryModal isOpen={isRegistryOpen} onClose={() => setIsRegistryOpen(false)} user={user} />
      <RecordFlowModal isOpen={isFlowModalOpen} onClose={() => setIsFlowModalOpen(false)} onSave={handleAddTransaction} />
      
      <button onClick={onOpenAI} className="fixed bottom-12 right-12 w-20 h-20 bg-fintal-green rounded-full flex items-center justify-center text-[#0A0E1A] shadow-2xl hover:scale-110 transition-transform z-20 border-4 border-white">
        <Bot size={32} />
      </button>
    </div>
  );
};

export default Dashboard;
