
import React, { useState, useRef } from 'react';
import { 
  ChevronLeft, ChevronRight, CalendarIcon, Plus, X, 
  Clock, Check, Trash2, Tag, Sparkles, Settings,
  Upload, Download, Filter, Bell, Edit
} from './Icons';
import { initialProjects } from './ProjectTable';

// --- Types ---
type EventType = 'deadline' | 'meeting' | 'routine' | 'personal';

interface CalendarEvent {
  id: string;
  title: string;
  date: Date;
  type: EventType;
  time?: string;
  description?: string;
  status: 'pending' | 'done';
  reminder?: number; // Minutes before event
}

// --- Helpers ---
const normalizeDate = (date: Date) => {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
};

const hexToRgba = (hex: string, alpha: number) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

const CalendarView: React.FC = () => {
  // --- State ---
  const [currentDate, setCurrentDate] = useState(new Date());
  
  // Event Colors State
  const [eventColors, setEventColors] = useState<Record<EventType, string>>({
    deadline: '#f97316', // Orange-500
    meeting: '#3b82f6',  // Blue-500
    routine: '#8b5cf6',  // Violet-500
    personal: '#10b981'  // Emerald-500
  });

  // Filters State
  const [activeFilters, setActiveFilters] = useState<Record<EventType, boolean>>({
    deadline: true,
    meeting: true,
    routine: true,
    personal: true
  });
  
  // Events State
  const [events, setEvents] = useState<CalendarEvent[]>(() => {
    const projectEvents: CalendarEvent[] = initialProjects.map(p => ({
      id: `proj-${p.id}`,
      title: `${p.name}`,
      date: new Date(p.dueDate),
      type: 'deadline',
      time: '17:00',
      description: `Project Deadline for ${p.client}. Budget: ₹${p.budget}`,
      status: p.status === 'Completed' ? 'done' : 'pending',
      reminder: 1440 // 24 hours
    }));
    
    const today = new Date();
    const routines: CalendarEvent[] = [
        { id: 'rt-1', title: 'Team Sync', date: today, type: 'routine', time: '09:30', description: 'Daily standup via Meet', status: 'pending', reminder: 15 },
        { id: 'rt-2', title: 'Review Analytics', date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2), type: 'routine', time: '14:00', description: 'Check weekly growth stats', status: 'pending', reminder: 60 }
    ];

    return [...projectEvents, ...routines];
  });

  // UI State
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [activeDate, setActiveDate] = useState<Date | null>(null);
  const [editingEvent, setEditingEvent] = useState<Partial<CalendarEvent>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  // --- Derived Data ---
  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  
  // --- Actions ---
  const handlePrevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  const handleNextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  const handleToday = () => setCurrentDate(new Date());

  const toggleFilter = (type: EventType) => {
    setActiveFilters(prev => ({ ...prev, [type]: !prev[type] }));
  };

  const getDynamicStyles = (type: EventType, status: 'pending' | 'done') => {
    const color = eventColors[type];
    if (status === 'done') {
        return {
            backgroundColor: 'rgba(241, 245, 249, 0.5)', // slate-100/50
            borderLeftColor: '#cbd5e1', // slate-300
            color: '#64748b', // slate-500
            textDecoration: 'line-through'
        };
    }
    return {
        background: `linear-gradient(to right, ${hexToRgba(color, 0.15)}, ${hexToRgba(color, 0.05)})`,
        borderLeftColor: color,
        color: hexToRgba(color, 1) 
    };
  };

  // --- CRUD Operations ---
  const openNewEventPanel = (date: Date) => {
    setActiveDate(date);
    setEditingEvent({ 
        date: date, 
        type: 'meeting',
        status: 'pending',
        time: '09:00',
        reminder: 0,
        description: ''
    });
    setErrors({});
    setIsPanelOpen(true);
    setIsSettingsOpen(false);
  };

  const openEditEventPanel = (e: React.MouseEvent, event: CalendarEvent) => {
    e.stopPropagation();
    setActiveDate(event.date);
    setEditingEvent({ ...event });
    setErrors({});
    setIsPanelOpen(true);
    setIsSettingsOpen(false);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!editingEvent.title?.trim()) newErrors.title = "Title is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSaveEvent = () => {
    if (!validateForm()) return;

    if (editingEvent.id) {
        setEvents(prev => prev.map(ev => ev.id === editingEvent.id ? { ...ev, ...editingEvent } as CalendarEvent : ev));
    } else {
        const newEvent: CalendarEvent = {
            ...editingEvent,
            id: Math.random().toString(36).substr(2, 9),
            date: activeDate || new Date(),
        } as CalendarEvent;
        setEvents(prev => [...prev, newEvent]);
    }
    setIsPanelOpen(false);
  };

  const handleDeleteEvent = () => {
    if (editingEvent.id) {
        setEvents(prev => prev.filter(ev => ev.id !== editingEvent.id));
        setIsPanelOpen(false);
    }
  };

  // --- Import / Export ---
  const handleExport = () => {
    let icsContent = "BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//SmithStudio//Calendar//EN\n";
    events.forEach(event => {
        const dateStr = event.date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
        icsContent += "BEGIN:VEVENT\n";
        icsContent += `UID:${event.id}\n`;
        icsContent += `DTSTAMP:${dateStr}\n`;
        icsContent += `DTSTART;VALUE=DATE:${event.date.toISOString().split('T')[0].replace(/-/g, '')}\n`;
        icsContent += `SUMMARY:${event.title}\n`;
        if (event.description) icsContent += `DESCRIPTION:${event.description}\n`;
        icsContent += `CATEGORIES:${event.type}\n`;
        icsContent += "END:VEVENT\n";
    });
    icsContent += "END:VCALENDAR";
    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'smith-calendar.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
        const text = event.target?.result as string;
        const lines = text.split(/\r\n|\n|\r/);
        const newEvents: CalendarEvent[] = [];
        let currentEvent: Partial<CalendarEvent> | null = null;
        lines.forEach(line => {
            if (line.startsWith('BEGIN:VEVENT')) {
                currentEvent = { id: Math.random().toString(36).substr(2, 9), type: 'personal', status: 'pending', reminder: 0 };
            } else if (line.startsWith('END:VEVENT')) {
                if (currentEvent && currentEvent.title && currentEvent.date) newEvents.push(currentEvent as CalendarEvent);
                currentEvent = null;
            } else if (currentEvent) {
                if (line.startsWith('SUMMARY:')) currentEvent.title = line.substring(8);
                if (line.startsWith('DESCRIPTION:')) currentEvent.description = line.substring(12);
                if (line.startsWith('DTSTART;VALUE=DATE:')) {
                    const dateStr = line.substring(19);
                    const year = parseInt(dateStr.substring(0, 4));
                    const month = parseInt(dateStr.substring(4, 6)) - 1;
                    const day = parseInt(dateStr.substring(6, 8));
                    currentEvent.date = new Date(year, month, day);
                }
            }
        });
        if (newEvents.length > 0) {
            setEvents(prev => [...prev, ...newEvents]);
            alert(`Imported ${newEvents.length} events successfully.`);
        }
    };
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // --- Render Components ---

  const renderDays = () => {
    const days = [];
    const today = normalizeDate(new Date());
    for (let i = 0; i < firstDayOfMonth; i++) {
        days.push(<div key={`empty-${i}`} className="min-h-[140px] bg-slate-50/20 dark:bg-slate-900/10 backdrop-blur-sm" />);
    }
    for (let d = 1; d <= daysInMonth; d++) {
        const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), d);
        const isToday = today.getTime() === date.getTime();
        const isSelected = activeDate && normalizeDate(activeDate).getTime() === date.getTime();
        const dayEvents = events.filter(e => normalizeDate(e.date).getTime() === date.getTime()).filter(e => activeFilters[e.type]);
        dayEvents.sort((a, b) => (a.time || '').localeCompare(b.time || ''));
        const MAX_EVENTS = 3;
        const visibleEvents = dayEvents.slice(0, MAX_EVENTS);
        const overflow = dayEvents.length - MAX_EVENTS;

        days.push(
            <div 
                key={d}
                onClick={() => openNewEventPanel(date)}
                className={`
                    group min-h-[140px] p-2 border-r border-b border-slate-200 dark:border-slate-800 transition-all duration-300 cursor-pointer relative
                    ${isToday ? 'bg-orange-50/10 dark:bg-orange-500/5' : 'bg-white/60 dark:bg-[#0B1121]/80 hover:bg-white dark:hover:bg-slate-900'}
                    ${isSelected ? 'ring-1 ring-inset ring-indigo-500 z-10' : ''}
                `}
            >
                <div className="flex justify-between items-center mb-2">
                    <span className={`
                        flex items-center justify-center w-8 h-8 rounded-full text-sm font-semibold transition-all duration-300
                        ${isToday 
                            ? 'bg-gradient-to-br from-orange-400 to-orange-600 text-white shadow-lg shadow-orange-500/30 scale-110' 
                            : 'text-slate-500 dark:text-slate-400 group-hover:bg-slate-100 dark:hover:bg-slate-800'}
                    `}>
                        {d}
                    </span>
                    <button className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0 p-1.5 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-full text-indigo-500 dark:text-indigo-400" title="Add Event">
                        <Plus className="w-4 h-4" />
                    </button>
                </div>

                <div className="space-y-1.5">
                    {visibleEvents.map(event => {
                        const style = getDynamicStyles(event.type, event.status);
                        return (
                            <div 
                                key={event.id}
                                onClick={(e) => openEditEventPanel(e, event)}
                                style={style as React.CSSProperties}
                                className={`
                                    group/event flex items-center gap-1.5 px-2 py-1.5 rounded-md text-[10px] md:text-xs font-medium cursor-pointer transition-all duration-200 
                                    backdrop-blur-sm border-l-2 shadow-sm
                                    hover:brightness-95 dark:hover:brightness-110 hover:shadow-md hover:-translate-y-0.5 hover:z-50 relative
                                `}
                            >
                                {event.status === 'done' ? (
                                    <Check className="w-3 h-3 text-emerald-500 shrink-0" />
                                ) : (
                                    <Clock className="w-3 h-3 opacity-40 shrink-0" />
                                )}
                                <span className="truncate flex-1">{event.title}</span>
                                {event.reminder && event.reminder > 0 && <Bell className="w-2.5 h-2.5 opacity-40" />}
                                
                                {/* Rich Tooltip on Hover */}
                                <div className="absolute left-1/2 -translate-x-1/2 bottom-[calc(100%+12px)] w-72 p-0 bg-slate-900/95 text-white rounded-2xl shadow-2xl opacity-0 group-hover/event:opacity-100 group-hover/event:translate-y-0 translate-y-2 pointer-events-none transition-all duration-200 z-50 backdrop-blur-xl border border-slate-700/50 hidden md:block overflow-hidden">
                                    <div className="px-4 py-3 bg-white/5 border-b border-white/5 flex items-start justify-between gap-3">
                                        <div className="flex-1 min-w-0">
                                            <h4 className="font-bold text-sm text-white truncate">{event.title}</h4>
                                            <div className="flex items-center gap-2 mt-1 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                                                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: eventColors[event.type] }} />
                                                {event.type}
                                            </div>
                                        </div>
                                        <div className={`
                                            px-2 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest flex items-center gap-1
                                            ${event.status === 'done' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-orange-500/20 text-orange-400'}
                                        `}>
                                            {event.status === 'done' ? <Check className="w-2.5 h-2.5" /> : <Clock className="w-2.5 h-2.5" />}
                                            {event.status}
                                        </div>
                                    </div>
                                    <div className="p-4 space-y-3">
                                        <div className="flex items-center justify-between text-[11px] text-slate-300">
                                            <div className="flex items-center gap-2">
                                                <Clock className="w-3.5 h-3.5 text-slate-500" />
                                                <span className="font-medium">{event.time || 'All Day'}</span>
                                            </div>
                                            {event.reminder && event.reminder > 0 && (
                                                <div className="flex items-center gap-2 text-indigo-400">
                                                    <Bell className="w-3.5 h-3.5" />
                                                    <span>{event.reminder}m before</span>
                                                </div>
                                            )}
                                        </div>
                                        {event.description ? (
                                            <div className="text-[11px] text-slate-400 leading-relaxed bg-black/20 p-3 rounded-xl border border-white/5 italic">
                                                "{event.description}"
                                            </div>
                                        ) : (
                                            <div className="text-[10px] text-slate-600 italic">No additional details</div>
                                        )}
                                    </div>
                                    <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-slate-900/95"></div>
                                </div>
                            </div>
                        );
                    })}
                    {overflow > 0 && (
                        <div className="px-2 py-1 text-[10px] font-semibold text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors cursor-pointer flex items-center gap-1">
                            <span className="w-1 h-1 rounded-full bg-current"></span>
                            {overflow} more events
                        </div>
                    )}
                </div>
            </div>
        );
    }
    return days;
  };

  return (
    <div className="flex gap-6 h-[calc(100vh-140px)] animate-fade-in relative overflow-hidden">
        
        {/* Main Calendar Area */}
        <div className="flex-1 flex flex-col bg-white/80 dark:bg-[#0B1121]/80 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 via-indigo-500 to-emerald-500 opacity-70" />

            {/* Header Content remains same as previous good version */}
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex flex-col gap-4 bg-white/40 dark:bg-slate-900/40 backdrop-blur-md sticky top-0 z-20">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-6">
                        <div>
                            <h2 className="text-3xl font-light text-slate-900 dark:text-white flex items-center gap-3 tracking-tight">
                                {monthNames[currentDate.getMonth()]}
                                <span className="text-xl font-thin text-slate-400">{currentDate.getFullYear()}</span>
                            </h2>
                        </div>
                        <div className="flex items-center bg-slate-100/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-lg p-1 border border-slate-200/50 dark:border-slate-700/50">
                            <button onClick={handlePrevMonth} className="p-1.5 hover:bg-white dark:hover:bg-slate-700 rounded-md shadow-sm transition-all text-slate-600 dark:text-slate-400"><ChevronLeft className="w-4 h-4" /></button>
                            <button onClick={handleNextMonth} className="p-1.5 hover:bg-white dark:hover:bg-slate-700 rounded-md shadow-sm transition-all text-slate-600 dark:text-slate-400"><ChevronRight className="w-4 h-4" /></button>
                        </div>
                        <button onClick={handleToday} className="text-xs font-bold uppercase tracking-widest text-orange-600 hover:text-orange-700 dark:text-orange-400 transition-colors border-b border-transparent hover:border-orange-500">Today</button>
                    </div>
                    <div className="flex items-center gap-3">
                         <button onClick={() => setIsSettingsOpen(!isSettingsOpen)} className={`p-2 rounded-xl transition-all ${isSettingsOpen ? 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'}`} title="Calendar Settings"><Settings className="w-5 h-5" /></button>
                        <button onClick={() => openNewEventPanel(new Date())} className="group flex items-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-5 py-2.5 rounded-xl text-sm font-bold shadow-xl hover:shadow-2xl transition-all hover:-translate-y-0.5"><Plus className="w-4 h-4 transition-transform group-hover:rotate-90" /><span>Create Event</span></button>
                    </div>
                </div>
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wider mr-2"><Filter className="w-3.5 h-3.5" /> Filters</div>
                    {(Object.keys(activeFilters) as EventType[]).map(type => (
                        <button key={type} onClick={() => toggleFilter(type)} className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 border ${activeFilters[type] ? 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 shadow-sm' : 'bg-transparent border-transparent text-slate-400 opacity-60 grayscale'}`}>
                            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: eventColors[type] }} /><span className={activeFilters[type] ? 'text-slate-700 dark:text-slate-300' : ''}>{type}</span>
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-7 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/80 backdrop-blur-sm">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (<div key={day} className="py-4 text-center text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em]">{day}</div>))}
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar bg-slate-50/30 dark:bg-slate-900/30">
                <div className="grid grid-cols-7 gap-px border-l border-t border-slate-200 dark:border-slate-800 bg-slate-200 dark:bg-slate-800">{renderDays()}</div>
            </div>
        </div>

        {/* Settings Modal (Unchanged) */}
        <div className={`absolute top-2 right-2 bottom-2 w-full md:w-[320px] bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-2xl border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl z-40 transition-all duration-500 ease-in-out flex flex-col transform ${isSettingsOpen ? 'translate-x-0 opacity-100' : 'translate-x-[110%] opacity-0 pointer-events-none'}`}>
             <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center"><h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2"><Settings className="w-5 h-5 text-slate-400" />Settings</h3><button onClick={() => setIsSettingsOpen(false)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 transition-all"><X className="w-5 h-5" /></button></div>
            <div className="p-6 space-y-8 overflow-y-auto"><section><h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">Event Colors</h4><div className="space-y-3">{(Object.keys(eventColors) as EventType[]).map(type => (<div key={type} className="flex items-center justify-between"><span className="text-sm font-medium text-slate-700 dark:text-slate-300 capitalize">{type}</span><div className="flex items-center gap-2"><input type="color" value={eventColors[type]} onChange={(e) => setEventColors(prev => ({...prev, [type]: e.target.value}))} className="w-8 h-8 rounded cursor-pointer border-0 p-0 bg-transparent" /><span className="text-xs font-mono text-slate-400">{eventColors[type]}</span></div></div>))}</div></section><section><h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">Data Management</h4><div className="space-y-3"><input type="file" ref={fileInputRef} onChange={handleFileChange} accept=".ics" className="hidden" /><button onClick={handleImportClick} className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl transition-colors text-sm font-semibold"><Upload className="w-4 h-4" /> Import ICS</button><button onClick={handleExport} className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-indigo-50 dark:bg-indigo-900/20 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 rounded-xl transition-colors text-sm font-semibold"><Download className="w-4 h-4" /> Export Calendar</button></div></section></div>
        </div>

        {/* --- Enhanced Side Panel --- */}
        <div 
            className={`
                absolute top-2 right-2 bottom-2 w-full md:w-[440px] bg-white dark:bg-[#0B1121] border border-slate-200 dark:border-slate-800/80 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.3)] z-30 transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] flex flex-col transform
                ${isPanelOpen ? 'translate-x-0 opacity-100' : 'translate-x-[110%] opacity-0 pointer-events-none'}
            `}
        >
            <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-gradient-to-r from-white to-slate-50 dark:from-slate-900 dark:to-slate-950">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shadow-inner">
                        <Sparkles className="w-6 h-6 animate-pulse" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                            {editingEvent.id ? 'Event Insights' : 'New Schedule'}
                        </h3>
                        <p className="text-xs text-slate-400 font-medium">Workspace Integration Active</p>
                    </div>
                </div>
                <button onClick={() => setIsPanelOpen(false)} className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-white transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-700">
                    <X className="w-6 h-6" />
                </button>
            </div>

            <div className="flex-1 p-8 overflow-y-auto space-y-8 custom-scrollbar">
                
                {/* Status Quick Switch */}
                <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-xl ${editingEvent.status === 'done' ? 'bg-emerald-500/20 text-emerald-500' : 'bg-orange-500/20 text-orange-500'}`}>
                            {editingEvent.status === 'done' ? <Check className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                        </div>
                        <span className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Current Status</span>
                    </div>
                    <button 
                        onClick={() => setEditingEvent(prev => ({...prev, status: prev.status === 'done' ? 'pending' : 'done'}))}
                        className={`
                            px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all
                            ${editingEvent.status === 'done' 
                                ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' 
                                : 'bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-orange-500 hover:text-white'}
                        `}
                    >
                        {editingEvent.status === 'done' ? 'Completed' : 'Set as Done'}
                    </button>
                </div>

                {/* Primary Info */}
                <div className="space-y-6">
                    <div className="space-y-2 group">
                        <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] ml-1">Title & Identification</label>
                        <input 
                            type="text" 
                            value={editingEvent.title || ''}
                            onChange={(e) => {
                                setEditingEvent(prev => ({...prev, title: e.target.value}));
                                if(errors.title) setErrors(prev => ({...prev, title: ''}));
                            }}
                            placeholder="Identify this event..."
                            className="w-full bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-2xl px-5 py-4 text-slate-900 dark:text-white font-bold placeholder:text-slate-300 dark:placeholder:text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 transition-all shadow-sm"
                        />
                        {errors.title && <p className="text-red-500 text-xs font-bold mt-1 ml-1">{errors.title}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                         <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] ml-1 flex items-center gap-2"><Clock className="w-3 h-3" /> Time</label>
                            <input 
                                type="time" 
                                value={editingEvent.time || ''}
                                onChange={(e) => setEditingEvent(prev => ({...prev, time: e.target.value}))}
                                className="w-full bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-2xl px-4 py-3.5 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500 transition-all shadow-sm font-mono"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] ml-1 flex items-center gap-2"><Tag className="w-3 h-3" /> Classification</label>
                            <div className="relative">
                                <select 
                                    value={editingEvent.type || 'meeting'}
                                    onChange={(e) => setEditingEvent(prev => ({...prev, type: e.target.value as EventType}))}
                                    className="w-full bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-2xl px-4 py-3.5 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500 transition-all shadow-sm appearance-none font-bold"
                                >
                                    <option value="meeting">Meeting</option><option value="deadline">Deadline</option><option value="routine">Routine</option><option value="personal">Personal</option>
                                </select>
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none w-2.5 h-2.5 rounded-full" style={{ backgroundColor: eventColors[editingEvent.type || 'meeting'] }} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Rich Description View/Edit */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between ml-1">
                        <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em]">Context & Details</label>
                        <span className="text-[10px] text-slate-300 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">Encrypted Entry</span>
                    </div>
                    <div className="relative group">
                        <textarea 
                            rows={8}
                            value={editingEvent.description || ''}
                            onChange={(e) => setEditingEvent(prev => ({...prev, description: e.target.value}))}
                            placeholder="Add strategic notes, links, or context..."
                            className="w-full bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-2xl px-5 py-4 text-slate-800 dark:text-slate-300 focus:outline-none focus:border-indigo-400 dark:focus:border-indigo-600 transition-colors resize-none shadow-inner leading-relaxed text-sm font-medium"
                        />
                        <div className="absolute top-4 right-4 text-indigo-500/20 pointer-events-none group-focus-within:opacity-0 transition-opacity">
                            <Edit className="w-5 h-5" />
                        </div>
                    </div>
                </div>

                {/* Additional Preferences */}
                <div className="grid grid-cols-1 gap-4">
                    <div className="p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="p-2.5 bg-orange-500/10 text-orange-500 rounded-xl">
                                <Bell className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-slate-900 dark:text-white">Smart Reminder</h4>
                                <p className="text-[10px] text-slate-400">Receive system notification</p>
                            </div>
                        </div>
                        <select
                            value={editingEvent.reminder || 0}
                            onChange={(e) => setEditingEvent(prev => ({...prev, reminder: parseInt(e.target.value)}))}
                            className="bg-transparent border-0 text-xs font-bold text-indigo-500 focus:ring-0 cursor-pointer text-right"
                        >
                            <option value={0}>Disabled</option><option value={15}>15m</option><option value={30}>30m</option><option value={60}>1h</option><option value={1440}>1d</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="p-8 border-t border-slate-200 dark:border-slate-800 flex gap-4 bg-slate-50/50 dark:bg-slate-950/50 backdrop-blur-md">
                {editingEvent.id && (
                    <button onClick={handleDeleteEvent} className="p-4 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-2xl transition-all border border-transparent hover:border-red-100 dark:hover:border-red-900/40" title="Purge Record"><Trash2 className="w-6 h-6" /></button>
                )}
                <div className="flex-1 flex gap-3">
                    <button onClick={() => setIsPanelOpen(false)} className="flex-1 px-6 py-4 text-sm font-bold text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-2xl transition-all active:scale-[0.98]">Dismiss</button>
                    <button onClick={handleSaveEvent} className="flex-[2] px-6 py-4 text-sm font-black uppercase tracking-widest text-white bg-slate-900 dark:bg-white dark:text-slate-900 hover:scale-[1.02] active:scale-[0.98] rounded-2xl transition-all shadow-xl hover:shadow-indigo-500/10">Synchronize</button>
                </div>
            </div>
        </div>
    </div>
  );
};

export default CalendarView;
