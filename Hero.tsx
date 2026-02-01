
import React from 'react';
import { ArrowRight, ShieldCheck, TrendingUp, Landmark } from 'lucide-react';

interface HeroProps {
  onStart: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStart }) => {
  return (
    <section id="hero" className="relative pt-32 pb-20 overflow-hidden bg-grid min-h-[90vh] flex items-center">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full pointer-events-none">
        <div className="absolute top-1/4 left-0 w-72 h-72 bg-indigo-600/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-blue-600/20 blur-[120px] rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-8">
            <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></span>
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-widest">Surat's Premier Financial Partner</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6">
            Navigating Wealth, <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-blue-400 to-indigo-600">
              Elevating Futures.
            </span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-zinc-400 mb-10 leading-relaxed">
            Professional tax consultancy, GST compliance, and strategic financial advisory designed to help your business scale with complete peace of mind.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={onStart}
              className="group flex items-center space-x-2 bg-indigo-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-indigo-500 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-indigo-600/20"
            >
              <span>Get Started Today</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              className="px-8 py-4 rounded-full font-bold text-lg text-white border border-white/10 hover:bg-white/5 transition-all"
              onClick={() => {
                 const el = document.getElementById('services');
                 el?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              View Services
            </button>
          </div>

          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/5 pt-12">
            {[
              { icon: <ShieldCheck className="text-indigo-400" />, text: "100% Compliance" },
              { icon: <TrendingUp className="text-blue-400" />, text: "Tax Optimization" },
              { icon: <Landmark className="text-indigo-400" />, text: "Loan Assistance" },
              { icon: <TrendingUp className="text-blue-400" />, text: "Growth Advisory" }
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center space-y-3">
                <div className="p-3 bg-white/5 rounded-2xl border border-white/5">
                  {item.icon}
                </div>
                <span className="text-sm font-medium text-zinc-500">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
