
import React from 'react';
import { StatMetric } from '../types';
import { ArrowUpRight } from './Icons';

interface StatsCardProps {
  metric: StatMetric;
  index: number;
}

const StatsCard: React.FC<StatsCardProps> = ({ metric, index }) => {
  return (
    <div className="relative overflow-hidden bg-white dark:bg-slate-900 border border-brand-border dark:border-slate-800 p-10 transition-all duration-500 hover:border-black dark:hover:border-white hover:scale-[1.02] hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/10 dark:hover:shadow-white/5 group rounded-[40px] shadow-sm cursor-default">
      <div className="flex flex-col h-full justify-between">
        <div>
          <span className="text-brand-secondary text-[9px] font-black uppercase tracking-[0.4em] block mb-4">{metric.label}</span>
          <h3 className="text-4xl font-black text-black dark:text-white tracking-tighter mt-2">{metric.value}</h3>
        </div>
        
        <div className="mt-12 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-2 h-2 rounded-full ${metric.trend === 'up' ? 'bg-black dark:bg-white' : 'bg-brand-secondary opacity-30 animate-pulse'}`}></div>
            <span className={`text-[11px] font-black ${metric.trend === 'up' ? 'text-black dark:text-white' : 'text-brand-secondary opacity-60'}`}>
                {metric.change}
            </span>
            <span className="text-[9px] text-brand-secondary font-black uppercase tracking-[0.1em]">Signal Strength</span>
          </div>
          <ArrowUpRight className={`w-5 h-5 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:-translate-y-1 group-hover:translate-x-1 ${metric.trend === 'down' ? 'rotate-90' : ''}`} />
        </div>
      </div>
      
      {/* Absolute subtle background pattern */}
      <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity">
        <span className="text-6xl font-black italic select-none">#{index + 1}</span>
      </div>
    </div>
  );
};

export default StatsCard;
