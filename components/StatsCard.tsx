import React from 'react';
import { StatMetric } from '../types';
import { ArrowUpRight } from './Icons';

interface StatsCardProps {
  metric: StatMetric;
  index: number;
}

const StatsCard: React.FC<StatsCardProps> = ({ metric, index }) => {
  // Define color schemes based on index/type to break monotony
  const colorSchemes = [
    { // Revenue - Emerald
      bg: 'from-emerald-500/10 to-emerald-500/5',
      border: 'group-hover:border-emerald-500/50',
      text: 'text-emerald-600 dark:text-emerald-400',
      icon: 'text-emerald-500',
      trend: 'text-emerald-600 dark:text-emerald-400',
      glow: 'group-hover:shadow-emerald-500/10'
    },
    { // Views - Blue
      bg: 'from-blue-500/10 to-blue-500/5',
      border: 'group-hover:border-blue-500/50',
      text: 'text-blue-600 dark:text-blue-400',
      icon: 'text-blue-500',
      trend: 'text-blue-600 dark:text-blue-400',
      glow: 'group-hover:shadow-blue-500/10'
    },
    { // Inquiries - Violet
      bg: 'from-violet-500/10 to-violet-500/5',
      border: 'group-hover:border-violet-500/50',
      text: 'text-violet-600 dark:text-violet-400',
      icon: 'text-violet-500',
      trend: 'text-violet-600 dark:text-violet-400',
      glow: 'group-hover:shadow-violet-500/10'
    },
    { // Projects - Amber (Brand)
      bg: 'from-amber-500/10 to-amber-500/5',
      border: 'group-hover:border-amber-500/50',
      text: 'text-amber-600 dark:text-amber-400',
      icon: 'text-amber-500',
      trend: 'text-amber-600 dark:text-amber-400',
      glow: 'group-hover:shadow-amber-500/10'
    }
  ];

  const theme = colorSchemes[index % colorSchemes.length];

  return (
    <div className={`
      relative overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 
      bg-white dark:bg-slate-900/40 backdrop-blur-sm p-6
      transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${theme.border} ${theme.glow}
      group
    `}>
      {/* Background Gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${theme.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
      
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-4">
          <span className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">{metric.label}</span>
          <div className={`p-1.5 rounded-full bg-slate-100 dark:bg-slate-800/50 ${theme.icon}`}>
            {metric.trend !== 'neutral' && (
                <ArrowUpRight className={`w-3.5 h-3.5 ${metric.trend === 'down' ? 'rotate-90 text-red-500' : ''}`} />
            )}
          </div>
        </div>
        
        <div className="flex items-baseline gap-3">
          <h3 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">{metric.value}</h3>
          <span className={`text-xs font-bold px-2 py-0.5 rounded-full bg-white/50 dark:bg-slate-800/50 ${theme.trend} backdrop-blur-sm`}>
            {metric.change}
          </span>
        </div>
      </div>
    </div>
  );
};

export default StatsCard;