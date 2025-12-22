
import React, { useState, useRef, useMemo } from 'react';
import { 
  ChevronLeft, ChevronRight, Plus, X, 
  Check, Trash2, Settings,
  Upload, Download, Filter, Edit, Clock, Camera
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
  reminder?: number; 
}

const normalizeDate = (date: Date) => {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
};

const CalendarView: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [activeDate, setActiveDate] = useState<Date>(normalizeDate(new Date()));
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Partial<CalendarEvent>>({});
  const [activeFilters, setActiveFilters] = useState<Record<EventType, boolean>>({
    deadline: true,
    meeting: true,
    routine: true,
    personal: true
  });

  const [eventColors] = useState<Record<EventType, string>>({
    deadline: '#000000', 
    meeting: '#757575',  
    routine: '#f97316',  
    personal: '#10b981'  
  });

  const [events, setEvents] = useState<CalendarEvent[]>(() => {
    const projectEvents: CalendarEvent[] = initialProjects.map(p => ({
      id: `proj-${p.id}`,
      title: `${p.name}`,
      date: new Date(p.dueDate),
      type: 'deadline',
      time: '17:00',
      description: `Shoot for ${p.client}. Valuation: ₹${p.budget.toLocaleString()}`,
      status: p.status === 'Completed' ? 'done' : 'pending',
    }));
    const today = new Date();
    return [
      ...projectEvents,
      { id: 'rt-1', title: 'Studio Maintenance', date: today, type: 'routine', time: '09:00', description: 'Gear check and lens cleaning', status: 'done' },
      { id: 'rt-2', title: 'Client Review', date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1), type: 'meeting', time: '11:30', description: 'Photo selection with Kapoor family', status: 'pending' }
    ];
  });

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

  const handlePrevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  const handleNextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  const handleToday = () => {
    const now = new Date();
    setCurrentDate(now);
    setActiveDate(normalizeDate(now));
  };

  const selectedDateEvents = useMemo(() => {
    return events
      .filter(e => normalizeDate(e.date).getTime() === activeDate.getTime())
      .filter(e => activeFilters[e.type])
      .sort((a, b) => (a.time || '').localeCompare(b.time || ''));
  }, [events, activeDate, activeFilters]);

  const openNewEvent = () => {
    setEditingEvent({ date: activeDate, type: 'deadline', status: 'pending', time: '10:00' });
    setIsPanelOpen(true);
  };

  const saveEvent = () => {
    if (!editingEvent.title) return;
    if (editingEvent.id) {
      setEvents(prev => prev.map(ev => ev.id === editingEvent.id ? { ...ev, ...editingEvent } as CalendarEvent : ev));
    } else {
      setEvents(prev => [...prev, { ...editingEvent, id: Math.random().toString(36).substr(2, 9), date: activeDate } as CalendarEvent]);
    }
    setIsPanelOpen(false);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 h-full animate-fade-in-up">
      {/* Compact Calendar Grid Section */}
      <div className="flex-1 bg-white dark:bg-slate-900 border border-brand-border dark:border-slate-800 rounded-[32px] overflow-hidden flex flex-col shadow-sm">
        <div className="p-8 border-b border-brand-border dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <h2 className="text-2xl nike-title tracking-tight text-black dark:text-white">
              {monthNames[currentDate.getMonth()]} <span className="opacity-30">{currentDate.getFullYear()}</span>
            </h2>
            <div className="flex bg-brand-light dark:bg-black/40 rounded-full p-1 border border-brand-border dark:border-slate-800">
              <button onClick={handlePrevMonth} className="p-2 hover:bg-white dark:hover:bg-slate-700 rounded-full transition-all text-black dark:text-white"><ChevronLeft className="w-4 h-4" /></button>
              <button onClick={handleNextMonth} className="p-2 hover:bg-white dark:hover:bg-slate-700 rounded-full transition-all text-black dark:text-white"><ChevronRight className="w-4 h-4" /></button>
            </div>
          </div>
          <button onClick={handleToday} className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-secondary hover:text-black dark:hover:text-white transition-all">Today</button>
        </div>

        <div className="grid grid-cols-7 border-b border-brand-border dark:border-slate-800 bg-brand-light/50 dark:bg-black/20">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
            <div key={day} className="py-3 text-center text-[9px] font-black text-brand-secondary uppercase tracking-[0.2em]">{day}</div>
          ))}
        </div>

        <div className="grid grid-cols-7 flex-1 overflow-auto">
          {Array.from({ length: firstDayOfMonth }).map((_, i) => (
            <div key={`empty-${i}`} className="aspect-square bg-slate-50/10 dark:bg-slate-900/10 border-r border-b border-brand-border dark:border-slate-800 opacity-20" />
          ))}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
            const isToday = normalizeDate(new Date()).getTime() === date.getTime();
            const isSelected = activeDate.getTime() === date.getTime();
            const hasEvents = events.some(e => normalizeDate(e.date).getTime() === date.getTime());

            return (
              <div 
                key={day}
                onClick={() => setActiveDate(date)}
                className={`
                  aspect-square p-2 border-r border-b border-brand-border dark:border-slate-800 relative cursor-pointer transition-all group
                  ${isSelected ? 'bg-black dark:bg-white' : 'hover:bg-brand-light dark:hover:bg-white/5'}
                `}
              >
                <span className={`
                  text-[11px] font-black absolute top-3 left-3
                  ${isSelected ? 'text-white dark:text-black' : isToday ? 'text-black dark:text-white' : 'text-brand-secondary opacity-40 group-hover:opacity-100'}
                `}>
                  {day < 10 ? `0${day}` : day}
                </span>
                
                {hasEvents && !isSelected && (
                  <div className="absolute bottom-3 left-3 flex gap-0.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-black dark:bg-white animate-pulse" />
                  </div>
                )}

                {isToday && !isSelected && (
                  <div className="absolute top-3 right-3 w-1 h-1 bg-black dark:bg-white rounded-full" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Agenda Section */}
      <div className="w-full lg:w-[400px] flex flex-col gap-6">
        <div className="bg-black dark:bg-white text-white dark:text-black rounded-[32px] p-8 shadow-xl">
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.4em] opacity-60">Daily Agenda</p>
              <h3 className="text-3xl nike-title mt-2">
                {activeDate.getDate()} {monthNames[activeDate.getMonth()].substring(0, 3)}
              </h3>
            </div>
            <button onClick={openNewEvent} className="w-12 h-12 rounded-full border border-white/20 dark:border-black/20 flex items-center justify-center hover:bg-white/10 dark:hover:bg-black/10 transition-all">
              <Plus className="w-5 h-5" />
            </button>
          </div>
          
          <div className="space-y-4 max-h-[400px] overflow-y-auto no-scrollbar">
            {selectedDateEvents.length > 0 ? selectedDateEvents.map(event => (
              <div 
                key={event.id}
                onClick={() => { setEditingEvent(event); setIsPanelOpen(true); }}
                className="p-5 bg-white/10 dark:bg-black/5 rounded-2xl hover:bg-white/20 dark:hover:bg-black/10 transition-all cursor-pointer group"
              >
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="w-3 h-3 opacity-40" />
                    <span className="text-[10px] font-black uppercase tracking-widest opacity-60">{event.time}</span>
                  </div>
                  {event.status === 'done' && <Check className="w-4 h-4" />}
                </div>
                <h4 className="font-black text-sm uppercase tracking-tight">{event.title}</h4>
                <p className="text-[10px] mt-2 opacity-50 line-clamp-1 group-hover:line-clamp-none transition-all">{event.description}</p>
              </div>
            )) : (
              <div className="py-10 text-center border-2 border-dashed border-white/10 dark:border-black/10 rounded-3xl">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-30">No shoots scheduled</p>
              </div>
            )}
          </div>
        </div>

        {/* Studio Filter Panel */}
        <div className="bg-white dark:bg-slate-900 border border-brand-border dark:border-slate-800 rounded-[32px] p-8 flex-1">
          <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-secondary mb-6">Service Layers</h4>
          <div className="space-y-3">
            {(Object.keys(activeFilters) as EventType[]).map(type => (
              <button 
                key={type}
                onClick={() => setActiveFilters(prev => ({ ...prev, [type]: !prev[type] }))}
                className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all border ${activeFilters[type] ? 'border-black dark:border-white bg-black/5 dark:bg-white/5' : 'border-transparent opacity-30 grayscale'}`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: eventColors[type] }} />
                  <span className="text-[11px] font-black uppercase tracking-widest text-black dark:text-white">{type}</span>
                </div>
                {activeFilters[type] && <Check className="w-3 h-3" />}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Modern Compact Side Drawer for Editing */}
      <div 
        className={`
          fixed inset-y-0 right-0 w-full sm:w-[400px] bg-white dark:bg-slate-900 shadow-2xl z-50 transition-transform duration-500 ease-[cubic-bezier(0.2,1,0.3,1)]
          ${isPanelOpen ? 'translate-x-0' : 'translate-x-full'}
          border-l border-brand-border dark:border-slate-800
        `}
      >
        <div className="p-8 h-full flex flex-col">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-xl nike-title">{editingEvent.id ? 'Modify Shoot' : 'New Entry'}</h3>
            <button onClick={() => setIsPanelOpen(false)} className="p-2 hover:bg-brand-light dark:hover:bg-slate-800 rounded-full transition-all">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 space-y-8">
            <div className="space-y-2">
              <label className="text-[9px] font-black uppercase tracking-widest text-brand-secondary ml-1">Title</label>
              <input 
                type="text"
                value={editingEvent.title || ''}
                onChange={e => setEditingEvent(p => ({ ...p, title: e.target.value }))}
                className="w-full bg-brand-light dark:bg-black border-none rounded-2xl px-5 py-4 text-sm font-bold focus:ring-1 focus:ring-black dark:focus:ring-white transition-all"
                placeholder="Event name..."
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[9px] font-black uppercase tracking-widest text-brand-secondary ml-1">Time</label>
                <input 
                  type="time"
                  value={editingEvent.time || ''}
                  onChange={e => setEditingEvent(p => ({ ...p, time: e.target.value }))}
                  className="w-full bg-brand-light dark:bg-black border-none rounded-2xl px-5 py-4 text-sm font-bold"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[9px] font-black uppercase tracking-widest text-brand-secondary ml-1">Type</label>
                <select 
                  value={editingEvent.type || 'deadline'}
                  onChange={e => setEditingEvent(p => ({ ...p, type: e.target.value as EventType }))}
                  className="w-full bg-brand-light dark:bg-black border-none rounded-2xl px-5 py-4 text-sm font-bold"
                >
                  <option value="deadline">Shoot Day</option>
                  <option value="meeting">Consultation</option>
                  <option value="routine">Maintenance</option>
                  <option value="personal">Review</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[9px] font-black uppercase tracking-widest text-brand-secondary ml-1">Details</label>
              <textarea 
                rows={4}
                value={editingEvent.description || ''}
                onChange={e => setEditingEvent(p => ({ ...p, description: e.target.value }))}
                className="w-full bg-brand-light dark:bg-black border-none rounded-2xl px-5 py-4 text-sm font-bold resize-none"
                placeholder="Technical notes..."
              />
            </div>
          </div>

          <div className="pt-8 mt-auto border-t border-brand-border dark:border-slate-800 flex gap-4">
            {editingEvent.id && (
              <button 
                onClick={() => { setEvents(prev => prev.filter(ev => ev.id !== editingEvent.id)); setIsPanelOpen(false); }}
                className="p-5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-2xl transition-all"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            )}
            <button onClick={saveEvent} className="flex-1 py-5 bg-black dark:bg-white text-white dark:text-black rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:opacity-80 transition-all">
              Save Record
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarView;
