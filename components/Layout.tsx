import React from 'react';
import { Home, IndianRupee, Utensils, Bus, MessageSquare } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'dashboard', icon: Home, label: 'Home' },
    { id: 'payments', icon: IndianRupee, label: 'Pay' },
    { id: 'menu', icon: Utensils, label: 'Menu' },
    { id: 'transport', icon: Bus, label: 'Bus' },
    { id: 'assistant', icon: MessageSquare, label: 'Chat' },
  ];

  return (
    <div className="flex flex-col h-screen bg-gray-50 overflow-hidden">
      {/* Top Header */}
      <header className="bg-vignan-blue text-white p-4 shadow-md z-10 sticky top-0">
        <div className="flex justify-between items-center max-w-4xl mx-auto w-full">
            <div>
                <h1 className="text-xl font-bold tracking-tight">VignanHub</h1>
                <p className="text-xs text-blue-200">University Companion</p>
            </div>
            <div className="h-8 w-8 rounded-full bg-blue-700 flex items-center justify-center text-xs font-bold border border-blue-500">
                ST
            </div>
        </div>
      </header>

      {/* Main Content Area - Scrollable */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden pb-20 w-full max-w-4xl mx-auto">
        {children}
      </main>

      {/* Bottom Navigation Bar - Mobile First */}
      <nav className="bg-white border-t border-gray-200 fixed bottom-0 w-full z-20 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
        <div className="flex justify-around items-center h-16 max-w-4xl mx-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors duration-200 ${
                activeTab === item.id
                  ? 'text-vignan-blue'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <item.icon
                size={22}
                strokeWidth={activeTab === item.id ? 2.5 : 2}
                className={activeTab === item.id ? 'transform scale-110 transition-transform' : ''}
              />
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
};

export default Layout;
