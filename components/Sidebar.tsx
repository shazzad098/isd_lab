
import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  UserSquare, 
  BrainCircuit, 
  BarChart3, 
  Settings as SettingsIcon,
  LogOut
} from 'lucide-react';
import { Page } from '../types';

interface SidebarProps {
  activePage: Page;
  setActivePage: (page: Page) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activePage, setActivePage }) => {
  const menuItems = [
    { name: Page.Dashboard, icon: <LayoutDashboard size={20} /> },
    { name: Page.Attendance, icon: <Users size={20} /> },
    { name: Page.Behavior, icon: <BrainCircuit size={20} /> },
    { name: Page.Reports, icon: <BarChart3 size={20} /> },
    { name: Page.Students, icon: <UserSquare size={20} /> },
    { name: Page.Settings, icon: <SettingsIcon size={20} /> },
  ];

  return (
    <aside className="w-64 h-full bg-charcoal text-offwhite flex flex-col p-6 shadow-2xl z-20">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-8 h-8 bg-teal rounded-lg flex items-center justify-center">
          <BrainCircuit className="text-offwhite" size={18} />
        </div>
        <h1 className="text-xl font-bold tracking-tight">Sentient AI</h1>
      </div>

      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.name}
            onClick={() => setActivePage(item.name)}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group ${
              activePage === item.name 
              ? 'bg-teal text-white shadow-lg shadow-teal/20' 
              : 'text-offwhite/60 hover:text-white hover:bg-white/5'
            }`}
          >
            <span className={`${activePage === item.name ? 'text-white' : 'text-offwhite/40 group-hover:text-offwhite/80'}`}>
              {item.icon}
            </span>
            <span className="text-sm font-medium">{item.name}</span>
          </button>
        ))}
      </nav>

      <div className="pt-10 mt-auto border-t border-white/5">
        <button className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-offwhite/60 hover:text-amber hover:bg-amber/5 transition-all">
          <LogOut size={20} />
          <span className="text-sm font-medium">Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
