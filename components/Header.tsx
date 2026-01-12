
import React, { useState, useRef, useEffect } from 'react';
import { Calendar, Search, Bell, X, Info, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface HeaderProps {
  title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  
  const calendarRef = useRef<HTMLDivElement>(null);
  const bellRef = useRef<HTMLDivElement>(null);

  // Close popups when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (calendarRef.current && !calendarRef.current.contains(event.target as Node)) {
        setIsCalendarOpen(false);
      }
      if (bellRef.current && !bellRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const notifications = [
    { id: 1, type: 'alert', text: 'Amara Okafor focus dropped to 30%', time: '2m ago', icon: <AlertTriangle className="text-amber" size={14} /> },
    { id: 2, type: 'info', text: 'Daily attendance report is ready', time: '1h ago', icon: <Info className="text-teal" size={14} /> },
    { id: 3, type: 'success', text: 'System backup completed', time: '3h ago', icon: <CheckCircle2 className="text-olive" size={14} /> },
  ];

  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <header className="h-20 flex items-center justify-between px-8 bg-offwhite/80 backdrop-blur-sm sticky top-0 z-30 border-b border-beige/40">
      <div>
        <h2 className="text-2xl font-semibold text-charcoal">{title}</h2>
        <p className="text-xs text-charcoal/40 font-medium">Monitoring Academy Section A</p>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal/30 group-focus-within:text-teal transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search records..." 
            className="pl-10 pr-4 py-2 bg-beige/20 border border-beige/60 rounded-xl text-sm focus:outline-none focus:border-teal/50 focus:ring-4 focus:ring-teal/5 w-64 transition-all"
          />
        </div>

        {/* Calendar Popup Trigger */}
        <div className="relative" ref={calendarRef}>
          <button 
            onClick={() => {
              setIsCalendarOpen(!isCalendarOpen);
              setIsNotificationsOpen(false);
            }}
            className={`flex items-center gap-2 px-4 py-2 bg-white border border-beige/60 rounded-xl text-sm font-medium transition-all ${isCalendarOpen ? 'ring-2 ring-teal/20 border-teal/40 text-teal' : 'text-charcoal/70 hover:bg-beige/10'}`}
          >
            <Calendar size={16} />
            <span>Oct 24, 2024</span>
          </button>

          {isCalendarOpen && (
            <div className="absolute top-12 right-0 w-64 bg-white border border-beige/60 rounded-2xl shadow-xl p-4 animate-in fade-in zoom-in-95 duration-200 z-50">
              <div className="flex items-center justify-between mb-4 border-b border-beige/20 pb-2">
                <span className="text-xs font-bold text-charcoal uppercase tracking-widest">October 2024</span>
                <div className="flex gap-1">
                  <button className="p-1 hover:bg-beige/20 rounded-lg text-charcoal/40"><X size={14} onClick={() => setIsCalendarOpen(false)} /></button>
                </div>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center">
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
                  <span key={d} className="text-[10px] font-bold text-charcoal/30 mb-1">{d}</span>
                ))}
                {days.map(day => (
                  <button 
                    key={day} 
                    className={`text-[11px] h-7 w-7 flex items-center justify-center rounded-lg transition-colors ${day === 24 ? 'bg-teal text-white shadow-sm' : 'hover:bg-beige/20 text-charcoal/60'}`}
                  >
                    {day}
                  </button>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-beige/20 text-center">
                <button className="text-[10px] font-bold text-teal uppercase tracking-widest hover:underline">Select Custom Range</button>
              </div>
            </div>
          )}
        </div>

        {/* Notifications Popup Trigger */}
        <div className="relative" ref={bellRef}>
          <button 
            onClick={() => {
              setIsNotificationsOpen(!isNotificationsOpen);
              setIsCalendarOpen(false);
            }}
            className={`p-2 bg-white border border-beige/60 rounded-xl transition-all ${isNotificationsOpen ? 'ring-2 ring-teal/20 border-teal/40 text-teal' : 'text-charcoal/60 hover:text-charcoal'}`}
          >
            <Bell size={20} />
          </button>
          {!isNotificationsOpen && <span className="absolute top-0 right-0 w-2 h-2 bg-amber rounded-full border-2 border-offwhite"></span>}

          {isNotificationsOpen && (
            <div className="absolute top-12 right-0 w-80 bg-white border border-beige/60 rounded-2xl shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200 z-50">
              <div className="p-4 border-b border-beige/20 bg-beige/5 flex items-center justify-between">
                <h4 className="text-sm font-bold text-charcoal">Notifications</h4>
                <button className="text-[10px] font-bold text-teal hover:underline uppercase tracking-wider">Mark all read</button>
              </div>
              <div className="divide-y divide-beige/20 max-h-96 overflow-y-auto">
                {notifications.map((n) => (
                  <div key={n.id} className="p-4 flex gap-3 hover:bg-beige/5 transition-colors cursor-pointer group">
                    <div className="mt-0.5 p-2 bg-beige/10 rounded-lg group-hover:bg-white transition-colors">
                      {n.icon}
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-charcoal/80 font-medium leading-relaxed">{n.text}</p>
                      <p className="text-[10px] text-charcoal/30 mt-1 font-bold">{n.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-3 bg-beige/5 border-t border-beige/20 text-center">
                <button className="text-[10px] font-bold text-charcoal/40 uppercase tracking-widest hover:text-charcoal transition-colors">View All Notifications</button>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3 pl-4 border-l border-beige/60">
          <div className="text-right">
            <p className="text-sm font-semibold text-charcoal leading-tight">Prof. Aris</p>
            <p className="text-[10px] text-charcoal/40 font-bold uppercase tracking-wider">Administrator</p>
          </div>
          <img 
            src="https://picsum.photos/seed/admin/100/100" 
            alt="Profile" 
            className="w-10 h-10 rounded-xl object-cover ring-2 ring-teal/20"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
