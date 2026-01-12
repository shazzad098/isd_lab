
import React from 'react';
import { 
  Users, 
  UserPlus, 
  UserMinus, 
  Clock, 
  Target,
  ArrowUpRight
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import StatsCard from '../components/StatsCard';
import { ATTENDANCE_TREND, MOCK_STUDENTS } from '../constants';

const Dashboard: React.FC = () => {
  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          label="Total Students" 
          value="48" 
          icon={<Users size={20} />} 
          color="bg-charcoal" 
        />
        <StatsCard 
          label="Present Today" 
          value="41" 
          subValue="+4% from avg"
          icon={<UserPlus size={20} />} 
          color="bg-teal" 
        />
        <StatsCard 
          label="Absent" 
          value="5" 
          subValue="2 Sick leave"
          icon={<UserMinus size={20} />} 
          color="bg-amber" 
        />
        <StatsCard 
          label="Late Arrival" 
          value="2" 
          icon={<Clock size={20} />} 
          color="bg-olive" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-beige/40 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-semibold text-charcoal">Attendance Trends</h3>
              <p className="text-sm text-charcoal/40">Daily activity for the current week</p>
            </div>
            <button className="text-xs font-bold text-teal hover:underline flex items-center gap-1">
              FULL REPORT <ArrowUpRight size={14} />
            </button>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ATTENDANCE_TREND}>
                <defs>
                  <linearGradient id="colorPresent" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4D7C7A" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4D7C7A" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E0D8" />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#33333366' }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#33333366' }} 
                />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '12px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                    backgroundColor: '#333333',
                    color: '#FDFBF7'
                  }}
                  itemStyle={{ color: '#FDFBF7' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="present" 
                  stroke="#4D7C7A" 
                  strokeWidth={3} 
                  fillOpacity={1} 
                  fill="url(#colorPresent)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Attention Widget */}
        <div className="bg-charcoal text-white p-8 rounded-2xl shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Target className="text-teal" size={20} />
              <h3 className="text-lg font-semibold">Average Attention</h3>
            </div>
            <p className="text-sm text-offwhite/40 mb-8">AI-calculated focus metric per session</p>
            
            <div className="flex flex-col items-center py-6">
              <div className="relative w-32 h-32 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="58"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    className="text-white/10"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="58"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={364}
                    strokeDashoffset={364 - (364 * 82) / 100}
                    className="text-teal transition-all duration-1000 ease-out"
                  />
                </svg>
                <span className="absolute text-3xl font-bold">82%</span>
              </div>
              <p className="mt-6 text-sm font-medium text-offwhite/80">Maintaining High Engagement</p>
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-offwhite/40 uppercase tracking-widest font-bold">Peak Concentration</span>
              <span className="text-teal font-bold">09:45 AM</span>
            </div>
            <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
              <div className="w-[82%] h-full bg-teal"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Alerts / Quick List */}
      <div className="bg-white rounded-2xl border border-beige/40 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-beige/40 flex items-center justify-between">
          <h3 className="font-semibold text-charcoal">Anomalous Engagement Detected</h3>
          <span className="text-[10px] font-bold text-amber bg-amber/10 px-3 py-1 rounded-full uppercase">AI Insight</span>
        </div>
        <div className="divide-y divide-beige/20">
          {MOCK_STUDENTS.filter(s => s.status === 'Needs Attention').map(student => (
            <div key={student.id} className="p-4 flex items-center justify-between hover:bg-beige/10 transition-colors">
              <div className="flex items-center gap-4">
                <img src={student.avatar} className="w-10 h-10 rounded-xl object-cover" />
                <div>
                  <h4 className="text-sm font-semibold text-charcoal">{student.name}</h4>
                  <p className="text-xs text-charcoal/40">Engagement dropped by 15% in the last 15m</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className={`px-2 py-1 rounded-lg text-[10px] font-bold ${student.emotion === 'Distracted' ? 'bg-amber/10 text-amber' : 'bg-charcoal/5 text-charcoal/40'}`}>
                  {student.emotion.toUpperCase()}
                </span>
                <button className="text-xs font-bold text-teal hover:bg-teal/5 px-3 py-1 rounded-lg transition-all border border-teal/20">
                  Notify Parent
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
