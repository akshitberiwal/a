
import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const [status, setStatus] = React.useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("Thank you! Your message has been sent successfully. We will get back to you shortly.");
    setTimeout(() => setStatus(null), 5000);
  };

  return (
    <section id="contact" className="py-24 bg-[#0a0a0b] relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo-600/5 blur-[120px] rounded-full -mr-64 -mb-64"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-indigo-500 font-bold tracking-widest uppercase text-sm mb-4">Contact Us</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-8">
              Let's Scale Your <br /> Finances Together.
            </h3>
            <p className="text-zinc-400 text-lg mb-12 max-w-lg">
              Have questions about your GST filings or need loan consultancy? Reach out to our experts and get a professional roadmap today.
            </p>

            <div className="space-y-8">
              <div className="flex items-center space-x-6 group">
                <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center group-hover:bg-indigo-600 transition-colors">
                  <Mail className="text-indigo-400 group-hover:text-white" size={24} />
                </div>
                <div>
                  <p className="text-zinc-500 text-sm font-medium uppercase tracking-wider">Email Us</p>
                  <p className="text-white text-lg font-bold">Akshitberiwal@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center space-x-6 group">
                <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center group-hover:bg-indigo-600 transition-colors">
                  <Phone className="text-indigo-400 group-hover:text-white" size={24} />
                </div>
                <div>
                  <p className="text-zinc-500 text-sm font-medium uppercase tracking-wider">Call Us</p>
                  <p className="text-white text-lg font-bold">+91 78740 98898</p>
                </div>
              </div>

              <div className="flex items-center space-x-6 group">
                <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center group-hover:bg-indigo-600 transition-colors">
                  <MapPin className="text-indigo-400 group-hover:text-white" size={24} />
                </div>
                <div className="max-w-xs">
                  <p className="text-zinc-500 text-sm font-medium uppercase tracking-wider">Visit Us</p>
                  <p className="text-white text-lg font-bold leading-tight">
                    B/413, Bhatar Trade Center, Bhatar Char Rasta, Uma Bhawan Society, Surat - 395017
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#111113] border border-white/5 p-8 md:p-12 rounded-[40px] shadow-2xl relative">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-zinc-500 text-xs font-bold uppercase tracking-widest mb-2">Full Name</label>
                  <input 
                    type="text" 
                    required
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-zinc-700 focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-zinc-500 text-xs font-bold uppercase tracking-widest mb-2">Email Address</label>
                  <input 
                    type="email" 
                    required
                    placeholder="john@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-zinc-700 focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-500 text-xs font-bold uppercase tracking-widest mb-2">Subject</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-indigo-500 transition-colors appearance-none">
                  <option className="bg-[#111113]">GST Filing Assistance</option>
                  <option className="bg-[#111113]">Income Tax Query</option>
                  <option className="bg-[#111113]">Loan Consultancy</option>
                  <option className="bg-[#111113]">General Business Advisory</option>
                </select>
              </div>

              <div>
                <label className="block text-zinc-500 text-xs font-bold uppercase tracking-widest mb-2">Message</label>
                <textarea 
                  required
                  rows={4}
                  placeholder="How can we help you?"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-zinc-700 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full flex items-center justify-center space-x-2 bg-indigo-600 text-white py-5 rounded-2xl font-bold text-lg hover:bg-indigo-500 transition-all hover:shadow-lg hover:shadow-indigo-600/30 active:scale-95"
              >
                <span>Send Inquiry</span>
                <Send size={20} />
              </button>

              {status && (
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                  <p className="text-emerald-400 text-sm font-medium">{status}</p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
