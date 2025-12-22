
import React, { useState, useMemo } from 'react';
import { 
  ChevronLeft, ChevronRight, Plus, X, 
  Check, Trash2, Clock, Camera, Filter, Search, Tag
} from './Icons';
import { Project } from '../types';

interface CalendarViewProps {
  initialProjects: Project[];
}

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

const CalendarView: React.FC<CalendarViewProps> = ({ initialProjects }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [activeDate, setActiveDate] = useState<Date>(normalizeDate(new Date()));
  const [viewMode, setViewMode] = useState<ViewMode>('month');
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingEvent, setEditingEvent] = useState<Partial<CalendarEvent>>({});
  const [activeFilters] = useState<Record<EventType, boolean>>({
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
    const projectEvents: CalendarEvent[] = initialProjects.map(p => ({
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
      { id: 'rt-1', title: 'Gear Calibration', date: today, type: 'routine', time: '09:00', description: 'Studio-wide lens recalibration.', status: 'done' },
      { id: 'rt-2', title: 'Creative Strategy', date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1), type: 'meeting', time: '11:00', description: 'Brainstorming session.', status: 'pending' }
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
              className={`min-h-[120px] p-3 border-r border-b border-brand-border dark:border-slate-800 cursor-pointer transition-all relative ${isSelected ? 'bg-black/5 dark:bg-white/5' : 'hover:bg-brand-light/50 dark:hover:bg-slate-800/30'}`}
            >
              <div className="flex justify-between items-start">
                <span className={`text-xs font-black tracking-tighter ${isSelected ? 'text-black dark:text-white underline underline-offset-4' : isToday ? 'text-orange-500' : 'text-brand-secondary/60'}`}>
                  {i + 1 < 10 ? `0${i + 1}` : i + 1}
                </span>
              </div>
              <div className="mt-2 space-y-1">
                {dayEvents.slice(0, 2).map(e => (
                  <div key={e.id} className="text-[8px] font-black uppercase tracking-tight text-brand-secondary truncate py-1 px-1.5 bg-brand-light dark:bg-black/40 border border-brand-border/30 rounded">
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

  return (
    <div className="flex flex-col lg:flex-row gap-8 h-full min-h-[800px] relative">
      <div className="flex-1 bg-white dark:bg-slate-900 border border-brand-border dark:border-slate-800 rounded-[40px] overflow-hidden flex flex-col shadow-sm">
        <div className="p-8 flex justify-between items-center">
          <h3 className="text-3xl nike-title tracking-tighter text-black dark:text-white">
            {monthNames[currentDate.getMonth()]} <span className="text-brand-secondary/20">{currentDate.getFullYear()}</span>
          </h3>
          <div className="flex gap-2 bg-brand-light dark:bg-black/40 p-1.5 rounded-full border border-brand-border dark:border-slate-800">
            <button onClick={handlePrev} className="p-2 text-black dark:text-white"><ChevronLeft className="w-4 h-4" /></button>
            <button onClick={handleNext} className="p-2 text-black dark:text-white"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
        <div className="flex-1 flex flex-col overflow-auto">
           {viewMode === 'month' && renderMonthView()}
        </div>
      </div>
      <div 
        className={`fixed inset-y-0 right-0 w-full sm:w-[520px] bg-white dark:bg-slate-950 shadow-2xl z-50 transition-all duration-700 ${isPanelOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="p-12 h-full flex flex-col">
          <div className="flex justify-between items-center mb-16">
            <h3 className="text-4xl nike-title">Modify Session</h3>
            <button onClick={() => setIsPanelOpen(false)}><X className="w-5 h-5" /></button>
          </div>
          <button onClick={saveEvent} className="py-8 bg-black dark:bg-white text-white dark:text-black rounded-[40px] font-black uppercase tracking-[0.5em]">Sync Ledger</button>
        </div>
      </div>
    </div>
  );
};

export default CalendarView;
