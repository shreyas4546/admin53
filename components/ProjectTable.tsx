import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Project } from '../types';
import { MoreVertical, Trash2, Search, Edit, ChevronUp, ChevronDown, Check, ChevronLeft, ChevronRight, CalendarIcon } from './Icons';

export const initialProjects: Project[] = [
  { id: '1', name: 'Wedding Photography', client: 'Priya & Rahul', status: 'In Progress', dueDate: 'Dec 15, 2023', budget: 150000 },
  { id: '2', name: 'Event Videography', client: 'CorpStream Summit', status: 'In Progress', dueDate: 'Nov 20, 2023', budget: 90000 },
  { id: '3', name: 'Pre-Wedding Shoot', client: 'Vikram & Neha', status: 'Completed', dueDate: 'Oct 10, 2023', budget: 40000 },
  { id: '4', name: 'Portrait Session', client: 'Dr. Aditi Rao', status: 'Pending', dueDate: 'Nov 05, 2023', budget: 15000 },
  { id: '5', name: 'Wedding Photography', client: 'Amit & Sarah', status: 'Pending', dueDate: 'Jan 12, 2024', budget: 150000 },
];

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

interface SortConfig {
  key: keyof Project;
  direction: 'asc' | 'desc';
}

// Custom DatePicker Component
const DatePicker = ({ value, onChange }: { value: string, onChange: (date: string) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  // Safe date parsing
  const safeDate = useMemo(() => {
    const d = new Date(value);
    return isNaN(d.getTime()) ? new Date() : d;
  }, [value]);
  
  const [viewDate, setViewDate] = useState(safeDate);

  useEffect(() => {
    if (isOpen) setViewDate(safeDate);
  }, [isOpen, safeDate]);

  const daysInMonth = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 0).getDate();
  const firstDay = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1).getDay();
  
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  const handleDayClick = (day: number) => {
    const newDate = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
    // Format: "Dec 15, 2023"
    const formatted = newDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    onChange(formatted);
    setIsOpen(false);
  };

  const changeMonth = (offset: number) => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + offset, 1));
  };

  return (
    <div className="relative">
      <div className="relative group">
        <input 
            type="text" 
            value={value} 
            readOnly
            onClick={() => setIsOpen(!isOpen)}
            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 pl-10 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-500 transition-colors cursor-pointer"
        />
        <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-hover:text-indigo-500 transition-colors" />
      </div>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute bottom-full left-0 mb-2 w-64 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl z-50 p-4 animate-fade-in-up">
            <div className="flex justify-between items-center mb-4">
                <button onClick={(e) => { e.preventDefault(); changeMonth(-1); }} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-slate-600 dark:text-slate-400"><ChevronLeft className="w-4 h-4" /></button>
                <span className="text-sm font-semibold text-slate-900 dark:text-white">
                    {months[viewDate.getMonth()]} {viewDate.getFullYear()}
                </span>
                <button onClick={(e) => { e.preventDefault(); changeMonth(1); }} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-slate-600 dark:text-slate-400"><ChevronRight className="w-4 h-4" /></button>
            </div>
            <div className="grid grid-cols-7 gap-1 mb-2 border-b border-slate-100 dark:border-slate-800 pb-2">
                {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => (
                    <div key={d} className="text-center text-[10px] font-bold text-slate-400 uppercase">{d}</div>
                ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: firstDay }).map((_, i) => <div key={`empty-${i}`} />)}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                    const day = i + 1;
                    const isSelected = safeDate.getDate() === day && safeDate.getMonth() === viewDate.getMonth() && safeDate.getFullYear() === viewDate.getFullYear();
                    const isToday = new Date().getDate() === day && new Date().getMonth() === viewDate.getMonth() && new Date().getFullYear() === viewDate.getFullYear();
                    
                    return (
                        <button
                            key={day}
                            onClick={(e) => { e.preventDefault(); handleDayClick(day); }}
                            className={`h-8 w-8 rounded-full text-xs flex items-center justify-center transition-all duration-200
                                ${isSelected 
                                    ? 'bg-indigo-600 text-white font-bold shadow-lg shadow-indigo-500/30' 
                                    : isToday 
                                        ? 'text-indigo-600 font-bold bg-indigo-50 dark:bg-indigo-900/20'
                                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                                }
                            `}
                        >
                            {day}
                        </button>
                    );
                })}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

