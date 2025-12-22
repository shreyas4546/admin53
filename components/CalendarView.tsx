import React, { useState, useMemo } from 'react';
import { 
  ChevronLeft, ChevronRight, Plus, X, 
  Check, Trash2, Clock, Camera, Filter, Search, Tag
} from './Icons';
// Fixed: Corrected import to use initialProjectsData instead of initialProjects
import { initialProjectsData } from './ProjectTable';

// --- Types ---
type EventType = 'deadline' | 'meeting' | 'routine' | 'personal';
type ViewMode = 'day' | 'week' | 'month';

interface CalendarEvent {
  id: string;
  title: string;
  date: Date;
  type: EventType;
  time?: string;
  description?: string;
  status: 'pending' | 'done';
}

const normalizeDate = (date: Date) => {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
};

const CalendarView: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [activeDate, setActiveDate] = useState<Date>(normalizeDate(new Date()));
  const [viewMode, setViewMode] = useState<ViewMode>('month');
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingEvent, setEditingEvent] = useState<Partial<CalendarEvent>>({});
  const [activeFilters, setActiveFilters] = useState<Record<EventType, boolean>>({
    deadline: true,
    meeting: true,
    routine: true,
    personal: true
  });

  const eventColors: Record<EventType, string> = {
    deadline: '#000000', 
    meeting: '#757575',  
    routine: '#f97316',  
    personal: '#3b82f6'  
  };

  const [events, setEvents] = useState<CalendarEvent[]>(() => {
    // Fixed: Corrected reference to initialProjectsData
    const projectEvents: CalendarEvent[] = initialProjectsData.map(p => ({
      id: `proj-${p.id}`,
      title: `${p.name}`,
      date: new Date(p.dueDate),
      type: 'deadline',
      time: '14:00',
      description: `Production for ${p.client}. Budget: ₹${p.budget.toLocaleString()}`,
      status: p.status === 'Completed' ? 'done' : 'pending',
    }));
    const today = new Date();
    return [
      ...projectEvents,
      { id: 'rt-1', title: 'Gear Calibration', date: today, type: 'routine', time: '09:00', description: 'Studio-wide lens and sensor recalibration.', status: 'done' },
      { id: 'rt-2', title: 'Creative Strategy', date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1), type: 'meeting', time: '11:00', description: 'Brainstorming with the core design team.', status: 'pending' }
    ];
  });

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const filteredEvents = useMemo(() => {
    return events
      .filter(e => activeFilters[e.type])
      .filter(e => e.title.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [events, activeFilters, searchQuery]);

  const handlePrev = () => {
    const next = new Date(currentDate);
    if (viewMode === 'month') next.setMonth(next.getMonth() - 1);
    else if (viewMode === 'week') next.setDate(next.getDate() - 7);
    else next.setDate(next.getDate() - 1);
    setCurrentDate(next);
  };

  const handleNext = () => {
    const next = new Date(currentDate);
    if (viewMode === 'month') next.setMonth(next.getMonth() + 1);
    else if (viewMode === 'week') next.setDate(next.getDate() + 7);
    else next.setDate(next.getDate() + 1);
    setCurrentDate(next);
  };

  const getEventsForDate = (date: Date) => {
    return filteredEvents
      .filter(e => normalizeDate(e.date).getTime() === normalizeDate(date).getTime())
      .sort((a, b) => (a.time || '').localeCompare(b.time || ''));
  };

  const openNewEvent = (date?: Date) => {
    setEditingEvent({ 
      date: date || activeDate, 
      type: 'deadline', 
      status: 'pending', 
      time: '12:00' 
    });
    setIsPanelOpen(true);
  };

  const saveEvent = () => {
    if (!editingEvent.title) return;
    if (editingEvent.id) {
      setEvents(prev => prev.map(ev => ev.id === editingEvent.id ? { ...ev, ...editingEvent } as CalendarEvent : ev));
    } else {
      setEvents(prev => [...prev, { ...editingEvent, id: Math.random().toString(36).substr(2, 9), date: editingEvent.date || activeDate } as CalendarEvent]);
    }
    setIsPanelOpen(false);
  };

  const renderMonthView = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDay = new Date(year, month, 1).getDay();
    const today = normalizeDate(new Date());

    return (
      <div className="grid grid-cols-7 flex-1 border-t border-brand-border dark:border-slate-800 animate-fade-in-up">
        {Array.from({ length: firstDay }).map((_, i) => (
          <div key={`prev-${i}`} className="p-4 bg-brand-light/20 dark:bg-black/20 border-r border-b border-brand-border dark:border-slate-800 opacity-20" />
        ))}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const date = new Date(year, month, i + 1);
          const isToday = today.getTime() === date.getTime();
          const isSelected = activeDate.getTime() === date.getTime();
          const dayEvents = getEventsForDate(date);

          return (
            <div 
              key={i}
              onClick={() => setActiveDate(date)}
              className={`
                min-h-[120px] p-3 border-r border-b border-brand-border dark:border-slate-800 cursor-pointer transition-all relative group
                ${isSelected ? 'bg-black/5 dark:bg-white/5' : 'hover:bg-brand-light/50 dark:hover:bg-slate-800/30'}
              `}
            >
              <div className="flex justify-between items-start">
                <span className={`
                  text-xs font-black tracking-tighter
                  ${isSelected ? 'text-black dark:text-white underline underline-offset-4' : isToday ? 'text-orange-500' : 'text-brand-secondary/60'}
                `}>
                  {i + 1 < 10 ? `0${i + 1}` : i + 1}
                </span>
                {dayEvents.length > 0 && (
                  <div className="flex gap-0.5">
                    {dayEvents.slice(0, 3).map(e => (
                      <div key={e.id} className="w-1 h-1 rounded-full" style={{ backgroundColor: eventColors[e.type] }} />
                    ))}
                  </div>
                )}
              </div>
              <div className="mt-2 space-y-1">
                {dayEvents.slice(0, 2).map(e => (
                  <div key={e.id} className="text-[8px] font-black uppercase tracking-tight text-brand-secondary truncate py-1 px-1.5 bg-brand-light dark:bg-black/40 border border-brand-border/30 dark:border-slate-800/50 rounded">
                    {e.title}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const renderWeekView = () => {
    const startOfWeek = new Date(currentDate);
    startOfWeek.setDate(currentDate.getDate() - currentDate.getDay());
    const days = Array.from({ length: 7 }).map((_, i) => {
      const d = new Date(startOfWeek);
      d.setDate(startOfWeek.getDate() + i);
      return d;
    });

    return (
      <div className="flex-1 grid grid-cols-7 border-t border-brand-border dark:border-slate-800 overflow-auto animate-fade-in-up">
        {days.map((date, i) => {
          const dayEvents = getEventsForDate(date);
          const isToday = normalizeDate(new Date()).getTime() === normalizeDate(date).getTime();
          
          return (
            <div key={i} className="flex flex-col border-r border-brand-border dark:border-slate-800 min-h-[600px]">
              <div className={`p-6 border-b border-brand-border dark:border-slate-800 text-center sticky top-0 bg-white dark:bg-black z-10 ${isToday ? 'after:content-[""] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-1 after:bg-orange-500' : ''}`}>
                <p className="text-[9px] font-black uppercase tracking-[0.3em] text-brand-secondary">{weekDays[date.getDay()]}</p>
                <p className={`text-2xl nike-title mt-1 ${isToday ? 'text-black dark:text-white' : 'text-brand-secondary/40'}`}>{date.getDate()}</p>
              </div>
              <div className="flex-1 p-3 space-y-3">
                {dayEvents.map(event => (
                  <div 
                    key={event.id}
                    onClick={() => { setEditingEvent(event); setIsPanelOpen(true); }}
                    className="p-4 bg-brand-light dark:bg-slate-900 border border-brand-border dark:border-slate-800 rounded-2xl hover:border-black dark:hover:border-white transition-all cursor-pointer group shadow-sm"
                  >
                    <div className="flex justify-between items-center mb-2">
                       <span className="text-[8px] font-black uppercase tracking-[0.2em] opacity-40">{event.time}</span>
                       <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: eventColors[event.type] }} />
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-tight line-clamp-2">{event.title}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 h-full min-h-[800px] relative">
      {/* Main Calendar View - Left */}
      <div className="flex-1 bg-white dark:bg-slate-900 border border-brand-border dark:border-slate-800 rounded-[40px] overflow-hidden flex flex-col shadow-sm">
        <div className="p-8 flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-8">
            <h3 className="text-3xl nike-title tracking-tighter text-black dark:text-white">
              {viewMode === 'day' ? `${activeDate.getDate()} ${monthNames[activeDate.getMonth()]}` : monthNames[currentDate.getMonth()]} <span className="text-brand-secondary/20">{currentDate.getFullYear()}</span>
            </h3>
            <div className="flex gap-2 bg-brand-light dark:bg-black/40 p-1.5 rounded-full border border-brand-border dark:border-slate-800">
              <button onClick={handlePrev} className="p-2 hover:bg-white dark:hover:bg-slate-700 rounded-full transition-all text-black dark:text-white"><ChevronLeft className="w-4 h-4" /></button>
              <button onClick={handleNext} className="p-2 hover:bg-white dark:hover:bg-slate-700 rounded-full transition-all text-black dark:text-white"><ChevronRight className="w-4 h-4" /></button>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-brand-light dark:bg-black/40 p-1.5 rounded-full border border-brand-border dark:border-slate-800">
            {(['day', 'week', 'month'] as ViewMode[]).map(mode => (
              <button 
                key={mode}
                onClick={() => setViewMode(mode)}
                className={`px-6 py-2 rounded-full text-[9px] font-black uppercase tracking-[0.3em] transition-all ${viewMode === mode ? 'bg-white dark:bg-slate-800 text-black dark:text-white shadow-sm' : 'text-brand-secondary hover:text-black dark:hover:text-white'}`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        {viewMode === 'month' && (
          <div className="grid grid-cols-7 border-t border-brand-border dark:border-slate-800 bg-brand-light/30 dark:bg-black/10">
            {weekDays.map(day => (
              <div key={day} className="py-3 text-center text-[9px] font-black text-brand-secondary/40 uppercase tracking-[0.4em]">{day}</div>
            ))}
          </div>
        )}

        <div className="flex-1 flex flex-col min-h-0 overflow-auto no-scrollbar">
           {viewMode === 'month' && renderMonthView()}
           {viewMode === 'week' && renderWeekView()}
           {viewMode === 'day' && (
             <div className="p-12 animate-fade-in-up">
                <div className="max-w-4xl space-y-12">
                   <div>
                     <p className="text-[10px] font-black uppercase tracking-[0.5em] text-brand-secondary mb-2">{weekDays[activeDate.getDay()]} Core Log</p>
                     <h2 className="text-7xl nike-title">{activeDate.getDate()} {monthNames[activeDate.getMonth()]}</h2>
                   </div>
                   
                   <div className="relative border-l-2 border-brand-border dark:border-slate-800 ml-4 pl-12 space-y-12 pb-12">
                      {getEventsForDate(activeDate).length > 0 ? getEventsForDate(activeDate).map((event, index) => (
                        <div 
                          key={event.id}
                          onClick={() => { setEditingEvent(event); setIsPanelOpen(true); }}
                          style={{ animationDelay: `${index * 0.15}s`, animationFillMode: 'both' }}
                          className="group relative flex flex-col p-10 bg-white dark:bg-slate-900 border border-brand-border dark:border-slate-800 rounded-[40px] hover:border-black dark:hover:border-white transition-all cursor-pointer shadow-sm animate-fade-in-up hover:scale-[1.02]"
                        >
                          <div className="absolute -left-[61px] top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white dark:bg-black border-2 border-black dark:border-white z-10 group-hover:scale-150 transition-transform"></div>
                          
                          <div className="flex justify-between items-start mb-6">
                            <span className="text-4xl nike-title tracking-tighter">{event.time}</span>
                            <div className="px-4 py-1.5 rounded-full text-[8px] font-black uppercase tracking-widest bg-black text-white dark:bg-white dark:text-black">
                               {event.type}
                            </div>
                          </div>
                          <h4 className="text-2xl nike-title mb-4">{event.title}</h4>
                          <p className="text-brand-secondary text-sm leading-relaxed max-w-2xl">{event.description}</p>
                          
                          <div className="mt-8 flex items-center gap-6 opacity-40 group-hover:opacity-100 transition-opacity">
                             <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${event.status === 'done' ? 'bg-green-500 text-white' : 'border border-brand-border text-brand-secondary'}`}>
                               {event.status}
                             </div>
                             <span className="text-[9px] font-black uppercase tracking-widest text-brand-secondary">UID: {event.id.toUpperCase()}</span>
                          </div>
                        </div>
                      )) : (
                        <div className="py-40 flex flex-col items-center justify-center border-2 border-dashed border-brand-border dark:border-slate-800 rounded-[60px] opacity-10 -ml-12">
                          <Clock className="w-20 h-20 mb-8" />
                          <p className="text-[12px] font-black uppercase tracking-[1em] text-center">Operational Queue Clear</p>
                        </div>
                      )}
                   </div>
                </div>
             </div>
           )}
        </div>
      </div>

      {/* Sidebar Controls - Right */}
      <div className="w-full lg:w-[360px] flex flex-col gap-6 shrink-0 z-10">
        <div className="bg-white dark:bg-slate-900 border border-brand-border dark:border-slate-800 rounded-[40px] p-8 shadow-sm">
          <h2 className="text-xl nike-title text-black dark:text-white mb-8">Console Tools</h2>
          <button 
            onClick={() => openNewEvent()}
            className="w-full py-5 bg-black dark:bg-white text-white dark:text-black rounded-full text-[11px] font-black uppercase tracking-[0.3em] mb-8 hover:scale-[1.02] transition-all active:scale-95 flex items-center justify-center gap-3"
          >
            <Plus className="w-4 h-4" /> Add Record
          </button>
          
          <div className="space-y-6">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-secondary group-focus-within:text-black dark:group-focus-within:text-white" />
              <input 
                type="text" 
                placeholder="Find session..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-brand-light dark:bg-black border border-brand-border dark:border-slate-800 rounded-full py-4 pl-12 pr-4 text-[10px] font-black uppercase tracking-widest outline-none focus:border-black dark:focus:border-white transition-all"
              />
            </div>

            <div className="space-y-3">
              <h4 className="text-[8px] font-black uppercase tracking-[0.4em] text-brand-secondary ml-2">Type Filters</h4>
              {(Object.keys(activeFilters) as EventType[]).map(type => (
                <button 
                  key={type}
                  onClick={() => setActiveFilters(prev => ({ ...prev, [type]: !prev[type] }))}
                  className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all border ${activeFilters[type] ? 'border-brand-border dark:border-slate-700 bg-brand-light/40 dark:bg-white/5' : 'opacity-20 grayscale border-transparent'}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: eventColors[type] }} />
                    <span className="text-[10px] font-black uppercase tracking-widest text-black dark:text-white">{type}</span>
                  </div>
                  {activeFilters[type] && <Check className="w-3 h-3 text-black dark:text-white" />}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex-1 bg-black dark:bg-white text-white dark:text-black rounded-[40px] p-8 shadow-xl overflow-hidden flex flex-col">
          <p className="text-[8px] font-black uppercase tracking-[0.4em] opacity-40 mb-6">Next Up</p>
          <div className="flex-1 overflow-y-auto no-scrollbar space-y-8">
            {getEventsForDate(activeDate).length > 0 ? getEventsForDate(activeDate).map(event => (
              <div key={event.id} className="group cursor-pointer border-b border-white/10 dark:border-black/10 pb-6">
                <div className="flex items-center gap-2 mb-2 opacity-60">
                  <Clock className="w-3 h-3" />
                  <span className="text-[10px] font-black uppercase tracking-widest">{event.time}</span>
                </div>
                <h4 className="text-sm font-black uppercase tracking-tight group-hover:translate-x-2 transition-transform">{event.title}</h4>
              </div>
            )) : (
              <div className="h-full flex flex-col items-center justify-center opacity-30">
                <Clock className="w-12 h-12 mb-6" />
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-center">Timeline Empty</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modern Record Drawer - Hidden Logic Added */}
      <div 
        className={`
          fixed inset-y-0 right-0 w-full sm:w-[520px] bg-white dark:bg-slate-950 shadow-2xl z-50 transition-all duration-700 ease-[cubic-bezier(0.2,1,0.3,1)]
          ${isPanelOpen ? 'translate-x-0 opacity-100 visible pointer-events-auto' : 'translate-x-full opacity-0 invisible pointer-events-none'}
          border-l border-brand-border dark:border-slate-800
        `}
      >
        <div className="p-12 h-full flex flex-col relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-[0.03] nike-title text-9xl pointer-events-none select-none">
            EDT<br/>_01
          </div>

          <div className="flex justify-between items-center mb-16 relative z-10">
            <h3 className="text-4xl nike-title">{editingEvent.id ? 'Modify Record' : 'Create Session'}</h3>
            <button onClick={() => setIsPanelOpen(false)} className="w-12 h-12 rounded-full border border-brand-border dark:border-slate-800 flex items-center justify-center hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 space-y-12 overflow-y-auto no-scrollbar relative z-10 pb-12">
            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-[0.5em] text-brand-secondary">Session Key</label>
              <input 
                type="text"
                value={editingEvent.title || ''}
                onChange={e => setEditingEvent(p => ({ ...p, title: e.target.value }))}
                className="w-full bg-brand-light dark:bg-black border-2 border-transparent focus:border-black dark:focus:border-white rounded-3xl px-8 py-7 text-2xl font-black uppercase tracking-tight transition-all outline-none shadow-inner"
                placeholder="IDENTIFIER..."
              />
            </div>

            <div className="grid grid-cols-2 gap-10">
              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-[0.5em] text-brand-secondary">Time Start</label>
                <input 
                  type="time"
                  value={editingEvent.time || ''}
                  onChange={e => setEditingEvent(p => ({ ...p, time: e.target.value }))}
                  className="w-full bg-brand-light dark:bg-black border-none rounded-3xl px-8 py-6 text-sm font-black"
                />
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-[0.5em] text-brand-secondary">Mission Class</label>
                <select 
                  value={editingEvent.type || 'deadline'}
                  onChange={e => setEditingEvent(p => ({ ...p, type: e.target.value as EventType }))}
                  className="w-full bg-brand-light dark:bg-black border-none rounded-3xl px-8 py-6 text-[10px] font-black uppercase tracking-widest"
                >
                  <option value="deadline">Shoot Day</option>
                  <option value="meeting">Briefing</option>
                  <option value="routine">Studio Maintenance</option>
                  <option value="personal">Review Session</option>
                </select>
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-[0.5em] text-brand-secondary">Operational Brief</label>
              <textarea 
                rows={6}
                value={editingEvent.description || ''}
                onChange={e => setEditingEvent(p => ({ ...p, description: e.target.value }))}
                className="w-full bg-brand-light dark:bg-black border-2 border-transparent focus:border-black dark:focus:border-white rounded-[40px] px-8 py-8 text-base font-medium leading-relaxed resize-none transition-all outline-none"
                placeholder="Define scope and technical requirements..."
              />
            </div>

            <div className="space-y-4">
               <label className="text-[10px] font-black uppercase tracking-[0.5em] text-brand-secondary">System Status</label>
               <div className="grid grid-cols-2 gap-6">
                  {(['pending', 'done'] as const).map(s => (
                    <button
                      key={s}
                      onClick={() => setEditingEvent(p => ({ ...p, status: s }))}
                      className={`py-6 rounded-3xl text-[10px] font-black uppercase tracking-widest border-2 transition-all ${editingEvent.status === s ? 'bg-black dark:bg-white text-white dark:text-black border-black dark:border-white' : 'border-brand-border dark:border-slate-800 text-brand-secondary'}`}
                    >
                      {s}
                    </button>
                  ))}
               </div>
            </div>
          </div>

          <div className="pt-10 border-t border-brand-border dark:border-slate-800 flex gap-6 relative z-10">
            {editingEvent.id && (
              <button 
                onClick={() => { setEvents(prev => prev.filter(ev => ev.id !== editingEvent.id)); setIsPanelOpen(false); }}
                className="p-8 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-[40px] transition-all"
              >
                <Trash2 className="w-8 h-8" />
              </button>
            )}
            <button onClick={saveEvent} className="flex-1 py-8 bg-black dark:bg-white text-white dark:text-black rounded-[40px] text-[13px] font-black uppercase tracking-[0.5em] hover:scale-[1.02] transition-all active:scale-95 shadow-2xl">
              Sync Ledger
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarView;