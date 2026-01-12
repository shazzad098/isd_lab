
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Behavior from './pages/Behavior';
import Students from './pages/Students';
import Attendance from './pages/Attendance';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import { Page } from './types';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>(Page.Dashboard);

  const renderContent = () => {
    switch (activePage) {
      case Page.Dashboard:
        return <Dashboard />;
      case Page.Behavior:
        return <Behavior />;
      case Page.Students:
        return <Students />;
      case Page.Attendance:
        return <Attendance />;
      case Page.Reports:
        return <Reports />;
      case Page.Settings:
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      
      <main className="flex-1 flex flex-col min-w-0 h-full overflow-hidden bg-offwhite">
        <Header title={activePage} />
        
        <div className="flex-1 overflow-y-auto custom-scrollbar relative">
           {/* Subtle decorative background pattern */}
           <div className="absolute inset-0 opacity-[0.03] pointer-events-none select-none">
             <div className="h-full w-full" style={{ backgroundImage: 'radial-gradient(#333 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
           </div>

           <div className="relative z-0">
             {renderContent()}
           </div>
        </div>
      </main>
    </div>
  );
};

export default App;
