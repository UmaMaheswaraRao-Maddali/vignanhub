import React from 'react';
import { PORTALS } from '../constants';
import { ExternalLink, Bell, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Fee } from '../types';

interface DashboardProps {
  pendingFees: Fee[];
  onNavigate: (tab: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ pendingFees, onNavigate }) => {
  const pendingAmount = pendingFees.reduce((acc, fee) => acc + fee.amount, 0);

  return (
    <div className="p-4 space-y-6 animate-in fade-in duration-500">
      
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-vignan-blue to-blue-700 rounded-2xl p-6 text-white shadow-lg">
        <h2 className="text-2xl font-bold mb-1">Hello, Student!</h2>
        <p className="text-blue-100 text-sm mb-4">Term 2, 2024-2025 • CSE Dept</p>
        
        {pendingAmount > 0 ? (
           <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 flex items-center justify-between">
             <div>
               <p className="text-blue-200 text-xs uppercase font-semibold">Pending Dues</p>
               <p className="text-2xl font-bold">₹{pendingAmount.toLocaleString('en-IN')}</p>
             </div>
             <button 
                onClick={() => onNavigate('payments')}
                className="bg-vignan-gold text-blue-900 px-4 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-yellow-400 transition-colors"
             >
               Pay Now
             </button>
           </div>
        ) : (
            <div className="flex items-center space-x-2 text-green-300 bg-green-900/30 p-3 rounded-lg border border-green-500/30">
                <CheckCircle2 size={20} />
                <span className="font-medium">All fees paid up to date!</span>
            </div>
        )}
      </div>

      {/* Quick Notices */}
      <div className="space-y-3">
        <h3 className="text-lg font-bold text-gray-800 flex items-center">
            <Bell size={18} className="mr-2 text-vignan-light" />
            Latest Notices
        </h3>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 space-y-3">
            <div className="flex gap-3 items-start border-b border-gray-50 pb-3 last:border-0 last:pb-0">
                <div className="w-1.5 h-1.5 mt-2 rounded-full bg-red-500 shrink-0"></div>
                <div>
                    <p className="text-sm font-medium text-gray-900">Exam Schedule Released</p>
                    <p className="text-xs text-gray-500">Semester 4 end exams start from June 10th. Check portal for detailed timetable.</p>
                </div>
            </div>
            <div className="flex gap-3 items-start">
                <div className="w-1.5 h-1.5 mt-2 rounded-full bg-blue-500 shrink-0"></div>
                <div>
                    <p className="text-sm font-medium text-gray-900">Library Due Date Extended</p>
                    <p className="text-xs text-gray-500">All book returns extended till next Monday due to maintenance.</p>
                </div>
            </div>
        </div>
      </div>

      {/* Portals Grid */}
      <div className="space-y-3">
        <h3 className="text-lg font-bold text-gray-800 flex items-center">
            <ExternalLink size={18} className="mr-2 text-vignan-light" />
            Quick Access Portals
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {PORTALS.map((portal) => (
            <a
              key={portal.id}
              href={portal.url}
              onClick={(e) => {
                e.preventDefault();
                // In a real app, this would open InAppBrowser or external link
                alert(`Redirecting to ${portal.title}...`); 
              }}
              className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group flex flex-col justify-between h-28"
            >
              <div className="p-2 bg-blue-50 rounded-lg w-fit text-vignan-blue group-hover:bg-vignan-blue group-hover:text-white transition-colors">
                {/* Icons are purely decorative here, using simple fallback logic if needed or just styling */}
                <ExternalLink size={20} />
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 text-sm">{portal.title}</h4>
                <p className="text-[10px] text-gray-500 line-clamp-1">{portal.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>

      <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 flex items-start gap-3">
        <AlertCircle className="text-orange-500 shrink-0" size={20} />
        <div>
            <h4 className="text-sm font-bold text-orange-800">Mess Feedback</h4>
            <p className="text-xs text-orange-700 mt-1">
                Help us improve the food quality. Rate today's lunch in the Menu tab.
            </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
