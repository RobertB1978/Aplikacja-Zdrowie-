import React, { useState } from 'react';
import { useStore, showToast } from '../store';
import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar as CalendarIcon, ChevronLeft, ChevronRight, Star, Plus, Trash2, X } from 'lucide-react';

export function CalendarScreen() {
  const { calendarEvents, addCalendarEvent, deleteCalendarEvent, accessCode, userName, selectedTimezone } = useStore();
  const [currentDate, setCurrentDate] = useState(() => new Date());
  const [selectedDateStr, setSelectedDateStr] = useState<string | null>(null);
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventDesc, setNewEventDesc] = useState('');

  const startHolidays = new Date('2026-07-16T00:00:00');

  const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayIndex = new Date(year, month, 1).getDay(); // 0 is Sunday
  
  const offset = firstDayIndex === 0 ? 6 : firstDayIndex - 1;

  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanksArray = Array.from({ length: offset }, (_, i) => i);

  const monthNames = [
    'Styczeń', 'Luty', 'Marzec', 'Kwiecień', 'Maj', 'Czerwiec', 
    'Lipiec', 'Sierpień', 'Wrzesień', 'Październik', 'Listopad', 'Grudzień'
  ];

  const weekDays = ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'Sb', 'Nd'];

  const now = new Date();
  const isToday = (day: number) => {
    return now.getDate() === day && now.getMonth() === month && now.getFullYear() === year;
  };

  const isHolidayStart = (day: number) => {
    return startHolidays.getDate() === day && startHolidays.getMonth() === month && startHolidays.getFullYear() === year;
  };

  const getDateStr = (day: number) => {
    const mm = String(month + 1).padStart(2, '0');
    const dd = String(day).padStart(2, '0');
    return `${year}-${mm}-${dd}`;
  };

  const hasEvents = (dateStr: string) => {
    return (calendarEvents || []).some(e => e.date === dateStr);
  };

  const handleAddEvent = async () => {
    if (!selectedDateStr) return;
    if (!newEventTitle.trim()) {
      showToast('Tytuł notatki nie może być pusty', 'error');
      return;
    }
    await addCalendarEvent({
      id: crypto.randomUUID(),
      workspaceId: accessCode!,
      date: selectedDateStr,
      title: newEventTitle.trim(),
      description: newEventDesc.trim(),
      authorName: userName || 'Anonim',
      createdAt: Date.now()
    });
    setNewEventTitle('');
    setNewEventDesc('');
    showToast('Dodano z powodzeniem', 'success');
  };

  const selectedDateEvents = (calendarEvents || []).filter(e => e.date === selectedDateStr).sort((a,b) => b.createdAt - a.createdAt);

  return (
    <div className="flex flex-col h-screen bg-app-bg pb-24">
      <header className="flex items-center justify-between p-4 bg-app-surface border-b border-app-border z-10 shadow-sm relative shrink-0">
        <div className="flex items-center gap-3">
          <Link to="/dashboard" className="p-2 -ml-2 rounded-full hover:bg-app-muted-bg text-app-text transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-lg font-semibold text-app-text flex items-center gap-2">
            <CalendarIcon className="w-5 h-5" /> Kalendarz
          </h1>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-4 max-w-lg w-full mx-auto">
        <div className="bg-app-surface rounded-2xl p-4 shadow-sm border border-app-border mb-6 select-none shadow-md">
          <div className="flex items-center justify-between mb-4">
            <button onClick={prevMonth} className="p-2 rounded-full border border-app-border hover:bg-app-muted-bg transition">
              <ChevronLeft className="w-5 h-5 text-app-text" />
            </button>
            <h2 className="text-lg font-bold text-app-text">{monthNames[month]} {year}</h2>
            <button onClick={nextMonth} className="p-2 rounded-full border border-app-border hover:bg-app-muted-bg transition">
              <ChevronRight className="w-5 h-5 text-app-text" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center mb-2">
            {weekDays.map(wd => (
              <div key={wd} className="text-[10px] font-bold text-app-text-muted uppercase tracking-wider py-1">
                {wd}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {blanksArray.map(b => (
              <div key={`blank-${b}`} className="aspect-square"></div>
            ))}
            {daysArray.map(day => {
              const dateStr = getDateStr(day);
              const holiday = isHolidayStart(day);
              const tDay = isToday(day);
              const isSelected = selectedDateStr === dateStr;
              const hasEvt = hasEvents(dateStr);

              return (
                <div 
                  key={day} 
                  onClick={() => setSelectedDateStr(dateStr)}
                  className={`
                    relative aspect-square flex flex-col items-center justify-center rounded-xl text-sm transition-all cursor-pointer border
                    ${isSelected ? 'ring-2 ring-amber-500 border-transparent shadow-md' : 'border-transparent'}
                    ${holiday ? 'bg-amber-500 text-white font-bold' : ''}
                    ${tDay && !holiday && !isSelected ? 'border-app-accent text-app-accent font-bold' : ''}
                    ${!holiday && !tDay && !isSelected ? 'text-app-text hover:bg-app-muted-bg' : ''}
                  `}
                >
                  <span>{day}</span>
                  {hasEvt && !holiday && (
                     <div className="absolute bottom-1 w-1 h-1 rounded-full bg-amber-500"></div>
                  )}
                  {holiday && (
                    <div className="absolute -top-1 -right-1 text-white bg-red-500 rounded-full w-4 h-4 flex items-center justify-center drop-shadow-md">
                      <Star className="w-2.5 h-2.5" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-6 pt-4 border-t border-app-border">
            <div className="flex items-center gap-2 text-sm text-app-text">
              <div className="w-4 h-4 rounded-full bg-amber-500 flex items-center justify-center shadow-sm text-white shrink-0">
                <Star className="w-2.5 h-2.5" />
              </div>
              <span className="font-semibold text-app-text">16 Lipca 2026 - Początek Wakacji!</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-app-text mt-2">
              <div className="w-1 h-1 rounded-full bg-amber-500 ml-1.5 shrink-0"></div>
              <span className="text-app-text-muted ml-1.5">Dzień posiada notatkę (kliknij dzień)</span>
            </div>
          </div>
        </div>
      </div>

      {selectedDateStr && (
        <div className="fixed inset-0 z-50 bg-black/60 flex flex-col justify-end">
          <div className="bg-app-surface w-full rounded-t-3xl max-h-[85vh] flex flex-col shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
            <div className="flex items-center justify-between p-5 border-b border-app-border shrink-0">
              <h2 className="text-xl font-bold flex items-center gap-3">
                <CalendarIcon className="w-6 h-6 text-amber-500" />
                {selectedDateStr}
              </h2>
              <button 
                onClick={() => setSelectedDateStr(null)}
                className="p-2 rounded-full bg-app-muted-bg hover:bg-app-border transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-5">
              <div className="mb-6 space-y-3">
                <input 
                  type="text" 
                  value={newEventTitle}
                  onChange={e => setNewEventTitle(e.target.value)}
                  placeholder="Dodaj tytuł wydarzenia lub notatkę..." 
                  className="w-full bg-app-bg border border-app-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    value={newEventDesc}
                    onChange={e => setNewEventDesc(e.target.value)}
                    placeholder="Opcjonalny opis" 
                    className="flex-1 bg-app-bg border border-app-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                  <button 
                    onClick={handleAddEvent}
                    className="bg-amber-500 text-white font-bold px-6 py-3 rounded-xl shadow-sm hover:bg-amber-600 transition-colors shrink-0"
                  >
                    Dodaj
                  </button>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold text-app-text-muted uppercase tracking-wider mb-4">Plan na ten dzień</h3>
                {selectedDateEvents.length === 0 ? (
                  <p className="text-app-text-muted text-sm text-center py-6 bg-app-muted-bg rounded-xl border border-dashed border-app-border">Brak notatek w tym dniu.</p>
                ) : (
                  <div className="space-y-3">
                    {selectedDateEvents.map(evt => (
                      <div key={evt.id} className="bg-app-bg border border-app-border p-4 rounded-xl flex gap-4 shadow-sm relative group overflow-hidden">
                        <div className="w-1.5 h-full bg-amber-500 absolute left-0 top-0"></div>
                        <div className="flex-1 pl-2">
                          <h4 className="font-bold text-app-text text-base">{evt.title}</h4>
                          {evt.description && <p className="text-sm text-app-text-muted mt-1 leading-relaxed">{evt.description}</p>}
                          <div className="text-[10px] text-app-text-muted mt-3 font-medium uppercase tracking-wider">
                            Dodał: {evt.authorName}
                          </div>
                        </div>
                        <button 
                          onClick={() => deleteCalendarEvent(evt.id)}
                          className="text-red-500 p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg h-fit transition-colors shrink-0 opacity-0 group-hover:opacity-100"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