// Enhanced Status Badge Component
const StatusBadge = ({ status }: { status: string }) => {
    const getConfig = (s: string) => {
        switch (s) {
            case 'Completed':
                return {
                    badge: 'text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/20 hover:bg-emerald-100 dark:hover:bg-emerald-500/20',
                    indicator: (
                        <span className="relative flex h-2 w-2">
                             <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                    )
                };
            case 'In Progress':
                return {
                    badge: 'text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-500/10 border-blue-200 dark:border-blue-500/20 hover:bg-blue-100 dark:hover:bg-blue-500/20',
                    indicator: (
                         <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                         </span>
                    )
                };
            case 'Pending':
                return {
                    badge: 'text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/20 hover:bg-amber-100 dark:hover:bg-amber-500/20',
                    indicator: (
                         <span className="relative flex h-2 w-2">
                            <span className="relative inline-flex rounded-full h-2 w-2 border-[1.5px] border-amber-500"></span>
                         </span>
                    )
                };
            default:
                return {
                    badge: 'text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700',
                    indicator: <span className="h-2 w-2 rounded-full bg-slate-400"></span>
                };
        }
    };

    const config = getConfig(status);

    return (
        <span className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-medium border transition-colors duration-200 ${config.badge}`}>
            {config.indicator}
            {status}
        </span>
    );
};

const ProjectTable: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [projectToDelete, setProjectToDelete] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [sortConfig, setSortConfig] = useState<SortConfig | null>({ key: 'dueDate', direction: 'asc' });
  
  // Selection State
  const [selectedProjects, setSelectedProjects] = useState<string[]>([]);
  const [showBulkDeleteConfirm, setShowBulkDeleteConfirm] = useState(false);

  // Edit State
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [editForm, setEditForm] = useState<Project | null>(null);
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof Project, string>>>({});

  // Simulate data fetching on mount and search
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Handle single delete
  const handleDeleteClick = (id: string) => {
    setProjectToDelete(id);
  };

  const confirmDelete = () => {
    if (projectToDelete) {
      setProjects(projects.filter(p => p.id !== projectToDelete));
      setProjectToDelete(null);
      // Remove from selected if deleted
      setSelectedProjects(prev => prev.filter(id => id !== projectToDelete));
    }
  };

  const cancelDelete = () => {
    setProjectToDelete(null);
  };

  // Bulk Actions Handlers
  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
        // Select all visible (filtered) projects
        const allVisibleIds = filteredAndSortedProjects.map(p => p.id);
        setSelectedProjects(allVisibleIds);
    } else {
        setSelectedProjects([]);
    }
  };

  const handleSelectOne = (id: string) => {
    if (selectedProjects.includes(id)) {
        setSelectedProjects(prev => prev.filter(pId => pId !== id));
    } else {
        setSelectedProjects(prev => [...prev, id]);
    }
  };

  const handleBulkMarkComplete = () => {
    setProjects(projects.map(p => selectedProjects.includes(p.id) ? { ...p, status: 'Completed' } : p));
    setSelectedProjects([]);
  };

  const handleBulkDeleteClick = () => {
    setShowBulkDeleteConfirm(true);
  };

  const confirmBulkDelete = () => {
    setProjects(projects.filter(p => !selectedProjects.includes(p.id)));
    setSelectedProjects([]);
    setShowBulkDeleteConfirm(false);
  };

  const cancelBulkDelete = () => {
    setShowBulkDeleteConfirm(false);
  };

  // Edit Handlers
  const handleEditClick = (project: Project) => {
    setEditingProject(project);
    setEditForm({ ...project });
    setFormErrors({});
  };

  const handleCancelEdit = () => {
    setEditingProject(null);
    setEditForm(null);
    setFormErrors({});
  };

  const validateForm = () => {
    const errors: Partial<Record<keyof Project, string>> = {};
    if (!editForm) return false;

    if (!editForm.name.trim()) errors.name = 'Project name is required';
    if (!editForm.client.trim()) errors.client = 'Client name is required';
    if (editForm.budget <= 0) errors.budget = 'Budget must be a positive number';
    if (!editForm.dueDate.trim()) errors.dueDate = 'Due date is required';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSaveEdit = () => {
    if (validateForm() && editForm) {
      setProjects(projects.map(p => p.id === editForm.id ? editForm : p));
      setEditingProject(null);
      setEditForm(null);
      setFormErrors({});
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    if (editForm) {
      const value = e.target.name === 'budget' ? (parseFloat(e.target.value) || 0) : e.target.value;
      setEditForm({ ...editForm, [e.target.name]: value });
      
      // Clear error when user types
      if (formErrors[e.target.name as keyof Project]) {
        setFormErrors(prev => ({ ...prev, [e.target.name]: undefined }));
      }
    }
  };
  
  const handleDateChange = (date: string) => {
      if (editForm) {
          setEditForm({ ...editForm, dueDate: date });
          if (formErrors.dueDate) {
            setFormErrors(prev => ({ ...prev, dueDate: undefined }));
          }
      }
  };

  // Sorting Handler
  const requestSort = (key: keyof Project) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const filteredAndSortedProjects = useMemo(() => {
    let result = projects.filter(project => 
      project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.client.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (sortConfig !== null) {
      result.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];

        // Handle Date string sorting
        if (sortConfig.key === 'dueDate') {
            const dateA = new Date(aValue as string).getTime();
            const dateB = new Date(bValue as string).getTime();
            if (dateA < dateB) return sortConfig.direction === 'asc' ? -1 : 1;
            if (dateA > dateB) return sortConfig.direction === 'asc' ? 1 : -1;
            return 0;
        }

        if (aValue < bValue) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    return result;
  }, [projects, searchQuery, sortConfig]);

  const allVisibleSelected = filteredAndSortedProjects.length > 0 && 
    filteredAndSortedProjects.every(p => selectedProjects.includes(p.id));

  const SortIcon = ({ columnKey }: { columnKey: keyof Project }) => {
    if (sortConfig?.key !== columnKey) return <ChevronDown className="w-3 h-3 text-slate-300 dark:text-slate-700 opacity-0 group-hover:opacity-100 transition-opacity" />;
    return sortConfig.direction === 'asc' 
      ? <ChevronUp className="w-3 h-3 text-indigo-500" /> 
      : <ChevronDown className="w-3 h-3 text-indigo-500" />;
  };

  const SortableHeader = ({ label, columnKey, alignRight = false }: { label: string, columnKey: keyof Project, alignRight?: boolean }) => (
    <th 
      className={`px-6 py-4 font-semibold cursor-pointer hover:text-slate-700 dark:hover:text-slate-300 transition-colors select-none group ${alignRight ? 'text-right' : ''}`}
      onClick={() => requestSort(columnKey)}
    >
      <div className={`flex items-center gap-2 ${alignRight ? 'justify-end' : ''}`}>
        {label}
        <SortIcon columnKey={columnKey} />
      </div>
    </th>
  );

  return (
    <>
      <div className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900/60 backdrop-blur-sm transition-colors duration-300 shadow-sm relative">
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">Active Projects</h3>
              <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-400">
                  {isLoading ? '...' : filteredAndSortedProjects.length}
              </span>
            </div>
            
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 w-full md:w-auto">
              {/* Mobile Sort Dropdown */}
              <div className="md:hidden w-full sm:w-auto flex gap-2">
                 <select
                   className="flex-1 bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-slate-200 focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-500"
                   value={sortConfig?.key || ''}
                   onChange={(e) => requestSort(e.target.value as keyof Project)}
                 >
                   <option value="" disabled>Sort by...</option>
                   <option value="name">Name</option>
                   <option value="client">Client</option>
                   <option value="status">Status</option>
                   <option value="dueDate">Due Date</option>
                   <option value="budget">Budget</option>
                 </select>
                 <button
                    onClick={() => setSortConfig(current => current ? { ...current, direction: current.direction === 'asc' ? 'desc' : 'asc' } : null)}
                    disabled={!sortConfig}
                    className="px-3 border border-slate-200 dark:border-slate-800 rounded-lg bg-slate-50 dark:bg-slate-950/50 text-slate-600 dark:text-slate-300 disabled:opacity-50"
                 >
                    {sortConfig?.direction === 'asc' ? <ChevronUp className="w-4 h-4"/> : <ChevronDown className="w-4 h-4"/>}
                 </button>
              </div>

              <div className="relative group w-full sm:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500 group-focus-within:text-indigo-500 transition-colors" />
                  <input
                      type="text"
                      placeholder="Search projects..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-lg pl-9 pr-4 py-2 text-sm text-slate-900 dark:text-slate-200 focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-500 transition-colors w-full placeholder:text-slate-400 dark:placeholder:text-slate-600"
                  />
              </div>
              <button className="hidden sm:block text-xs font-medium text-slate-500 hover:text-indigo-500 transition-colors uppercase tracking-wider whitespace-nowrap self-end sm:self-auto">View All</button>
            </div>
          </div>
        </div>

        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50/50 dark:bg-slate-950/50 text-slate-500 text-xs uppercase tracking-wider font-medium">
              <tr>
                <th className="px-6 py-4 w-4">
                    <input 
                        type="checkbox" 
                        checked={allVisibleSelected}
                        onChange={handleSelectAll}
                        className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                        disabled={isLoading || filteredAndSortedProjects.length === 0}
                    />
                </th>
                <SortableHeader label="Project" columnKey="name" />
                <SortableHeader label="Client" columnKey="client" />
                <SortableHeader label="Status" columnKey="status" />
                <SortableHeader label="Due Date" columnKey="dueDate" />
                <SortableHeader label="Budget" columnKey="budget" alignRight />
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
              {isLoading ? (
                // Skeleton Rows
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td className="px-6 py-4">
                      <div className="h-4 w-4 bg-slate-200 dark:bg-slate-800/60 rounded"></div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="h-5 bg-slate-200 dark:bg-slate-800/60 rounded-md w-48 mb-2"></div>
                      <div className="h-3 bg-slate-100 dark:bg-slate-800/40 rounded-md w-24"></div>
                    </td>
                    <td className="px-6 py-4">
                       <div className="h-4 bg-slate-200 dark:bg-slate-800/60 rounded-md w-32"></div>
                    </td>
                    <td className="px-6 py-4">
                       <div className="h-6 bg-slate-200 dark:bg-slate-800/60 rounded-full w-24"></div>
                    </td>
                    <td className="px-6 py-4">
                       <div className="h-4 bg-slate-200 dark:bg-slate-800/60 rounded-md w-24"></div>
                    </td>
                    <td className="px-6 py-4 text-right">
                       <div className="h-4 bg-slate-200 dark:bg-slate-800/60 rounded-md w-20 ml-auto"></div>
                    </td>
                    <td className="px-6 py-4">
                       <div className="flex justify-end gap-2">
                         <div className="h-6 w-6 bg-slate-200 dark:bg-slate-800/60 rounded-md"></div>
                         <div className="h-6 w-6 bg-slate-200 dark:bg-slate-800/60 rounded-md"></div>
                       </div>
                    </td>
                  </tr>
                ))
              ) : filteredAndSortedProjects.length > 0 ? (
                filteredAndSortedProjects.map((project) => {
                  const isSelected = selectedProjects.includes(project.id);
                  return (
                    <tr key={project.id} className={`hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors group ${isSelected ? 'bg-slate-50 dark:bg-slate-800/30' : ''}`}>
                      <td className="px-6 py-4">
                        <input 
                            type="checkbox" 
                            checked={isSelected}
                            onChange={() => handleSelectOne(project.id)}
                            className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                        />
                      </td>
                      <td className="px-6 py-4">
                          <span className="font-semibold text-slate-900 dark:text-white block group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{project.name}</span>
                      </td>
                      <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{project.client}</td>
                      <td className="px-6 py-4">
                        <StatusBadge status={project.status} />
                      </td>
                      <td className="px-6 py-4 text-slate-500 font-medium">{project.dueDate}</td>
                      <td className="px-6 py-4 text-right text-slate-900 dark:text-white font-mono font-medium tracking-tight">
                        {formatCurrency(project.budget)}
                      </td>
                      <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all duration-200 translate-x-2 group-hover:translate-x-0">
                            <button 
                                onClick={() => handleDeleteClick(project.id)}
                                className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-md transition-all"
                                title="Delete Project"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                            <button 
                                onClick={() => handleEditClick(project)}
                                className="p-1.5 text-slate-400 hover:text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 rounded-md transition-all"
                                title="Edit Project"
                            >
                                <Edit className="w-4 h-4" />
                            </button>
                            <button className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-md transition-colors">
                                <MoreVertical className="w-4 h-4" />
                            </button>
                          </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                    <td colSpan={7} className="px-6 py-12 text-center text-slate-500 dark:text-slate-400 text-sm">
                        No projects found matching "{searchQuery}"
                    </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden divide-y divide-slate-100 dark:divide-slate-800/50">
            {isLoading ? (
                Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="p-4 space-y-4 animate-pulse">
                        <div className="flex justify-between items-start">
                            <div className="space-y-2">
                                <div className="h-5 bg-slate-200 dark:bg-slate-800/60 rounded w-40"></div>
                                <div className="h-4 bg-slate-200 dark:bg-slate-800/60 rounded w-24"></div>
                            </div>
                            <div className="h-6 bg-slate-200 dark:bg-slate-800/60 rounded-full w-20"></div>
                        </div>
                    </div>
                ))
            ) : filteredAndSortedProjects.length > 0 ? (
                filteredAndSortedProjects.map((project) => {
                    const isSelected = selectedProjects.includes(project.id);
                    return (
                        <div key={project.id} className={`p-4 space-y-3 bg-white dark:bg-transparent ${isSelected ? 'bg-slate-50 dark:bg-slate-800/20' : ''}`}>
                            <div className="flex justify-between items-start gap-3">
                                <div className="flex items-start gap-3 min-w-0">
                                    <input 
                                        type="checkbox" 
                                        checked={isSelected}
                                        onChange={() => handleSelectOne(project.id)}
                                        className="mt-1.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer shrink-0"
                                    />
                                    <div className="min-w-0">
                                        <h4 className="text-base font-semibold text-slate-900 dark:text-white truncate pr-2">{project.name}</h4>
                                        <p className="text-sm text-slate-500 dark:text-slate-400 truncate">{project.client}</p>
                                    </div>
                                </div>
                                <div className="shrink-0">
                                    <StatusBadge status={project.status} />
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4 text-sm py-2 pl-7">
                                <div>
                                    <p className="text-xs text-slate-500 dark:text-slate-500 uppercase tracking-wider mb-0.5">Due Date</p>
                                    <p className="font-medium text-slate-700 dark:text-slate-300">{project.dueDate}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs text-slate-500 dark:text-slate-500 uppercase tracking-wider mb-0.5">Budget</p>
                                    <p className="font-mono font-medium text-slate-900 dark:text-white">{formatCurrency(project.budget)}</p>
                                </div>
                            </div>

                            <div className="flex justify-end items-center gap-2 pt-2 border-t border-slate-50 dark:border-slate-800/50 mt-2 pl-7">
                                <button 
                                    onClick={() => handleEditClick(project)}
                                    className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                                >
                                    <Edit className="w-3.5 h-3.5" />
                                    Edit
                                </button>
                                <button 
                                    onClick={() => handleDeleteClick(project.id)}
                                    className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/10 rounded-lg hover:bg-red-100 dark:hover:bg-red-500/20 transition-colors"
                                >
                                    <Trash2 className="w-3.5 h-3.5" />
                                    Delete
                                </button>
                            </div>
                        </div>
                    );
                })
            ) : (
                <div className="p-8 text-center text-slate-500 dark:text-slate-400 text-sm">
                    No projects found matching "{searchQuery}"
                </div>
            )}
        </div>
      </div>

      {/* Bulk Actions Floating Bar */}
      {selectedProjects.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 animate-fade-in-up">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full shadow-2xl px-6 py-3 flex items-center gap-6">
                <span className="text-sm font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                    {selectedProjects.length} Selected
                </span>
                <div className="h-4 w-px bg-slate-200 dark:bg-slate-800"></div>
                <div className="flex items-center gap-2">
                    <button 
                        onClick={handleBulkMarkComplete}
                        className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 rounded-lg transition-colors"
                    >
                        <Check className="w-4 h-4" />
                        <span className="hidden sm:inline">Mark Complete</span>
                    </button>
                    <button 
                        onClick={handleBulkDeleteClick}
                        className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors"
                    >
                        <Trash2 className="w-4 h-4" />
                        <span className="hidden sm:inline">Delete</span>
                    </button>
                </div>
            </div>
        </div>
      )}

      {/* Delete Confirmation Dialog (Single) */}
      {projectToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-fade-in">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl w-full max-w-md p-6">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Delete Project</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
                    Are you sure you want to delete this project? This action cannot be undone.
                </p>
                <div className="flex justify-end gap-3">
                    <button
                        onClick={cancelDelete}
                        className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={confirmDelete}
                        className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors shadow-lg shadow-red-500/20"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
      )}

      {/* Bulk Delete Confirmation Dialog */}
      {showBulkDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-fade-in">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl w-full max-w-md p-6">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Delete {selectedProjects.length} Projects?</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
                    Are you sure you want to delete the selected projects? This action cannot be undone.
                </p>
                <div className="flex justify-end gap-3">
                    <button
                        onClick={cancelBulkDelete}
                        className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={confirmBulkDelete}
                        className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors shadow-lg shadow-red-500/20"
                    >
                        Delete All
                    </button>
                </div>
            </div>
        </div>
      )}

      {/* Edit Project Dialog */}
      {editingProject && editForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-fade-in">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl w-full max-w-lg p-6 overflow-y-auto max-h-[90vh]">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Edit Project</h3>
                
                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wider">Project Name</label>
                        <input 
                            type="text" 
                            name="name"
                            value={editForm.name} 
                            onChange={handleInputChange}
                            className={`w-full bg-slate-50 dark:bg-slate-950 border ${formErrors.name ? 'border-red-500 focus:border-red-500' : 'border-slate-200 dark:border-slate-800 focus:border-indigo-500 dark:focus:border-indigo-500'} rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none transition-colors`}
                        />
                        {formErrors.name && <p className="text-red-500 text-xs mt-1">{formErrors.name}</p>}
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wider">Client</label>
                        <input 
                            type="text" 
                            name="client"
                            value={editForm.client} 
                            onChange={handleInputChange}
                            className={`w-full bg-slate-50 dark:bg-slate-950 border ${formErrors.client ? 'border-red-500 focus:border-red-500' : 'border-slate-200 dark:border-slate-800 focus:border-indigo-500 dark:focus:border-indigo-500'} rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none transition-colors`}
                        />
                         {formErrors.client && <p className="text-red-500 text-xs mt-1">{formErrors.client}</p>}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wider">Status</label>
                            <select
                                name="status"
                                value={editForm.status}
                                onChange={handleInputChange}
                                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-500 transition-colors"
                            >
                                <option value="In Progress">In Progress</option>
                                <option value="Completed">Completed</option>
                                <option value="Pending">Pending</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wider">Budget (INR)</label>
                            <input 
                                type="number" 
                                name="budget"
                                value={editForm.budget} 
                                onChange={handleInputChange}
                                className={`w-full bg-slate-50 dark:bg-slate-950 border ${formErrors.budget ? 'border-red-500 focus:border-red-500' : 'border-slate-200 dark:border-slate-800 focus:border-indigo-500 dark:focus:border-indigo-500'} rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none transition-colors`}
                            />
                            {formErrors.budget && <p className="text-red-500 text-xs mt-1">{formErrors.budget}</p>}
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wider">Due Date</label>
                        <DatePicker 
                            value={editForm.dueDate} 
                            onChange={handleDateChange} 
                        />
                         {formErrors.dueDate && <p className="text-red-500 text-xs mt-1">{formErrors.dueDate}</p>}
                    </div>
                </div>

                <div className="flex justify-end gap-3 mt-8">
                    <button
                        onClick={handleCancelEdit}
                        className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSaveEdit}
                        className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors shadow-lg shadow-indigo-500/20"
                    >
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
      )}
    </>
  );
};

export default ProjectTable;