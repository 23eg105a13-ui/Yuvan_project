import React, { useState } from "react";
import LandingPage from "./pages/LandingPage";
import BranchSelection from "./pages/BranchSelection";
import CustomerDashboard from "./pages/CustomerDashboard";
import StaffDashboard from "./pages/StaffDashboard";
import QueueDisplay from "./pages/QueueDisplay";
import AIChatbot from "./components/AIChatbot";
import { Users, Calendar, LayoutDashboard, Monitor, GitBranch } from "lucide-react";

const App = () => {
  const [currentView, setCurrentView] = useState('landing');
  const [selectedBranch, setSelectedBranch] = useState(null);

  const renderView = () => {
    switch (currentView) {
      case 'landing':
        return (
          <LandingPage
            onStart={() => setCurrentView('branch-select')}
            onSignIn={() => setCurrentView('staff')}
          />
        );
      case 'branch-select':
        return (
          <BranchSelection
            onBranchSelect={(branch) => {
              setSelectedBranch(branch);
              setCurrentView('customer');
            }}
            onBack={() => setCurrentView('landing')}
          />
        );
      case 'customer':
        return (
          <CustomerDashboard
            selectedBranch={selectedBranch}
            onBack={() => setCurrentView('landing')}
          />
        );
      case 'staff':
        return <StaffDashboard onBack={() => setCurrentView('landing')} />;
      case 'display':
        return <QueueDisplay onBack={() => setCurrentView('landing')} />;
      default:
        return <LandingPage onStart={() => setCurrentView('branch-select')} />;
    }
  };

  return (
    <div className="font-sans antialiased text-gray-900 overflow-x-hidden">
      {renderView()}

      {/* Dev View Switcher */}
      <div className="fixed bottom-6 right-6 flex gap-2 bg-white/90 backdrop-blur-md p-2 rounded-2xl shadow-2xl border border-gray-200 z-[100]">
        <NavBtn id="landing" current={currentView} onClick={setCurrentView} icon={Users} title="Home" />
        <NavBtn id="branch-select" current={currentView} onClick={setCurrentView} icon={GitBranch} title="Branches" />
        <NavBtn id="customer" current={currentView} onClick={setCurrentView} icon={Calendar} title="Customer" />
        <NavBtn id="staff" current={currentView} onClick={setCurrentView} icon={LayoutDashboard} title="Staff" />
        <NavBtn id="display" current={currentView} onClick={setCurrentView} icon={Monitor} title="Display" />
      </div>

      <AIChatbot />
    </div>
  );
};

const NavBtn = ({ id, current, onClick, icon: Icon, title }) => (
  <button
    onClick={() => onClick(id)}
    title={title}
    className={`p-2.5 rounded-xl transition-all ${
      current === id
        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 scale-110'
        : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'
    }`}
  >
    <Icon size={20} />
  </button>
);

export default App;
