
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Support from './components/Support';
import AIAdvisor from './components/AIAdvisor';
import AuthModal from './components/AuthModal';
import Dashboard from './components/Dashboard';
import TutorialModal from './components/TutorialModal';
import { UserProfile } from './types';

const App: React.FC = () => {
  const [isAIAdvisorOpen, setIsAIAdvisorOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isTutorialOpen, setIsTutorialOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  // Global user profile state - Initially set to placeholders
  const [user, setUser] = useState<UserProfile>({
    name: 'Invitado',
    lastName: '',
    email: 'hola@fintal.io',
    phone: '+52 55 9876 5432',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    username: '@invitado'
  });

  const triggerAuth = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    setIsAuthModalOpen(true);
  };

  const handleLogin = (userName?: string) => {
    if (userName) {
      setUser(prev => ({
        ...prev,
        name: userName,
        username: `@${userName.toLowerCase().replace(/\s+/g, '')}`
      }));
    }
    setIsAuthModalOpen(false);
    setIsAuthenticated(true);
  };

  const handleUpdateUser = (updatedUser: UserProfile) => {
    setUser(updatedUser);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goHome = () => {
    setIsAuthenticated(false);
    // Give a small timeout to ensure DOM swap happens before scroll if needed
    setTimeout(scrollToTop, 10);
  };

  if (isAuthenticated) {
    return (
      <div className="animate-in fade-in duration-500">
        <Dashboard 
          user={user}
          onUpdateUser={handleUpdateUser}
          onOpenAI={() => setIsAIAdvisorOpen(true)}
          onHome={goHome}
        />
        <AIAdvisor 
          isOpen={isAIAdvisorOpen} 
          onClose={() => setIsAIAdvisorOpen(false)} 
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white animate-in fade-in duration-500">
      <Navbar onAuth={triggerAuth} />
      
      <main>
        {/* Hero Section */}
        <Hero onStart={triggerAuth} />

        {/* Support & Founders Section */}
        <Support 
          onOpenTutorial={() => setIsTutorialOpen(true)} 
          onContact={triggerAuth} 
        />

        {/* Minimalist Brand Footer / Transition Section */}
        <section className="py-40 bg-white flex flex-col items-center justify-center text-center">
            <div className="flex items-center gap-2 mb-8 opacity-40 cursor-pointer group" onClick={scrollToTop}>
                <div className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center transition-transform group-hover:scale-110">
                    <svg viewBox="0 0 24 24" className="w-5 h-5">
                        <path d="M17 18h2V10h-2v8z" fill="#E2E8F0"/>
                        <path d="M13 18h2v-5h-2v5z" fill="#CBD5E1"/>
                        <path d="M9 18h2v-3H9v3z" fill="#94A3B8"/>
                        <path d="M4 11l14-7v5L4 16v-5z" fill="#D1D5DB"/>
                    </svg>
                </div>
                <span className="text-xl font-bold tracking-tight text-gray-400">
                    FIN<span className="text-gray-300">TAL</span>
                </span>
            </div>
            <p className="text-[11px] font-medium tracking-[0.4em] text-gray-400 uppercase">
                © 2 0 2 4 F I N T A L T E C H N O L O G I E S • C I U D A D D E M É X I C O
            </p>
        </section>
      </main>

      {/* Main Footer */}
      <footer className="py-10 px-6 md:px-20 bg-white border-t border-gray-50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={scrollToTop}>
            <div className="w-9 h-9 bg-[#0A0E1A] rounded-lg flex items-center justify-center shadow-lg transition-transform group-hover:scale-105">
                <svg viewBox="0 0 24 24" className="w-6 h-6">
                    <path d="M17 18h2V10h-2v8z" fill="#CBD5E1"/>
                    <path d="M13 18h2v-5h-2v5z" fill="#94A3B8"/>
                    <path d="M9 18h2v-3H9v3z" fill="#64748B"/>
                    <path d="M4 11l14-7v5L4 16v-5z" fill="#00D13C"/>
                </svg>
            </div>
            <span className="text-xl font-bold tracking-tight text-[#0A0E1A]">
              FIN<span className="text-fintal-green">TAL</span>
            </span>
          </div>

          <div className="text-gray-400 text-[13px] font-medium">
            © 2024 FINTAL México. Todos los derechos reservados.
          </div>

          <div className="flex items-center gap-8">
            <a href="#" onClick={triggerAuth} className="text-[11px] font-bold uppercase tracking-[0.15em] text-gray-500 hover:text-fintal-green transition-colors">Aviso de Privacidad</a>
            <a href="#" onClick={triggerAuth} className="text-[11px] font-bold uppercase tracking-[0.15em] text-gray-500 hover:text-fintal-green transition-colors">Términos</a>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        onLogin={handleLogin}
        userAvatar={user.avatar}
      />
      <AIAdvisor 
        isOpen={isAIAdvisorOpen} 
        onClose={() => setIsAIAdvisorOpen(false)} 
      />
      <TutorialModal 
        isOpen={isTutorialOpen} 
        onClose={() => setIsTutorialOpen(false)} 
      />
    </div>
  );
};

export default App;
