
import React from 'react';
import { CreditCard, Menu, X } from 'lucide-react';

interface NavbarProps {
  onPayNow: () => void;
  onNavigate: (sectionId: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onPayNow, onNavigate }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const navLinks = [
    { name: 'Services', id: 'services' },
    { name: 'About', id: 'about' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0b]/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div 
            className="flex items-center space-x-2 cursor-pointer group"
            onClick={() => onNavigate('hero')}
          >
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center group-hover:bg-indigo-500 transition-colors">
              <span className="text-white font-bold text-xl">W</span>
            </div>
            <span className="text-xl font-extrabold tracking-tighter text-white">
              THE OMEGA <span className="text-indigo-500 underline decoration-indigo-500/50 underline-offset-4">WINGS</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id)}
                className="text-zinc-400 hover:text-white transition-colors text-sm font-medium"
              >
                {link.name}
              </button>
            ))}
            <button
              onClick={onPayNow}
              className="flex items-center space-x-2 bg-white text-black px-6 py-2.5 rounded-full font-bold text-sm hover:bg-zinc-200 transition-all active:scale-95 shadow-lg shadow-white/5"
            >
              <CreditCard size={18} />
              <span>Pay Now</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-zinc-400 hover:text-white">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-[#111113] border-b border-white/5 absolute w-full px-4 py-6 space-y-4 animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                onNavigate(link.id);
                setIsOpen(false);
              }}
              className="block w-full text-left text-zinc-400 hover:text-white py-2 text-lg font-medium"
            >
              {link.name}
            </button>
          ))}
          <button
            onClick={() => {
              onPayNow();
              setIsOpen(false);
            }}
            className="w-full flex items-center justify-center space-x-2 bg-white text-black px-6 py-3 rounded-xl font-bold text-lg"
          >
            <CreditCard size={20} />
            <span>Pay Now</span>
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
