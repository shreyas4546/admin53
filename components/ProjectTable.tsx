
import React, { useState } from 'react';
import { Project } from '../types';
import { Search, Edit, Trash2, X, Check } from './Icons';

export const initialProjectsData: Project[] = [
  { id: 'PRJ-101', name: 'Wedding Photography', client: 'Sharma Residency', status: 'In Progress', dueDate: 'Dec 15, 2024', budget: 150000, category: 'Wedding' },
  { id: 'PRJ-102', name: 'Pre-Wedding Shoot', client: 'Arjun & Meera', status: 'In Progress', dueDate: 'Nov 20, 2024', budget: 40000, category: 'Pre-Wedding' },
  { id: 'PRJ-103', name: 'Portrait Session', client: 'Dr. Vivek Oberoi', status: 'Completed', dueDate: 'Oct 10, 2024', budget: 15000, category: 'Portrait' },
  { id: 'PRJ-104', name: 'Event Videography', client: 'Global Gala 2024', status: 'Pending', dueDate: 'Dec 25, 2024', budget: 90000, category: 'Event' },
  { id: 'PRJ-105', name: 'Wedding Photography', client: 'Kapoor Nuptials', status: 'Pending', dueDate: 'Jan 12, 2025', budget: 150000, category: 'Wedding' },
  { id: 'PRJ-106', name: 'Portrait Session', client: 'Riya Sen (Portfolio)', status: 'Completed', dueDate: 'Nov 05, 2024', budget: 15000, category: 'Portrait' },
  { id: 'PRJ-107', name: 'Corporate Headshots', client: 'Tech Global Inc', status: 'Pending', dueDate: 'Jan 20, 2025', budget: 65000, category: 'Corporate' },
  { id: 'PRJ-108', name: 'Fashion Editorial', client: 'Vogue India', status: 'In Progress', dueDate: 'Feb 05, 2025', budget: 120000, category: 'Portrait' },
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
  const [projects, setProjects] = useState<Project[]>(initialProjectsData);
  const [search, setSearch] = useState('');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const filtered = projects.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.client.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  const toggleSelectAll = () => {
    if (selectedIds.size === filtered.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filtered.map(p => p.id)));
    }
  };

  const toggleSelectRow = (id: string) => {
    const next = new Set(selectedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelectedIds(next);
  };

  const handleBulkDelete = () => {
    if (confirm(`Delete ${selectedIds.size} selected projects?`)) {
      setProjects(prev => prev.filter(p => !selectedIds.has(p.id)));
      setSelectedIds(new Set());
    }
  };

  const handleBulkComplete = () => {
    setProjects(prev => prev.map(p => 
      selectedIds.has(p.id) ? { ...p, status: 'Completed' } : p
    ));
    setSelectedIds(new Set());
  };

  const isAllSelected = filtered.length > 0 && selectedIds.size === filtered.length;

  return (
    <div className="bg-white dark:bg-slate-900 border border-brand-border dark:border-slate-800 rounded-[30px] md:rounded-[40px] overflow-hidden shadow-sm hover:border-black dark:hover:border-white transition-all duration-500 relative">
        
        {/* Bulk Action Header Overlay */}
        <div className={`absolute top-0 left-0 right-0 z-30 bg-black dark:bg-white text-white dark:text-black px-4 md:px-10 min-h-[88px] flex flex-col md:flex-row items-center justify-between gap-4 py-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${selectedIds.size > 0 ? 'translate-y-0' : '-translate-y-full'}`}>
            <div className="flex items-center gap-4 md:gap-8 w-full md:w-auto">
                <button onClick={() => setSelectedIds(new Set())} className="hover:scale-110 transition-transform p-2">
                    <X className="w-5 h-5" />
                </button>
                <div className="flex flex-col">
                    <span className="text-[12px] md:text-[14px] font-black uppercase tracking-widest">{selectedIds.size} Records Selected</span>
                    <span className="text-[8px] font-bold uppercase tracking-[0.4em] opacity-50">Bulk Operations Mode Active</span>
                </div>
            </div>
            <div className="flex items-center gap-2 md:gap-4 w-full md:w-auto overflow-x-auto no-scrollbar pb-2 md:pb-0">
                <button 
                    onClick={handleBulkComplete}
                    className="flex-1 md:flex-none px-4 md:px-8 py-3 bg-white/10 dark:bg-black/5 hover:bg-white dark:hover:bg-black hover:text-black dark:hover:text-white border border-white/20 dark:border-black/20 text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] transition-all whitespace-nowrap"
                >
                    Mark Completed
                </button>
                <button 
                    onClick={handleBulkDelete}
                    className="flex-1 md:flex-none px-4 md:px-8 py-3 bg-rose-600 hover:bg-rose-700 text-white border-none text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] transition-all shadow-xl whitespace-nowrap"
                >
                    Delete Selected
                </button>
            </div>
        </div>

        {/* Filter Bar */}
        <div className="p-6 md:p-10 border-b border-brand-border dark:border-slate-800 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 bg-white dark:bg-slate-900 relative z-20">
            <div className="w-full lg:w-auto">
              <h3 className="text-sm font-black uppercase tracking-[0.3em]">Operational Pipeline</h3>
              <p className="text-[10px] text-brand-secondary font-bold uppercase tracking-widest mt-1">Smith Studio Service Matrix</p>
            </div>
            <div className="relative w-full lg:w-96 flex items-center gap-4">
                <div className="relative flex-1 bg-brand-light dark:bg-black/30 rounded-full px-4 border border-transparent focus-within:border-black dark:focus-within:border-white transition-all">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-secondary" />
                  <input 
                      type="text" 
                      placeholder="FILTER PIPELINE..." 
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="bg-transparent border-none pl-7 pr-4 py-3 text-[10px] font-black outline-none w-full placeholder:text-brand-border dark:placeholder:text-slate-700 uppercase tracking-widest"
                  />
                  {search && (
                    <button 
                      onClick={() => setSearch('')}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-white dark:hover:bg-slate-800 rounded-full transition-all"
                    >
                      <X className="w-3 h-3 text-brand-secondary" />
                    </button>
                  )}
                </div>
                <button onClick={toggleSelectAll} className="flex lg:hidden items-center justify-center p-3 border-2 border-black dark:border-white rounded-full">
                    <Check className={`w-4 h-4 transition-opacity ${isAllSelected ? 'opacity-100' : 'opacity-20'}`} />
                </button>
            </div>
        </div>

        {/* Mobile Grid View (Hidden on Tablet/Desktop) */}
        <div className="block md:hidden p-6 space-y-4">
            {filtered.length > 0 ? filtered.map((p) => {
                const isSelected = selectedIds.has(p.id);
                return (
                    <div 
                        key={p.id}
                        className={`p-6 border rounded-[24px] transition-all relative ${isSelected ? 'bg-black/5 dark:bg-white/5 border-black dark:border-white shadow-lg' : 'bg-white dark:bg-slate-900 border-brand-border dark:border-slate-800'}`}
                        onClick={() => toggleSelectRow(p.id)}
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div className="flex flex-col">
                                <span className="text-[14px] font-black uppercase tracking-tight text-black dark:text-white">{p.name}</span>
                                <span className="text-[10px] text-brand-secondary font-bold uppercase tracking-widest mt-1">{p.category}</span>
                            </div>
                            <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all ${isSelected ? 'bg-black dark:bg-white border-black dark:border-white' : 'border-brand-border dark:border-slate-700'}`}>
                                {isSelected && <Check className="w-3 h-3 text-white dark:text-black" />}
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-6">
                            <div>
                                <p className="text-[8px] font-black text-brand-secondary uppercase tracking-widest mb-1">Stakeholder</p>
                                <p className="text-[11px] font-bold text-black dark:text-white uppercase truncate">{p.client}</p>
                            </div>
                            <div>
                                <p className="text-[8px] font-black text-brand-secondary uppercase tracking-widest mb-1">Target Date</p>
                                <p className="text-[11px] font-bold text-black dark:text-white font-mono">{p.dueDate}</p>
                            </div>
                        </div>

                        <div className="flex items-center justify-between border-t border-brand-border/30 dark:border-slate-800/30 pt-4">
                            <StatusBadge status={p.status} />
                            <div className="text-right">
                                <p className="text-[8px] font-black text-brand-secondary uppercase tracking-widest mb-1">Valuation</p>
                                <p className="text-[14px] font-black text-black dark:text-white">₹{p.budget.toLocaleString()}</p>
                            </div>
                        </div>

                        {/* Mobile Actions Overlay */}
                        <div className="flex gap-4 mt-6">
                             <button className="flex-1 py-3 bg-brand-light dark:bg-black border border-brand-border dark:border-slate-800 rounded-full text-[9px] font-black uppercase tracking-widest flex items-center justify-center gap-2">
                                <Edit className="w-3.5 h-3.5" /> Modify
                             </button>
                             <button 
                                onClick={(e) => {
                                    e.stopPropagation();
                                    if(confirm('Delete this record?')) setProjects(prev => prev.filter(item => item.id !== p.id));
                                }}
                                className="flex-1 py-3 border border-rose-500/20 text-rose-500 rounded-full text-[9px] font-black uppercase tracking-widest flex items-center justify-center gap-2"
                             >
                                <Trash2 className="w-3.5 h-3.5" /> Delete
                             </button>
                        </div>
                    </div>
                );
            }) : (
                <div className="py-20 text-center text-brand-secondary opacity-50 uppercase font-black text-[10px] tracking-[0.4em]">
                    Empty Matrix
                </div>
            )}
        </div>

        {/* Desktop Table View (Hidden on Mobile) */}
        <div className="hidden md:block overflow-auto max-h-[600px] custom-scrollbar">
            <table className="w-full text-left table-fixed min-w-[1000px] border-separate border-spacing-0">
                <thead className="sticky top-0 z-10 text-[9px] font-black uppercase tracking-[0.3em] text-brand-secondary">
                    <tr className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md">
                        <th className="px-10 py-6 w-20 border-b border-brand-border dark:border-slate-800">
                            <button 
                                onClick={toggleSelectAll}
                                className={`w-5 h-5 flex items-center justify-center border-2 transition-all ${isAllSelected ? 'bg-black dark:bg-white border-black dark:border-white' : 'border-brand-border dark:border-slate-700 hover:border-black dark:hover:border-white'}`}
                            >
                                {isAllSelected && <Check className="w-3 h-3 text-white dark:text-black" />}
                            </button>
                        </th>
                        <th className="px-10 py-6 w-1/4 border-b border-brand-border dark:border-slate-800">Service Type</th>
                        <th className="px-10 py-6 border-b border-brand-border dark:border-slate-800">Stakeholder</th>
                        <th className="px-10 py-6 border-b border-brand-border dark:border-slate-800">Production Status</th>
                        <th className="px-10 py-6 border-b border-brand-border dark:border-slate-800">Target Date</th>
                        <th className="px-10 py-6 text-right border-b border-brand-border dark:border-slate-800">Package Valuation</th>
                        <th className="px-10 py-6 text-center w-32 border-b border-brand-border dark:border-slate-800">Control</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-brand-border dark:divide-slate-800">
                    {filtered.length > 0 ? filtered.map((p) => {
                        const isSelected = selectedIds.has(p.id);
                        return (
                            <tr 
                                key={p.id} 
                                className={`transition-all group ${isSelected ? 'bg-black/5 dark:bg-white/5' : 'hover:bg-brand-light dark:hover:bg-white/5'}`}
                            >
                                <td className="px-10 py-7">
                                    <button 
                                        onClick={() => toggleSelectRow(p.id)}
                                        className={`w-5 h-5 flex items-center justify-center border-2 transition-all ${isSelected ? 'bg-black dark:bg-white border-black dark:border-white' : 'border-brand-border dark:border-slate-700 group-hover:border-black dark:group-hover:border-white'}`}
                                    >
                                        {isSelected && <Check className="w-3 h-3 text-white dark:text-black" />}
                                    </button>
                                </td>
                                <td className="px-10 py-7">
                                  <div className="flex flex-col truncate">
                                    <span className="font-black text-xs uppercase tracking-tighter text-black dark:text-white group-hover:translate-x-1 transition-transform truncate">{p.name}</span>
                                    <span className="text-[9px] text-brand-secondary font-bold mt-1 uppercase tracking-widest">{p.category}</span>
                                  </div>
                                </td>
                                <td className="px-10 py-7 text-xs text-black dark:text-slate-300 font-bold uppercase tracking-wide truncate">{p.client}</td>
                                <td className="px-10 py-7"><StatusBadge status={p.status} /></td>
                                <td className="px-10 py-7 text-[10px] font-black tracking-[0.1em] opacity-60 uppercase font-mono">{p.dueDate}</td>
                                <td className="px-10 py-7 text-right">
                                  <span className="font-black text-xs tracking-tighter text-black dark:text-white">₹{p.budget.toLocaleString()}</span>
                                </td>
                                <td className="px-10 py-7">
                                    <div className="flex items-center justify-center gap-4 md:opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="text-brand-secondary hover:text-black dark:hover:text-white transition-colors" title="Edit Record">
                                            <Edit className="w-4 h-4" />
                                        </button>
                                        <button 
                                            onClick={() => {
                                                if(confirm('Delete this record?')) {
                                                    setProjects(prev => prev.filter(item => item.id !== p.id));
                                                }
                                            }}
                                            className="text-brand-secondary hover:text-rose-600 transition-colors" 
                                            title="Delete Record"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        );
                    }) : (
                      <tr>
                        <td colSpan={7} className="px-10 py-32 text-center">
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
