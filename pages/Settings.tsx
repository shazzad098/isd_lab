
import React, { useState } from 'react';
import { User, Bell, Shield, Eye, Save, Mail, Globe } from 'lucide-react';

const Settings: React.FC = () => {
  const [notifications, setNotifications] = useState(true);
  const [sensitivity, setSensitivity] = useState(75);

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500 max-w-4xl">
      <div className="bg-white rounded-2xl border border-beige/40 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-beige/40 bg-beige/5">
          <h3 className="font-semibold text-charcoal flex items-center gap-2">
            <User size={18} className="text-teal" />
            Personal Profile
          </h3>
        </div>
        <div className="p-6 space-y-6">
          <div className="flex items-center gap-6">
            <img 
              src="https://picsum.photos/seed/admin/100/100" 
              className="w-20 h-20 rounded-2xl object-cover ring-4 ring-teal/5"
            />
            <button className="px-4 py-2 bg-beige/20 text-charcoal text-xs font-bold rounded-xl border border-beige/60 hover:bg-beige/30 transition-all">
              Change Avatar
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-charcoal/40 uppercase">Full Name</label>
              <input type="text" defaultValue="Prof. Aris" className="w-full px-4 py-2 bg-offwhite border border-beige/60 rounded-xl text-sm focus:outline-none focus:border-teal/50" />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-charcoal/40 uppercase">Email Address</label>
              <input type="email" defaultValue="aris@sentient-academy.edu" className="w-full px-4 py-2 bg-offwhite border border-beige/60 rounded-xl text-sm focus:outline-none focus:border-teal/50" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-beige/40 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-beige/40 bg-beige/5">
          <h3 className="font-semibold text-charcoal flex items-center gap-2">
            <Eye size={18} className="text-olive" />
            AI Monitoring Configuration
          </h3>
        </div>
        <div className="p-6 space-y-8">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm font-semibold text-charcoal">Distraction Sensitivity</p>
                <p className="text-xs text-charcoal/40">Adjust how strictly the AI flags distracted behavior</p>
              </div>
              <span className="text-sm font-bold text-teal">{sensitivity}%</span>
            </div>
            <input 
              type="range" 
              value={sensitivity} 
              onChange={(e) => setSensitivity(parseInt(e.target.value))}
              className="w-full h-1.5 bg-beige/40 rounded-full appearance-none accent-teal cursor-pointer" 
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber/10 rounded-lg text-amber"><Bell size={18} /></div>
              <div>
                <p className="text-sm font-semibold text-charcoal">Real-time Alert Notifications</p>
                <p className="text-xs text-charcoal/40">Push alerts when focus drops below 30%</p>
              </div>
            </div>
            <button 
              onClick={() => setNotifications(!notifications)}
              className={`w-12 h-6 rounded-full transition-all relative ${notifications ? 'bg-teal' : 'bg-beige'}`}
            >
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${notifications ? 'left-7' : 'left-1'}`}></div>
            </button>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <button className="px-6 py-2 text-sm font-bold text-charcoal/60 hover:text-charcoal transition-all">Discard Changes</button>
        <button className="flex items-center gap-2 px-8 py-2 bg-teal text-white rounded-xl font-bold text-sm hover:bg-teal/90 shadow-lg shadow-teal/10 transition-all">
          <Save size={16} />
          Save Preferences
        </button>
      </div>
    </div>
  );
};

export default Settings;
