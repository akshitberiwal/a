
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Modals from './components/Modals';
import { ModalType } from './types';

const App: React.FC = () => {
  const [activeModal, setActiveModal] = React.useState<ModalType>(null);

  const handleNavigate = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0b] selection:bg-indigo-500 selection:text-white">
      <Navbar 
        onPayNow={() => setActiveModal('PAYMENT')} 
        onNavigate={handleNavigate}
      />
      
      <main>
        <Hero onStart={() => handleNavigate('services')} />
        <Services />
        <About />
        <Contact />
      </main>

      <Footer onOpenModal={(type) => setActiveModal(type)} />

      {/* Overlay Modals */}
      <Modals 
        type={activeModal}
        isOpen={activeModal !== null}
        onClose={() => setActiveModal(null)}
      />

      {/* Floating CTA for Mobile */}
      <div className="fixed bottom-6 right-6 md:hidden z-40">
        <button 
          onClick={() => setActiveModal('PAYMENT')}
          className="bg-indigo-600 text-white p-4 rounded-full shadow-2xl shadow-indigo-600/40 animate-bounce"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default App;
