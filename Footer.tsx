
import React from 'react';
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import { ModalType } from '../types';

interface FooterProps {
  onOpenModal: (type: ModalType) => void;
}

const Footer: React.FC<FooterProps> = ({ onOpenModal }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#070708] border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">W</span>
              </div>
              <span className="text-xl font-bold tracking-tight text-white uppercase">The Omega Wings</span>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Professional Tax, Loan, and Business Advisory services. Empowering individuals and businesses across Gujarat with expert financial strategy and compliance.
            </p>
            <p className="text-zinc-600 text-xs font-mono">
              GST No: 24DYRPB5028M1Z4
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Navigation</h4>
            <ul className="space-y-4">
              {['Home', 'Services', 'About', 'Contact'].map((item) => (
                <li key={item}>
                  <button 
                    onClick={() => {
                      const id = item.toLowerCase();
                      document.getElementById(id === 'home' ? 'hero' : id)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-zinc-500 hover:text-indigo-400 transition-colors text-sm"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Policy Hub</h4>
            <ul className="space-y-4">
              <li>
                <button onClick={() => onOpenModal('PRIVACY')} className="text-zinc-500 hover:text-indigo-400 transition-colors text-sm flex items-center space-x-2">
                  <span>Privacy Policy</span>
                  <ExternalLink size={12} />
                </button>
              </li>
              <li>
                <button onClick={() => onOpenModal('TERMS')} className="text-zinc-500 hover:text-indigo-400 transition-colors text-sm flex items-center space-x-2">
                  <span>Terms & Conditions</span>
                  <ExternalLink size={12} />
                </button>
              </li>
              <li>
                <button onClick={() => onOpenModal('REFUND')} className="text-zinc-500 hover:text-indigo-400 transition-colors text-sm flex items-center space-x-2">
                  <span>Refund & Cancellation</span>
                  <ExternalLink size={12} />
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Connect</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-zinc-500">
                <MapPin size={16} className="mt-1 flex-shrink-0 text-indigo-500" />
                <span className="text-xs leading-relaxed">
                  B/413, Bhatar Trade Center, Bhatar Char Rasta, Surat, PIN - 395017
                </span>
              </li>
              <li className="flex items-center space-x-3 text-zinc-500">
                <Phone size={16} className="text-indigo-500" />
                <span className="text-xs">+91 78740 98898</span>
              </li>
              <li className="flex items-center space-x-3 text-zinc-500">
                <Mail size={16} className="text-indigo-500" />
                <span className="text-xs">Akshitberiwal@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-600 text-xs">
            © {currentYear} The Omega Wings. All Rights Reserved.
          </p>
          <div className="flex items-center space-x-4">
            <span className="text-[10px] text-zinc-700 uppercase tracking-[0.2em]">Designed for Perfection</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
