
import React, { useState } from 'react';
import { Clock, UserCheck, UserMinus, AlertCircle, Download, Calendar as CalendarIcon } from 'lucide-react';
import StatsCard from '../components/StatsCard';

const Attendance: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState('2024-10-24');

  const logs = [
    { id: 1, name: 'Eleanor Vance', time: '08:45 AM', status: 'Present', method: 'Face ID' },
    { id: 2, name: 'Julian Thorne', time: '08:52 AM', status: 'Present', method: 'Face ID' },
    { id: 3, name: 'Amara Okafor', time: '09:15 AM', status: 'Late', method: 'Manual' },
    { id: 4, name: 'Silas Vane', time: '08:40 AM', status: 'Present', method: 'Face ID' },
    { id: 5, name: 'Isolde Grey', time: '-', status: 'Absent', method: '-' },
    { id: 6, name: 'Marcus Aurelius', time: '08:55 AM', status: 'Present', method: 'Face ID' },
  ];

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-charcoal">Attendance Ledger</h3>
          <p className="text-sm text-charcoal/40">Real-time check-in logs and status summaries</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-beige/60 rounded-xl text-sm font-medium text-charcoal/70 hover:bg-beige/10 transition-all">
            <Download size={16} />
            <span>Export CSV</span>
          </button>
          <input 
            type="date" 
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-4 py-2 bg-white border border-beige/60 rounded-xl text-sm font-medium text-charcoal/70 focus:outline-none focus:ring-2 focus:ring-teal/20"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard 
          label="On Time" 
          value="38" 
          subValue="82% Rate"
          icon={<UserCheck size={20} />} 
          color="bg-teal" 
        />
        <StatsCard 
          label="Late arrivals" 
          value="3" 
          subValue="Follow up needed"
          icon={<Clock size={20} />} 
          color="bg-amber" 
        />
        <StatsCard 
          label="Unexcused Absence" 
          value="2" 
          icon={<UserMinus size={20} />} 
          color="bg-charcoal" 
        />
      </div>

      <div className="bg-white rounded-2xl border border-beige/40 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-beige/10 border-b border-beige/40">
            <tr>
              <th className="px-6 py-4 text-[10px] font-bold text-charcoal/40 uppercase tracking-widest">Student</th>
              <th className="px-6 py-4 text-[10px] font-bold text-charcoal/40 uppercase tracking-widest">Timestamp</th>
              <th className="px-6 py-4 text-[10px] font-bold text-charcoal/40 uppercase tracking-widest text-center">Status</th>
              <th className="px-6 py-4 text-[10px] font-bold text-charcoal/40 uppercase tracking-widest text-right">Auth Method</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-beige/20 text-sm">
            {logs.map((log) => (
              <tr key={log.id} className="hover:bg-beige/5 transition-colors">
                <td className="px-6 py-4 font-semibold text-charcoal">{log.name}</td>
                <td className="px-6 py-4 text-charcoal/60">{log.time}</td>
                <td className="px-6 py-4 text-center">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    log.status === 'Present' ? 'bg-teal/10 text-teal' : 
                    log.status === 'Late' ? 'bg-amber/10 text-amber' : 'bg-charcoal/5 text-charcoal/40'
                  }`}>
                    {log.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right text-charcoal/40 font-medium">{log.method}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Attendance;
