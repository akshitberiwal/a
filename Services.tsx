
import React from 'react';
import { Calculator, FileText, Landmark, Goal, Briefcase } from 'lucide-react';

const services = [
  {
    icon: <FileText className="w-8 h-8 text-indigo-400" />,
    title: "GST Return Filing",
    description: "End-to-end GST registration, monthly filing, and audit assistance to keep your business compliant with Indian tax laws."
  },
  {
    icon: <Calculator className="w-8 h-8 text-blue-400" />,
    title: "Income Tax Filing",
    description: "Expert ITR filing for individuals, freelancers, and businesses. We maximize your refunds while ensuring accuracy."
  },
  {
    icon: <Landmark className="w-8 h-8 text-emerald-400" />,
    title: "Loan Consultancy",
    description: "Strategic guidance for business, personal, and home loans. We bridge the gap between your dreams and financial requirements."
  },
  {
    icon: <Goal className="w-8 h-8 text-amber-400" />,
    title: "Tax Savings Goals",
    description: "Customized tax planning strategies to reduce your liability and help you invest in wealth-generating instruments."
  },
  {
    icon: <Briefcase className="w-8 h-8 text-purple-400" />,
    title: "Bookkeeping Services",
    description: "Maintaining precise financial records, balance sheets, and profit/loss statements for organized business management."
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-[#0a0a0b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-indigo-500 font-bold tracking-widest uppercase text-sm mb-4">What We Offer</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              Premium Financial Services <br /> for Modern Enterprises
            </h3>
          </div>
          <p className="text-zinc-500 max-w-sm text-lg italic">
            "Your growth is our priority. We handle the complexities, you lead the vision."
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div 
              key={idx} 
              className="group p-8 bg-[#111113] border border-white/5 rounded-3xl hover:border-indigo-500/50 hover:bg-white/[0.02] transition-all duration-300"
            >
              <div className="mb-6 p-4 bg-white/5 rounded-2xl inline-block group-hover:scale-110 group-hover:bg-indigo-600/10 transition-transform">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold text-white mb-3">{service.title}</h4>
              <p className="text-zinc-400 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
