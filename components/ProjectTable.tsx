
import React, { useState, useMemo } from 'react';
import { Project } from '../types';
import { Search, Edit, Trash2, CalendarIcon, ChevronLeft, ChevronRight } from './Icons';

// Exported for use in CalendarView and other components
export const initialProjects: Project[] = [
  { id: '1', name: 'Luxury Real Estate', client: 'Oceania Group', status: 'In Progress', dueDate: 'Dec 15, 2023', budget: 1500000 },
  { id: '2', name: 'Fintech App Design', client: 'Volt Systems', status: 'In Progress', dueDate: 'Nov 20, 2023', budget: 900000 },
  { id: '3', name: 'Brand Identity', client: 'Lumina Craft', status: 'Completed', dueDate: 'Oct 10, 2023', budget: 450000 },
  { id: '4', name: 'UI/UX Audit', client: 'EcoSphere', status: 'Pending', dueDate: 'Nov 05, 2023', budget: 120000 },
  { id: '5', name: '3D Visualization', client: 'Modern Arch', status: 'Pending', dueDate: 'Jan 12, 2024', budget: 850000 },
];

const StatusBadge = ({ status }: { status: string }) => {
    const colors = {
        'Completed': 'bg-black text-white dark:bg-white dark:text-black',
        'In Progress': 'bg-brand-light text-black border border-brand-border dark:bg-slate-800 dark:text-white',
        'Pending': 'bg-white text-brand-secondary border border-brand-border dark:bg-black dark:border-slate-800'
    };
    return (
        <span className={`px-4 py-1.5 text-[9px] font-black uppercase tracking-[0.2em] rounded-full transition-all duration-300 ${colors[status as keyof typeof colors]}`}>
            {status}
        </span>
    );
};

const ProjectTable: React.FC = () => {
  const [search, setSearch] = useState('');
  const filtered = initialProjects.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="bg-white dark:bg-slate-900 border border-brand-border dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm hover:border-black dark:hover:border-white transition-all duration-500">
        <div className="p-10 border-b border-brand-border dark:border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
            <div>
              <h3 className="text-sm font-black uppercase tracking-[0.3em]">Master Catalog</h3>
              <p className="text-[10px] text-brand-secondary font-bold uppercase tracking-widest mt-1">Inventory Management v2.0</p>
            </div>
            <div className="relative w-full sm:w-auto">
                <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-secondary" />
                <input 
                    type="text" 
                    placeholder="SEARCH RECORDS..." 
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="bg-transparent border-none pl-7 pr-4 py-1 text-xs font-black outline-none w-full placeholder:text-brand-border dark:placeholder:text-slate-700"
                />
            </div>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead className="text-[9px] font-black uppercase tracking-[0.3em] text-brand-secondary border-b border-brand-border dark:border-slate-800">
                    <tr>
                        <th className="px-10 py-6">Asset Identification</th>
                        <th className="px-10 py-6">Stakeholder</th>
                        <th className="px-10 py-6">State</th>
                        <th className="px-10 py-6">Timeline</th>
                        <th className="px-10 py-6 text-right">Valuation</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-brand-border dark:divide-slate-800">
                    {filtered.length > 0 ? filtered.map((p) => (
                        <tr key={p.id} className="hover:bg-brand-light dark:hover:bg-white/5 transition-all group">
                            <td className="px-10 py-7">
                              <div className="flex flex-col">
                                <span className="font-black text-xs uppercase tracking-tighter text-black dark:text-white group-hover:translate-x-1 transition-transform">{p.name}</span>
                                <span className="text-[9px] text-brand-secondary font-bold mt-1">ID: {p.id.padStart(4, '0')}</span>
                              </div>
                            </td>
                            <td className="px-10 py-7 text-xs text-black dark:text-slate-300 font-bold uppercase tracking-wide">{p.client}</td>
                            <td className="px-10 py-7"><StatusBadge status={p.status} /></td>
                            <td className="px-10 py-7 text-[10px] font-black tracking-[0.1em] opacity-60 uppercase font-mono">{p.dueDate}</td>
                            <td className="px-10 py-7 text-right">
                              <span className="font-black text-xs tracking-tighter text-black dark:text-white">₹{p.budget.toLocaleString()}</span>
                            </td>
                        </tr>
                    )) : (
                      <tr>
                        <td colSpan={5} className="px-10 py-20 text-center text-[10px] font-black uppercase tracking-[0.4em] text-brand-secondary opacity-40">
                          Zero Results Found
                        </td>
                      </tr>
                    )}
                </tbody>
            </table>
        </div>
    </div>
  );
};

export default ProjectTable;
