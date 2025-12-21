import React from 'react';
import { StatMetric } from '../types';
import { ArrowUpRight } from './Icons';

interface StatsCardProps {
  metric: StatMetric;
  index: number;
}

const StatsCard: React.FC<StatsCardProps> = ({ metric, index }) => {
  return (
    <div className="relative overflow-hidden bg-white dark:bg-slate-900 border border-brand-border dark:border-slate-800 p-8 transition-all hover:border-black dark:hover:border-white group rounded-3xl">
      <div className="flex flex-col h-full justify-between">
        <div>
          <span className="text-brand-secondary text-[10px] font-black uppercase tracking-[0.2em]">{metric.label}</span>
          <h3 className="text-3xl font-black text-black dark:text-white tracking-tight mt-2">{metric.value}</h3>
        </div>
        
        <div className="mt-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className={`text-[11px] font-black ${metric.trend === 'up' ? 'text-black dark:text-white' : 'text-brand-secondary opacity-50'}`}>
                {metric.change}
            </span>
            <span className="text-[9px] text-brand-secondary font-bold uppercase tracking-widest">Growth</span>
          </div>
          <ArrowUpRight className={`w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity ${metric.trend === 'down' ? 'rotate-90' : ''}`} />
        </div>
      </div>
    </div>
  );
};

export default StatsCard;