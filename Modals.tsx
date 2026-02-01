
import React from 'react';
import { X, Shield, Lock, Info, IndianRupee, AlertCircle } from 'lucide-react';
import { ModalType } from '../types';

interface ModalProps {
  type: ModalType;
  isOpen: boolean;
  onClose: () => void;
}

const Modals: React.FC<ModalProps> = ({ type, isOpen, onClose }) => {
  if (!isOpen || !type) return null;

  const renderContent = () => {
    switch (type) {
      case 'PAYMENT':
        return (
          <div className="space-y-6">
            <div className="flex items-center space-x-3 p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl mb-4">
              <Lock className="text-indigo-400" size={24} />
              <div>
                <h4 className="text-white font-bold">Secure Payment Portal</h4>
                <p className="text-indigo-200/50 text-xs">Payments processed via PhonePe & Cashfree</p>
              </div>
            </div>
            
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert("Redirecting to Secure Gateway..."); onClose(); }}>
              <div className="space-y-2">
                <label className="text-zinc-500 text-xs font-bold uppercase tracking-widest">Customer Address</label>
                <textarea className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-indigo-500 focus:outline-none h-20 resize-none" placeholder="Enter full billing address" required />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-zinc-500 text-xs font-bold uppercase tracking-widest">Phone Number</label>
                  <input type="tel" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-indigo-500 focus:outline-none" placeholder="10-digit mobile" required />
                </div>
                <div className="space-y-2">
                  <label className="text-zinc-500 text-xs font-bold uppercase tracking-widest">Amount (INR)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-bold">₹</span>
                    <input type="number" className="w-full bg-white/5 border border-white/10 rounded-xl pl-8 pr-4 py-3 text-white focus:border-indigo-500 focus:outline-none font-mono" placeholder="0.00" required />
                  </div>
                </div>
              </div>
              <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-4 rounded-xl font-bold transition-all shadow-lg shadow-indigo-600/20 active:scale-95">
                Proceed to Checkout
              </button>
            </form>
          </div>
        );

      case 'PRIVACY':
        return (
          <div className="space-y-6 text-zinc-400 text-sm leading-relaxed overflow-y-auto max-h-[70vh] pr-4">
            <h4 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
              <Shield className="text-indigo-400" />
              <span>Privacy Policy</span>
            </h4>
            <section>
              <h5 className="text-white font-bold mb-2">1. Data Collection</h5>
              <p>We collect essential information such as name, email, phone number, and financial documents required for tax filing and consultancy services. This data is stored securely and never shared with third parties without consent.</p>
            </section>
            <section>
              <h5 className="text-white font-bold mb-2">2. Payment Processing</h5>
              <p>All financial transactions are processed securely through authorized payment gateways including <strong>Cashfree</strong> and <strong>PhonePe PG</strong>. We do not store your credit/debit card details on our servers.</p>
            </section>
            <section>
              <h5 className="text-white font-bold mb-2">3. Usage Tracking</h5>
              <p>We use cookies to analyze website traffic and improve our service offerings. Your IP address and browser type may be logged for security purposes.</p>
            </section>
          </div>
        );

      case 'TERMS':
        return (
          <div className="space-y-6 text-zinc-400 text-sm leading-relaxed overflow-y-auto max-h-[70vh] pr-4">
            <h4 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
              <Info className="text-blue-400" />
              <span>Terms & Conditions</span>
            </h4>
            <section>
              <h5 className="text-white font-bold mb-2">1. Nature of Service</h5>
              <p>The Omega Wings provides advisory services for GST, Income Tax, and Loans. The advice provided is based on current laws and client-provided information.</p>
            </section>
            <section>
              <h5 className="text-white font-bold mb-2">2. Usage Rules</h5>
              <p>Users must provide accurate and lawful documentation. Misrepresentation of financial data is the sole responsibility of the user.</p>
            </section>
            <section>
              <h5 className="text-white font-bold mb-2">3. Refund & Cancellation Reference</h5>
              <p>All services are non-refundable as stated in our separate Refund Policy section.</p>
            </section>
            <section>
              <h5 className="text-white font-bold mb-2">4. Liability Disclaimer</h5>
              <p>While we strive for 100% accuracy, The Omega Wings is not liable for penalties incurred due to delays caused by incorrect data provided by the user or government server downtimes.</p>
            </section>
          </div>
        );

      case 'REFUND':
        return (
          <div className="space-y-6 text-zinc-400 text-sm leading-relaxed">
            <h4 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
              <AlertCircle className="text-amber-400" />
              <span>Refund & Cancellation Policy</span>
            </h4>
            <div className="p-6 bg-amber-500/10 border border-amber-500/20 rounded-2xl">
              <h5 className="text-white font-bold mb-4">Refund Policy</h5>
              <p className="text-amber-200/70 font-bold text-lg mb-4">"No refunds once payment is completed."</p>
              <p>Due to the professional and digital nature of our consultancy services, once the service is initiated or payment is processed, we do not offer any refunds or cancellations.</p>
            </div>
            <p>Clients are encouraged to discuss their requirements thoroughly before making a payment. In case of duplicate payments, please contact our support team with transaction proofs for resolution within 48 hours.</p>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      
      {/* Modal Card */}
      <div className="relative bg-[#0d0d0f] border border-white/10 w-full max-w-2xl rounded-[32px] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-6 border-b border-white/5">
          <span className="text-zinc-500 text-xs font-bold uppercase tracking-widest">{type} Portal</span>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors text-zinc-400">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-8">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default Modals;
