
import React from 'react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip,
  Legend
} from 'recharts';
import { Brain, Smile, Frown, Coffee, Zap } from 'lucide-react';
import { EMOTION_DISTRIBUTION, MOCK_STUDENTS } from '../constants';

const Behavior: React.FC = () => {
  return (
    <div className="p-8 space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Pie Chart: Emotional Distribution */}
        <div className="bg-white p-8 rounded-2xl border border-beige/40 shadow-sm flex flex-col">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-charcoal">Real-time Sentiments</h3>
            <p className="text-sm text-charcoal/40">Aggregate emotional state of the class</p>
          </div>
          
          <div className="flex-1 h-[250px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={EMOTION_DISTRIBUTION}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {EMOTION_DISTRIBUTION.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-6">
            {EMOTION_DISTRIBUTION.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                <span className="text-xs font-medium text-charcoal/60">{item.name}</span>
                <span className="text-xs font-bold text-charcoal ml-auto">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Attention Over Time */}
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-beige/40 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-semibold text-charcoal">Classroom Energy Score</h3>
              <p className="text-sm text-charcoal/40">Average concentration levels over last 2 hours</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-teal rounded-full animate-pulse"></span>
              <span className="text-[10px] font-bold text-teal uppercase tracking-widest">Live Monitoring</span>
            </div>
          </div>

          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { time: '09:00', focus: 85 },
                { time: '09:15', focus: 88 },
                { time: '09:30', focus: 92 },
                { time: '09:45', focus: 75 },
                { time: '10:00', focus: 60 },
                { time: '10:15', focus: 82 },
                { time: '10:30', focus: 78 },
                { time: '10:45', focus: 85 },
              ]}>
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#33333366' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#33333366' }} />
                <Tooltip 
                  cursor={{ fill: '#FDFBF7' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="focus" fill="#4D7C7A" radius={[4, 4, 0, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <BehaviorInsightCard 
          icon={<Smile className="text-teal" size={24} />} 
          label="High Morale" 
          value="78%" 
          description="Class overall seems content and collaborative today."
        />
        <BehaviorInsightCard 
          icon={<Brain className="text-olive" size={24} />} 
          label="Deep Focus" 
          value="12 mins" 
          description="Avg time spent in uninterrupted high-focus state."
        />
        <BehaviorInsightCard 
          icon={<Coffee className="text-amber" size={24} />} 
          label="Mid-Day Slump" 
          value="10:00 AM" 
          description="Focus dip detected during this period historically."
        />
        <BehaviorInsightCard 
          icon={<Zap className="text-teal" size={24} />} 
          label="Response Rate" 
          value="94%" 
          description="High engagement in interactive Q&A sessions."
        />
      </div>

      {/* Student Specific Behavior Grid */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-charcoal">Individual Behavior Profiles</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {MOCK_STUDENTS.map((student) => (
            <div key={student.id} className="bg-white p-6 rounded-2xl border border-beige/40 shadow-sm hover:scale-[1.02] transition-all">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="relative">
                  <img src={student.avatar} alt={student.name} className="w-16 h-16 rounded-2xl object-cover ring-2 ring-beige/40" />
                  <div className={`absolute -bottom-1 -right-1 p-1 rounded-lg border-2 border-white ${student.emotion === 'Focused' ? 'bg-teal' : student.emotion === 'Distracted' ? 'bg-amber' : 'bg-charcoal'}`}>
                    {student.emotion === 'Focused' ? <Zap size={10} className="text-white" /> : <Smile size={10} className="text-white" />}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-charcoal">{student.name}</h4>
                  <p className="text-[10px] text-charcoal/40 font-bold uppercase tracking-widest">{student.emotion}</p>
                </div>
                <div className="w-full space-y-2">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-charcoal/40 font-bold">ATTENTION LEVEL</span>
                    <span className="text-charcoal font-bold">{student.attentionScore}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-beige/30 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-1000 ${student.attentionScore > 80 ? 'bg-teal' : student.attentionScore > 50 ? 'bg-olive' : 'bg-amber'}`} 
                      style={{ width: `${student.attentionScore}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

interface BehaviorInsightCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  description: string;
}

const BehaviorInsightCard: React.FC<BehaviorInsightCardProps> = ({ icon, label, value, description }) => (
  <div className="bg-white p-6 rounded-2xl border border-beige/40 shadow-sm">
    <div className="flex items-center gap-4 mb-4">
      <div className="p-3 bg-beige/20 rounded-xl">{icon}</div>
      <div>
        <h4 className="text-xs font-bold text-charcoal/40 uppercase tracking-widest">{label}</h4>
        <p className="text-xl font-bold text-charcoal">{value}</p>
      </div>
    </div>
    <p className="text-xs text-charcoal/60 leading-relaxed">{description}</p>
  </div>
);

export default Behavior;
