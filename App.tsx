import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Payments from './components/Payments';
import FoodMenu from './components/FoodMenu';
import Transport from './components/Transport';
import Assistant from './components/Assistant';
import { FEES } from './constants';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [fees, setFees] = useState(FEES);

  const handlePayFee = (id: string) => {
    setFees(prevFees => 
      prevFees.map(fee => 
        fee.id === id ? { ...fee, status: 'PAID' as const } : fee
      )
    );
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard pendingFees={fees.filter(f => f.status !== 'PAID')} onNavigate={setActiveTab} />;
      case 'payments':
        return <Payments fees={fees} onPay={handlePayFee} />;
      case 'menu':
        return <FoodMenu />;
      case 'transport':
        return <Transport />;
      case 'assistant':
        return <Assistant />;
      default:
        return <Dashboard pendingFees={fees.filter(f => f.status !== 'PAID')} onNavigate={setActiveTab} />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
}

export default App;
