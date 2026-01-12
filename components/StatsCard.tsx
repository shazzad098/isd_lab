
import React from 'react';

interface StatsCardProps {
  label: string;
  value: string | number;
  subValue?: string;
  icon: React.ReactNode;
  color: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ label, value, subValue, icon, color }) => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-beige/40 shadow-sm hover:shadow-md transition-all group">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-xl ${color} bg-opacity-10 transition-transform group-hover:scale-110`}>
          {React.cloneElement(icon as React.ReactElement, { className: `text-${color.replace('bg-', '')}` })}
        </div>
        {subValue && (
          <span className="text-[10px] font-bold text-olive uppercase bg-olive/5 px-2 py-1 rounded-full">
            {subValue}
          </span>
        )}
      </div>
      <p className="text-charcoal/50 text-xs font-medium uppercase tracking-wider mb-1">{label}</p>
      <h3 className="text-3xl font-bold text-charcoal">{value}</h3>
    </div>
  );
};

export default StatsCard;
