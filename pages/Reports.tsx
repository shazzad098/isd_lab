
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ComposedChart, Line, Area } from 'recharts';
import { FileText, TrendingUp, Users, Target } from 'lucide-react';

const Reports: React.FC = () => {
  const performanceData = [
    { month: 'Sep', attendance: 85, focus: 70, grades: 65 },
    { month: 'Oct', attendance: 92, focus: 82, grades: 78 },
    { month: 'Nov', attendance: 88, focus: 75, grades: 72 },
    { month: 'Dec', attendance: 95, focus: 88, grades: 85 },
  ];

  return (
    <div className="p-8 space-y-8 animate-in slide-in-from-right-4 duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl border border-beige/40 shadow-sm">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-charcoal">Performance Correlation</h3>
            <p className="text-sm text-charcoal/40">Attendance vs. Concentration vs. Grades</p>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E0D8" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#33333366' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#33333366' }} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none' }} />
                <Area type="monotone" dataKey="attendance" fill="#4D7C7A" fillOpacity={0.1} stroke="#4D7C7A" strokeWidth={2} />
                <Bar dataKey="focus" fill="#E5A443" radius={[4, 4, 0, 0]} barSize={20} />
                <Line type="monotone" dataKey="grades" stroke="#5B7052" strokeWidth={3} dot={{ r: 4, fill: '#5B7052' }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-charcoal text-white p-8 rounded-2xl shadow-xl flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-semibold mb-2">Quarterly Insight</h3>
            <p className="text-sm text-offwhite/40 mb-6">AI analysis of section performance</p>
            <div className="space-y-6">
              <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                <p className="text-xs text-teal font-bold uppercase mb-1">Key Observation</p>
                <p className="text-sm text-offwhite/80">A 10% increase in average focus levels during morning sessions has directly improved quiz scores by 14% this month.</p>
              </div>
              <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                <p className="text-xs text-amber font-bold uppercase mb-1">Recommendation</p>
                <p className="text-sm text-offwhite/80">Introduce interactive breaks at the 45-minute mark to combat the detected "Mid-Day Slump" in student focus.</p>
              </div>
            </div>
          </div>
          <button className="w-full mt-6 py-3 bg-teal text-white rounded-xl font-bold text-sm hover:bg-teal/90 transition-all flex items-center justify-center gap-2">
            <FileText size={16} />
            Generate Full PDF Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-beige/40 flex items-center gap-4">
          <div className="p-3 bg-teal/10 rounded-xl text-teal"><TrendingUp size={24} /></div>
          <div>
            <p className="text-[10px] font-bold text-charcoal/40 uppercase">Efficiency Gain</p>
            <p className="text-xl font-bold text-charcoal">+12.4%</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-beige/40 flex items-center gap-4">
          <div className="p-3 bg-olive/10 rounded-xl text-olive"><Users size={24} /></div>
          <div>
            <p className="text-[10px] font-bold text-charcoal/40 uppercase">Student Satisfaction</p>
            <p className="text-xl font-bold text-charcoal">94/100</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-beige/40 flex items-center gap-4">
          <div className="p-3 bg-amber/10 rounded-xl text-amber"><Target size={24} /></div>
          <div>
            <p className="text-[10px] font-bold text-charcoal/40 uppercase">Accuracy Rate</p>
            <p className="text-xl font-bold text-charcoal">99.2%</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
