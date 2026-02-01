
import React from 'react';
import { MapPin, UserCheck, Shield } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#0a0a0b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-indigo-600/20 blur-[60px] rounded-full"></div>
            <div className="relative rounded-3xl overflow-hidden border border-white/10">
              <img 
                src="https://picsum.photos/seed/taxpro/800/1000" 
                alt="Our Expertise" 
                className="w-full h-auto object-cover opacity-80"
              />
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-indigo-600 rounded-xl">
                    <Shield className="text-white w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-lg">Verified Practitioner</p>
                    <p className="text-white/60 text-sm">Serving Surat & Gujarat since years</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-indigo-500 font-bold tracking-widest uppercase text-sm mb-4">About the Brand</h2>
            <h3 className="text-4xl font-extrabold text-white tracking-tight mb-8">
              The Omega Wings
            </h3>
            
            <div className="space-y-8">
              <p className="text-zinc-400 text-lg leading-relaxed">
                <strong className="text-white">The Omega Wings</strong> is a premier Sole Proprietorship firm led by experienced consultants dedicated to delivering excellence in Tax and Loan advisory. We believe in providing wings to your financial ambitions through meticulous planning and compliant execution.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start space-x-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                  <div className="p-2 bg-indigo-500/10 rounded-lg">
                    <UserCheck className="w-5 h-5 text-indigo-400" />
                  </div>
                  <div>
                    <h5 className="text-white font-semibold mb-1">Entity Details</h5>
                    <p className="text-zinc-500 text-sm">Sole Proprietorship Firm</p>
                    <p className="text-zinc-400 font-mono text-xs mt-1">GSTIN: 24DYRPB5028M1Z4</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                  <div className="p-2 bg-blue-500/10 rounded-lg">
                    <MapPin className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <h5 className="text-white font-semibold mb-1">Operating Zone</h5>
                    <p className="text-zinc-500 text-sm">Surat & Gujarat Region</p>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-gradient-to-br from-indigo-900/40 to-black rounded-3xl border border-indigo-500/20">
                <h6 className="text-white font-bold mb-3 italic">Our Philosophy</h6>
                <p className="text-indigo-200/70 italic text-sm">
                  "At The Omega Wings, we don't just file papers; we build foundations. Our expertise in Tax and Loan consultancy ensures that every business we touch is equipped with the financial clarity it deserves."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
