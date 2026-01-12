
import React, { useState } from 'react';
import { Search, Filter, MoreHorizontal, CheckCircle2, AlertCircle, TrendingUp, TrendingDown } from 'lucide-react';
import { MOCK_STUDENTS } from '../constants';

const Students: React.FC = () => {
  const [filter, setFilter] = useState('All');

  return (
    <div className="p-8 space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-beige/40 shadow-sm">
        <div className="flex items-center gap-4 flex-1 max-w-md">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal/30" size={18} />
            <input 
              type="text" 
              placeholder="Filter by name, ID, or class..." 
              className="w-full pl-10 pr-4 py-2 bg-beige/10 border border-beige/40 rounded-xl text-sm focus:outline-none focus:border-teal/40 transition-all"
            />
          </div>
          <button className="p-2 bg-beige/10 border border-beige/40 rounded-xl text-charcoal/60 hover:bg-beige/20 transition-all">
            <Filter size={18} />
          </button>
        </div>
        
        <div className="flex items-center gap-2 p-1 bg-beige/20 rounded-xl self-start md:self-auto">
          {['All', 'Consistent', 'Needs Attention'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${
                filter === tab ? 'bg-white text-charcoal shadow-sm' : 'text-charcoal/40 hover:text-charcoal'
              }`}
            >
              {tab.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-beige/40 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-beige/10 border-b border-beige/40">
            <tr>
              <th className="px-6 py-4 text-[10px] font-bold text-charcoal/40 uppercase tracking-widest">Student</th>
              <th className="px-6 py-4 text-[10px] font-bold text-charcoal/40 uppercase tracking-widest text-center">Attendance</th>
              <th className="px-6 py-4 text-[10px] font-bold text-charcoal/40 uppercase tracking-widest text-center">Avg Focus</th>
              <th className="px-6 py-4 text-[10px] font-bold text-charcoal/40 uppercase tracking-widest">Status</th>
              <th className="px-6 py-4 text-[10px] font-bold text-charcoal/40 uppercase tracking-widest">Trend</th>
              <th className="px-6 py-4 text-[10px] font-bold text-charcoal/40 uppercase tracking-widest text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-beige/20">
            {MOCK_STUDENTS.filter(s => filter === 'All' || s.status === filter).map((student) => (
              <tr key={student.id} className="hover:bg-beige/5 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={student.avatar} className="w-10 h-10 rounded-xl object-cover" />
                    <div>
                      <h4 className="text-sm font-semibold text-charcoal leading-tight">{student.name}</h4>
                      <p className="text-[10px] text-charcoal/40 font-bold uppercase tracking-tighter">ID: ST-00{student.id}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className="text-sm font-bold text-charcoal">{student.attendanceRate}%</span>
                </td>
                <td className="px-6 py-4 text-center">
                   <div className="flex flex-col items-center gap-1">
                      <span className="text-sm font-bold text-charcoal">{student.attentionScore}%</span>
                      <div className="w-16 h-1 bg-beige/30 rounded-full overflow-hidden">
                        <div className={`h-full ${student.attentionScore > 75 ? 'bg-teal' : 'bg-amber'}`} style={{ width: `${student.attentionScore}%` }}></div>
                      </div>
                   </div>
                </td>
                <td className="px-6 py-4">
                  <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    student.status === 'Consistent' ? 'bg-olive/10 text-olive' : 'bg-amber/10 text-amber'
                  }`}>
                    {student.status === 'Consistent' ? <CheckCircle2 size={12} /> : <AlertCircle size={12} />}
                    {student.status}
                  </div>
                </td>
                <td className="px-6 py-4">
                  {student.attentionScore > 70 ? (
                    <div className="flex items-center gap-1 text-teal">
                      <TrendingUp size={16} />
                      <span className="text-xs font-bold">+2.4%</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 text-amber">
                      <TrendingDown size={16} />
                      <span className="text-xs font-bold">-1.2%</span>
                    </div>
                  )}
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 text-charcoal/20 hover:text-charcoal hover:bg-beige/20 rounded-lg transition-all">
                    <MoreHorizontal size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between text-xs text-charcoal/40 font-medium bg-white p-6 rounded-2xl border border-beige/40 shadow-sm">
        <p>Showing 1 to 5 of 48 students</p>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1 rounded-lg border border-beige/60 hover:bg-beige/20 disabled:opacity-30" disabled>Previous</button>
          <button className="px-3 py-1 rounded-lg bg-teal text-white shadow-sm shadow-teal/20">1</button>
          <button className="px-3 py-1 rounded-lg border border-beige/60 hover:bg-beige/20">2</button>
          <button className="px-3 py-1 rounded-lg border border-beige/60 hover:bg-beige/20">Next</button>
        </div>
      </div>
    </div>
  );
};

export default Students;
