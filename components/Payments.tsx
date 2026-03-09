import React, { useState } from 'react';
import { Fee } from '../types';
import { CheckCircle2, Clock, AlertTriangle, CreditCard, ChevronRight, Lock } from 'lucide-react';

interface PaymentsProps {
  fees: Fee[];
  onPay: (id: string) => void;
}

const Payments: React.FC<PaymentsProps> = ({ fees, onPay }) => {
  const [processingId, setProcessingId] = useState<string | null>(null);

  const handlePay = (id: string) => {
    setProcessingId(id);
    // Simulate API call
    setTimeout(() => {
      onPay(id);
      setProcessingId(null);
      alert('Payment Successful! Transaction ID: TXN' + Math.floor(Math.random() * 1000000));
    }, 2000);
  };

  const pendingFees = fees.filter(f => f.status !== 'PAID');
  const paidFees = fees.filter(f => f.status === 'PAID');

  return (
    <div className="p-4 space-y-6 animate-in slide-in-from-right duration-300">
      
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
         <p className="text-sm text-gray-500 mb-1">Total Outstanding</p>
         <h2 className="text-4xl font-bold text-gray-900">
            ₹{pendingFees.reduce((acc, f) => acc + f.amount, 0).toLocaleString('en-IN')}
         </h2>
      </div>

      <div>
        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3 ml-1">Due Payments</h3>
        <div className="space-y-3">
          {pendingFees.length === 0 ? (
            <div className="text-center py-10 bg-white rounded-xl border border-dashed border-gray-300">
                <CheckCircle2 className="mx-auto text-green-500 mb-2" size={32} />
                <p className="text-gray-500">No pending dues. Great job!</p>
            </div>
          ) : (
            pendingFees.map((fee) => (
              <div key={fee.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-4 flex justify-between items-start">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                             <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                 fee.status === 'OVERDUE' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                             }`}>
                                 {fee.status}
                             </span>
                             <span className="text-[10px] text-gray-400">Due: {fee.dueDate}</span>
                        </div>
                        <h4 className="font-bold text-gray-800">{fee.title}</h4>
                        <p className="text-gray-500 text-sm mt-1">{fee.type} FEE</p>
                    </div>
                    <p className="font-bold text-lg">₹{fee.amount.toLocaleString('en-IN')}</p>
                </div>
                <button
                    disabled={processingId === fee.id}
                    onClick={() => handlePay(fee.id)}
                    className="w-full bg-gray-50 hover:bg-vignan-blue hover:text-white text-vignan-blue font-semibold py-3 px-4 text-sm transition-colors border-t border-gray-100 flex items-center justify-center gap-2"
                >
                    {processingId === fee.id ? (
                        <>Processing Payment...</>
                    ) : (
                        <>
                            <CreditCard size={16} /> Pay Now <ChevronRight size={16} />
                        </>
                    )}
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {paidFees.length > 0 && (
        <div>
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3 ml-1">History</h3>
            <div className="space-y-2 opacity-70">
                {paidFees.map(fee => (
                    <div key={fee.id} className="bg-white rounded-lg border border-gray-200 p-3 flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <div className="bg-green-100 p-2 rounded-full text-green-600">
                                <CheckCircle2 size={16} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-800">{fee.title}</p>
                                <p className="text-xs text-gray-500">Paid on {new Date().toLocaleDateString()}</p>
                            </div>
                        </div>
                        <p className="font-bold text-sm">₹{fee.amount.toLocaleString('en-IN')}</p>
                    </div>
                ))}
            </div>
        </div>
      )}

      <div className="flex items-center justify-center gap-2 text-xs text-gray-400 mt-8">
        <Lock size={12} />
        <span>Secured by Razorpay. 128-bit Encryption.</span>
      </div>
    </div>
  );
};

export default Payments;
