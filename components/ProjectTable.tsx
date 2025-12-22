
import React, { useState } from 'react';
import { Project } from '../types';
import { Search, Edit, Trash2, X } from './Icons';

export const initialProjects: Project[] = [
  { id: 'PRJ-101', name: 'Wedding Photography', client: 'Sharma Residency', status: 'In Progress', dueDate: 'Dec 15, 2024', budget: 150000, category: 'Wedding' },
  { id: 'PRJ-102', name: 'Pre-Wedding Shoot', client: 'Arjun & Meera', status: 'In Progress', dueDate: 'Nov 20, 2024', budget: 40000, category: 'Pre-Wedding' },
  { id: 'PRJ-103', name: 'Portrait Session', client: 'Dr. Vivek Oberoi', status: 'Completed', dueDate: 'Oct 10, 2024', budget: 15000, category: 'Portrait' },
  { id: 'PRJ-104', name: 'Event Videography', client: 'Global Gala 2024', status: 'Pending', dueDate: 'Dec 25, 2024', budget: 90000, category: 'Event' },
  { id: 'PRJ-105', name: 'Wedding Photography', client: 'Kapoor Nuptials', status: 'Pending', dueDate: 'Jan 12, 2025', budget: 150000, category: 'Wedding' },
  { id: 'PRJ-106', name: 'Portrait Session', client: 'Riya Sen (Portfolio)', status: 'Completed', dueDate: 'Nov 05, 2024', budget: 15000, category: 'Portrait' },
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
  const filtered = initialProjects.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.client.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white dark:bg-slate-900 border border-brand-border dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm hover:border-black dark:hover:border-white transition-all duration-500">
        <div className="p-10 border-b border-brand-border dark:border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
            <div>
              <h3 className="text-sm font-black uppercase tracking-[0.3em]">Operational Pipeline</h3>
              <p className="text-[10px] text-brand-secondary font-bold uppercase tracking-widest mt-1">Smith Studio Service Matrix</p>
            </div>
            <div className="relative w-full sm:w-auto flex items-center gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-secondary" />
                  <input 
                      type="text" 
                      placeholder="FILTER BY SERVICE OR CLIENT..." 
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="bg-transparent border-none pl-7 pr-4 py-1 text-xs font-black outline-none w-full placeholder:text-brand-border dark:placeholder:text-slate-700"
                  />
                </div>
                {search && (
                  <button 
                    onClick={() => setSearch('')}
                    className="p-2 hover:bg-brand-light dark:hover:bg-slate-800 rounded-full transition-all"
                  >
                    <X className="w-3 h-3 text-brand-secondary" />
                  </button>
                )}
            </div>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead className="text-[9px] font-black uppercase tracking-[0.3em] text-brand-secondary border-b border-brand-border dark:border-slate-800">
                    <tr>
                        <th className="px-10 py-6">Service Type</th>
                        <th className="px-10 py-6">Stakeholder</th>
                        <th className="px-10 py-6">Production Status</th>
                        <th className="px-10 py-6">Target Date</th>
                        <th className="px-10 py-6 text-right">Package Valuation</th>
                        <th className="px-10 py-6 text-center">Control</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-brand-border dark:divide-slate-800">
                    {filtered.length > 0 ? filtered.map((p) => (
                        <tr key={p.id} className="hover:bg-brand-light dark:hover:bg-white/5 transition-all group">
                            <td className="px-10 py-7">
                              <div className="flex flex-col">
                                <span className="font-black text-xs uppercase tracking-tighter text-black dark:text-white group-hover:translate-x-1 transition-transform">{p.name}</span>
                                <span className="text-[9px] text-brand-secondary font-bold mt-1 uppercase tracking-widest">{p.category}</span>
                              </div>
                            </td>
                            <td className="px-10 py-7 text-xs text-black dark:text-slate-300 font-bold uppercase tracking-wide">{p.client}</td>
                            <td className="px-10 py-7"><StatusBadge status={p.status} /></td>
                            <td className="px-10 py-7 text-[10px] font-black tracking-[0.1em] opacity-60 uppercase font-mono">{p.dueDate}</td>
                            <td className="px-10 py-7 text-right">
                              <span className="font-black text-xs tracking-tighter text-black dark:text-white">₹{p.budget.toLocaleString()}</span>
                            </td>
                            <td className="px-10 py-7">
                                <div className="flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button className="text-brand-secondary hover:text-black dark:hover:text-white transition-colors" title="Edit Record">
                                        <Edit className="w-4 h-4" />
                                    </button>
                                    <button className="text-brand-secondary hover:text-rose-600 transition-colors" title="Delete Record">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    )) : (
                      <tr>
                        <td colSpan={6} className="px-10 py-32 text-center">
                          <div className="flex flex-col items-center justify-center">
                            <div className="w-12 h-12 bg-brand-light dark:bg-slate-800 rounded-full flex items-center justify-center mb-6">
                              <Search className="w-6 h-6 text-brand-secondary opacity-40" />
                            </div>
                            <p className="text-[12px] font-black uppercase tracking-[0.4em] text-brand-secondary mb-4">
                              No projects found matching your criteria
                            </p>
                            <button 
                              onClick={() => setSearch('')}
                              className="text-[10px] font-black uppercase tracking-[0.2em] px-6 py-2 border-2 border-black dark:border-white rounded-full hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all"
                            >
                              Reset Operational View
                            </button>
                          </div>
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
