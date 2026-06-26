import React, { useState, useEffect } from 'react';
import { useStore } from '../store';
import { Link, useNavigate } from 'react-router-dom';
import { Map, MapPin, Calendar, Star, ChevronRight, Settings, Copy, Check, Users, HelpCircle, MessageSquare, FileText, Image } from 'lucide-react';

export function Dashboard() {
    const { collections, activeCollectionId, places, accessCode, userId, notes, deferredPrompt, clearDeferredPrompt, selectedTimezone, setSelectedTimezone } = useStore();
const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [currentTime, setCurrentTime] = useState(Date.now());
  
  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(Date.now()), 60000);
    return () => clearInterval(interval);
  }, []);
  
  const activeCollection = collections.find(c => c.id === activeCollectionId) || collections[0];
  const collectionPlaces = activeCollection ? places.filter(p => p.collectionId === activeCollection.id || (!p.collectionId && activeCollection.id === 'seed-collection')) : [];
  const plannedPlaces = collectionPlaces.filter(p => p.status === 'W planie' || p.status === 'Chcemy odwiedzić');
  const visitedPlaces = collectionPlaces.filter(p => p.status === 'Odwiedzone');
  
  const totalPlaces = collectionPlaces.filter(p => p.status !== 'Odpuścić').length;
  const progressPercentage = totalPlaces === 0 ? 0 : Math.round((visitedPlaces.length / totalPlaces) * 100);

  const topPlaces = [...collectionPlaces]
    .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
    .slice(0, 3);

  const handleCopyCode = () => {
    if (accessCode) {
      try {
        if (navigator.clipboard) {
           navigator.clipboard.writeText(accessCode).catch(() => fallbackCopyTextToClipboard(accessCode));
        } else {
           fallbackCopyTextToClipboard(accessCode);
        }
      } catch (err) {
        fallbackCopyTextToClipboard(accessCode);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const fallbackCopyTextToClipboard = (text: string) => {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";  // avoid scrolling to bottom
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand('copy');
    } catch (err) {
      console.error('Fallback: Oops, unable to copy', err);
    }
    document.body.removeChild(textArea);
  };

  const sourceLinks = useStore(state => state.sourceLinks);
  const sharedMaps = activeCollection ? sourceLinks?.filter(l => l.placeId === activeCollection.id && l.type === 'shared_map') || [] : [];
    const { addSourceLink, deleteSourceLink } = useStore();
  const [isAddingLink, setIsAddingLink] = useState(false);
  const [newLinkUrl, setNewLinkUrl] = useState('');
  const [newLinkLabel, setNewLinkLabel] = useState('');

  const handleAddSharedMap = () => {
    if (!activeCollection) return;
    if (!newLinkUrl || !newLinkLabel) return;

    let url = newLinkUrl.trim();
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
        url = 'https://' + url;
    }

    addSourceLink({
      id: 'link-' + Date.now(),
      placeId: activeCollection.id,
      label: newLinkLabel.trim(),
      url,
      type: 'shared_map',
      createdAt: Date.now()
    });
    
    setIsAddingLink(false);
    setNewLinkUrl('');
    setNewLinkLabel('');
  };

  return (
    <div>
      {deferredPrompt && (
        <div className="bg-app-accent text-white p-3 flex justify-between items-center shadow-md">
          <div className="flex flex-col">
            <span className="font-bold text-sm">Zainstaluj Aplikację</span>
            <span className="text-xs opacity-90">Dodaj do ekranu głównego dla wygody</span>
          </div>
          <button 
            onClick={async () => {
              deferredPrompt.prompt();
              const { outcome } = await deferredPrompt.userChoice;
              if (outcome === 'accepted') {
                clearDeferredPrompt();
              }
            }}
            className="bg-white text-app-accent px-4 py-1.5 rounded-full font-bold text-sm hover:bg-gray-100 transition-colors"
          >
            Zainstaluj
          </button>
        </div>
      )}
      <div className="bg-app-primary text-app-surface px-6 pt-12 pb-8 rounded-b-[2rem] relative">
        <div className="absolute top-6 right-6 flex items-center gap-2">
          <button onClick={() => navigate('/help')} className="p-2 rounded-full hover:bg-white/10 transition-colors">
            <HelpCircle className="w-6 h-6 text-white/90" />
          </button>
          <button onClick={() => navigate('/settings')} className="p-2 rounded-full hover:bg-white/10 transition-colors">
            <Settings className="w-6 h-6 text-white/90" />
          </button>
        </div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-amber-400 rounded-2xl rotate-3 flex items-center justify-center shadow-[0_4px_12px_rgba(251,191,36,0.5)] border-2 border-white/20">
            <span className="text-3xl" role="img" aria-label="banana">🍌</span>
          </div>
          <div>
            <h1 className="text-3xl font-black tracking-tight flex items-center text-white drop-shadow-sm">
              AtlasFlow <span className="text-amber-400 ml-1">.</span>
            </h1>
          </div>
        </div>
        
        {/* WORKSPACE INFO */}
        <div className="flex items-center gap-2 mb-4 flex-wrap">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 rounded-full text-xs font-semibold tracking-wide">
            {accessCode ? <Users className="w-3.5 h-3.5" /> : null}
            {accessCode ? 'Wspólna przestrzeń online' : 'Tryb lokalny'}
          </div>
          {accessCode && (
            <button 
              onClick={handleCopyCode}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 border border-white/20 hover:bg-white/20 rounded-full text-xs font-mono font-medium transition-colors"
            >
              <span>{accessCode}</span>
              {copied ? <Check className="w-3 h-3 text-green-300" /> : <Copy className="w-3 h-3" />}
            </button>
          )}
        </div>

        {/* COUNTDOWN WIDGET */}
        <div className="bg-amber-500/20 p-4 rounded-2xl backdrop-blur-sm border border-amber-500/30 mb-6 flex items-center justify-between">
          <div>
            <div className="text-xs text-amber-200 uppercase tracking-widest font-semibold mb-1 flex items-center gap-1">
              <Star className="w-3.5 h-3.5" /> Start Wakacji
            </div>
            <div className="text-white font-bold text-sm">16 Lipca 2026 r.</div>
          </div>
          <div className="text-right">
            {(() => {
              const target = new Date('2026-07-16T00:00:00');
              const now = new Date(currentTime);
              const diffProps = Math.max(0, target.getTime() - now.getTime());
              const days = Math.floor(diffProps / (1000 * 60 * 60 * 24));
              return (
                <>
                  <div className="text-2xl font-black text-amber-300 leading-none">{days}</div>
                  <div className="text-[10px] text-amber-200 uppercase tracking-wider font-semibold">Dni Zostało</div>
                </>
              );
            })()}
          </div>
        </div>
        
        {/* WORLD CLOCK */}
        <div className="bg-app-surface/10 p-4 rounded-2xl backdrop-blur-sm border border-white/10 mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex-1 w-full relative">
            <div className="text-xs text-white/70 uppercase tracking-widest font-semibold mb-1">Strefa czasowa:</div>
            <select
              value={selectedTimezone || 'Europe/Warsaw'}
              onChange={(e) => setSelectedTimezone(e.target.value)}
              className="w-full bg-transparent text-lg font-bold text-white appearance-none focus:outline-none [&>option]:text-app-text border-b border-white/20 pb-1 cursor-pointer"
            >
              <option value="Europe/Warsaw">Polska (Warszawa)</option>
              <option value="Europe/Athens">Grecja (Ateny)</option>
              <option value="Europe/London">Wielka Brytania (Londyn)</option>
              <option value="Asia/Dubai">Zjednoczone Emiraty Arabskie (Dubaj)</option>
              <option value="America/New_York">USA (Nowy Jork)</option>
              <option value="America/Los_Angeles">USA (Los Angeles)</option>
              <option value="Asia/Tokyo">Japonia (Tokio)</option>
              <option value="Australia/Sydney">Australia (Sydney)</option>
            </select>
          </div>
          <div className="text-4xl font-black text-amber-400 tracking-widest shrink-0 text-right">
            {new Date(currentTime).toLocaleTimeString('pl-PL', { timeZone: selectedTimezone || 'Europe/Warsaw', hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
        
        <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-sm border border-white/10 mb-6 relative">
          <div className="text-xs text-white/70 uppercase tracking-widest font-semibold mb-1">Miejsca w trasie:</div>
          <select 
            value={activeCollection.id}
            onChange={(e) => {
              if (e.target.value === 'new') {
                const name = window.prompt('Podaj nazwę nowej trasy (np. Chorwacja 2027):');
                const { addCollection, setActiveCollection } = useStore.getState();
                if (name && name.trim()) {
                  const newColId = 'col-' + Date.now();
                  addCollection({
                    id: newColId,
                    title: name.trim(),
                    description: '',
                    createdAt: Date.now(),
                    updatedAt: Date.now()
                  });
                  setActiveCollection(newColId);
                }
              } else {
                useStore.getState().setActiveCollection(e.target.value);
              }
            }}
            className="w-full bg-transparent text-lg font-medium text-white appearance-none focus:outline-none [&>option]:text-app-text border-b border-white/20 pb-1 cursor-pointer"
          >
            {collections.map(c => (
              <option key={c.id} value={c.id}>{c.title}</option>
            ))}
            <option value="new" className="font-bold">+ Dodaj nową kategorię/trasę</option>
          </select>
          <div className="absolute right-4 bottom-5 pointer-events-none text-white/70">
            <ChevronRight className="w-5 h-5 rotate-90" />
          </div>
        </div>

        <div className="mb-6">
          <div className="flex justify-between text-xs text-white/80 font-medium mb-2 uppercase tracking-wide">
            <span>Postęp ({visitedPlaces.length}/{totalPlaces})</span>
            <span>{progressPercentage}%</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden border border-white/10">
            <div 
              className="bg-app-accent h-2 rounded-full transition-all duration-500 ease-out" 
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="bg-white/5 rounded-xl border border-white/10 p-3 flex-1 flex flex-col items-center">
            <div className="text-xl font-bold">{collectionPlaces.length}</div>
            <div className="text-[10px] text-white/70 uppercase font-medium">Miejsc</div>
          </div>
          <div className="bg-white/5 rounded-xl border border-white/10 p-3 flex-1 flex flex-col items-center">
            <div className="text-xl font-bold">{plannedPlaces.length}</div>
            <div className="text-[10px] text-white/70 uppercase font-medium">W planie</div>
          </div>
        </div>
      </div>

      <div className="px-6 py-8 md:grid md:grid-cols-2 md:gap-8 max-w-5xl mx-auto">
        <div className="mb-8 md:mb-0">
          <h2 className="text-sm uppercase tracking-widest font-semibold text-app-text-muted mb-4">Szybkie akcje</h2>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
            <Link to="/map" className="flex items-center gap-3 bg-app-surface p-3 rounded-xl shadow-sm border border-app-border hover:bg-app-muted-bg transition-colors">
              <div className="w-10 h-10 bg-app-accent/10 rounded-full flex items-center justify-center text-app-accent shrink-0">
                <Map className="w-5 h-5" />
              </div>
              <span className="font-medium text-app-text text-sm">Mapa</span>
            </Link>
            <Link to="/plan" className="flex items-center gap-3 bg-app-surface p-3 rounded-xl shadow-sm border border-app-border hover:bg-app-muted-bg transition-colors">
              <div className="w-10 h-10 bg-amber-50 rounded-full flex items-center justify-center text-amber-600 shrink-0 dark:bg-amber-900/30 dark:text-amber-400">
                <Calendar className="w-5 h-5" />
              </div>
              <span className="font-medium text-app-text text-sm">Plan</span>
            </Link>
            <Link to="/chat" className="flex items-center gap-3 bg-app-surface p-3 rounded-xl shadow-sm border border-app-border hover:bg-app-muted-bg transition-colors">
              <div className="w-10 h-10 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 shrink-0 dark:bg-indigo-900/30 dark:text-indigo-400">
                <MessageSquare className="w-5 h-5" />
              </div>
              <span className="font-medium text-app-text text-sm">Czat</span>
            </Link>
            <Link to="/gallery" className="flex items-center gap-3 bg-app-surface p-3 rounded-xl shadow-sm border border-app-border hover:bg-app-muted-bg transition-colors">
              <div className="w-10 h-10 bg-pink-50 rounded-full flex items-center justify-center text-pink-600 shrink-0 dark:bg-pink-900/30 dark:text-pink-400">
                <Image className="w-5 h-5" />
              </div>
              <span className="font-medium text-app-text text-sm">Galeria</span>
            </Link>
            <Link to="/calendar" className="flex items-center gap-3 bg-app-surface p-3 rounded-xl shadow-sm border border-app-border hover:bg-app-muted-bg transition-colors">
              <div className="w-10 h-10 bg-teal-50 rounded-full flex items-center justify-center text-teal-600 shrink-0 dark:bg-teal-900/30 dark:text-teal-400">
                <Calendar className="w-5 h-5" />
              </div>
              <span className="font-medium text-app-text text-sm">Kalendarz</span>
            </Link>
            <Link to="/activity" className="flex items-center gap-3 bg-app-surface p-3 rounded-xl shadow-sm border border-app-border hover:bg-app-muted-bg transition-colors">
              <div className="w-10 h-10 bg-rose-50 rounded-full flex items-center justify-center text-rose-600 shrink-0 dark:bg-rose-900/30 dark:text-rose-400">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <span className="font-medium text-app-text text-sm">Aktywność</span>
            </Link>
            <Link to="/notes" className="flex items-center gap-3 bg-app-surface p-3 rounded-xl shadow-sm border border-app-border hover:bg-app-muted-bg transition-colors">
              <div className="w-10 h-10 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 shrink-0 dark:bg-emerald-900/30 dark:text-emerald-400">
                <FileText className="w-5 h-5" />
              </div>
              <span className="font-medium text-app-text text-sm">Notatki</span>
            </Link>
            <Link to="/add" className="flex items-center gap-3 bg-app-surface p-3 rounded-xl shadow-sm border border-app-border hover:bg-app-muted-bg transition-colors">
              <div className="w-10 h-10 bg-teal-50 rounded-full flex items-center justify-center text-teal-600 shrink-0 dark:bg-teal-900/30 dark:text-teal-400">
                <MapPin className="w-5 h-5" />
              </div>
              <span className="font-medium text-app-text text-sm">Nowe</span>
            </Link>
          </div>
        </div>

        <div>
          <div className="flex justify-between items-end mb-4">
            <h2 className="text-sm uppercase tracking-widest font-semibold text-app-text-muted">Do sprawdzenia</h2>
            <Link to="/places" className="text-xs text-app-accent font-semibold uppercase hover:underline">Wszystkie</Link>
          </div>
          
          <div className="space-y-3">
            {topPlaces.map(place => (
              <Link key={place.id} to={`/places/${place.id}`} className="block bg-app-surface p-4 rounded-xl shadow-[0_2px_8px_-4px_rgba(0,0,0,0.1)] border border-app-border hover:bg-app-muted-bg transition-colors flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-app-text">{place.name}</h3>
                  <span className="text-xs font-semibold uppercase tracking-wider text-app-text-muted">{place.category}</span>
                </div>
                <ChevronRight className="w-5 h-5 text-app-text-muted shrink-0" />
              </Link>
            ))}
            {topPlaces.length === 0 && (
              <div className="text-center p-6 text-app-text-muted bg-app-muted-bg rounded-xl border border-app-border text-sm">
                Nie masz jeszcze żadnych miejsc.
              </div>
            )}
          </div>

          <div className="mt-8">
            <div className="flex justify-between items-end mb-4">
              <h2 className="text-sm uppercase tracking-widest font-semibold text-app-text-muted">Udostępnione Listy i Mapy</h2>
              {!isAddingLink && (
                <button onClick={() => setIsAddingLink(true)} className="text-xs text-app-accent font-semibold uppercase hover:underline">
                  + Dodaj Link
                </button>
              )}
            </div>
            
            <div className="space-y-3">
              {isAddingLink && (
                <div className="bg-app-muted-bg p-4 rounded-xl border border-app-border mb-3 space-y-3">
                  <input
                    type="text"
                    value={newLinkUrl}
                    onChange={(e) => setNewLinkUrl(e.target.value)}
                    placeholder="Wklej link (np. Google Maps)"
                    className="w-full bg-app-surface text-app-text px-3 py-2 rounded-lg border border-app-border text-sm focus:outline-none focus:ring-2 focus:ring-app-accent/30"
                  />
                  <input
                    type="text"
                    value={newLinkLabel}
                    onChange={(e) => setNewLinkLabel(e.target.value)}
                    placeholder="Nazwa (np. Moja Lista Google)"
                    className="w-full bg-app-surface text-app-text px-3 py-2 rounded-lg border border-app-border text-sm focus:outline-none focus:ring-2 focus:ring-app-accent/30"
                  />
                  <div className="flex justify-end gap-2 pt-1">
                    <button onClick={() => setIsAddingLink(false)} className="px-3 py-1.5 text-xs text-app-text-muted hover:text-app-text font-medium">Anuluj</button>
                    <button onClick={handleAddSharedMap} disabled={!newLinkUrl || !newLinkLabel} className="px-3 py-1.5 bg-app-primary text-app-surface rounded-lg text-xs font-bold hover:bg-app-primary-dark disabled:opacity-50">Zapisz</button>
                  </div>
                </div>
              )}
              {sharedMaps.map(link => (
                <div key={link.id} className="bg-app-surface p-4 rounded-xl shadow-[0_2px_8px_-4px_rgba(0,0,0,0.1)] border border-app-border flex items-center justify-between">
                  <a href={link.url} target="_blank" rel="noreferrer" className="flex-1 hover:text-app-accent transition-colors">
                    <h3 className="font-bold text-app-text flex items-center gap-2">
                       <MapPin className="w-4 h-4 text-app-accent" /> {link.label}
                    </h3>
                    <div className="text-[10px] text-app-text-muted uppercase tracking-widest mt-1">Zewnętrzny link</div>
                  </a>
                  <button 
                    onClick={() => {
                        if (window.confirm('Czy na pewno chcesz usunąć ten link?')) {
                            deleteSourceLink(link.id);
                        }
                    }}
                    className="p-2 ml-2 bg-rose-50 text-rose-500 rounded-lg hover:bg-rose-100 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </div>
              ))}
              {sharedMaps.length === 0 && !isAddingLink && (
                <div className="text-center py-4 px-6 text-app-text-muted bg-app-muted-bg rounded-xl border border-app-border text-sm flex flex-col items-center">
                  Tutaj możesz dodać linki do udostępnionych list z Google Maps (lub z innych aplikacji), aby cała grupa miała do nich łatwy dostęp.
                  <button onClick={() => setIsAddingLink(true)} className="block mt-3 text-xs bg-app-primary text-app-surface px-4 py-2 rounded-full font-bold">
                     Dodaj pierwszy link
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Recent Notes */}
          <div className="mt-8">
            <h2 className="text-sm uppercase tracking-widest font-semibold text-app-text-muted mb-4">Najnowsze notatki</h2>
            <div className="space-y-3">
              {[...notes].sort((a, b) => b.createdAt - a.createdAt).slice(0, 3).map(note => {
                const place = places.find(p => p.id === note.placeId);
                return (
                  <Link key={note.id} to={`/places/${note.placeId}`} className="block bg-app-surface p-4 rounded-xl shadow-sm border border-app-border hover:bg-app-muted-bg transition-colors">
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-xs font-semibold text-app-accent flex items-center gap-1">
                        <MessageSquare className="w-3 h-3" />
                        {place?.name || 'Usunięte miejsce'}
                      </span>
                      <span className="text-[10px] text-app-text-muted whitespace-nowrap ml-2">
                        {new Date(note.createdAt).toLocaleString('pl-PL', { day: '2-digit', month: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-sm text-app-text font-medium leading-tight mb-2 line-clamp-2">"{note.text}"</p>
                    <span className="text-xs text-app-text-muted">&mdash; {note.authorName}</span>
                  </Link>
                );
              })}
              {notes.length === 0 && (
                <div className="text-center p-6 text-app-text-muted bg-app-muted-bg/50 rounded-xl border border-dashed border-app-border text-sm">
                  Przejdź do <Link to="/notes" className="text-app-accent hover:underline">Notesu</Link> lub wejdź w dowolne miejsce, by dodać notatkę.
                </div>
              )}
            </div>
          </div>

          {/* Quick Route Card */}
          <div className="mt-8">
            <h2 className="text-sm uppercase tracking-widest font-semibold text-app-text-muted mb-4">Wyróżniona Trasa</h2>
            <div className="bg-app-surface p-4 rounded-xl shadow-sm border border-app-border">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-semibold text-app-accent uppercase tracking-wider">Samochodem (Google Maps)</span>
              </div>
              <h3 className="font-medium text-app-text mb-1">Warszawa (ul. Łukasiewicza 18) <br/>&rarr; Lido di Jesolo</h3>
              <p className="text-xs text-app-text-muted mb-3">Otwórz gotową trasę w aplikacji nawigacji Google Maps na swoim telefonie.</p>
              
              <a 
                href="https://www.google.com/maps/dir/?api=1&origin=Warszawa,+ul.+Łukasiewicza+18&destination=Lido+di+Jesolo,+Włochy&travelmode=driving"
                target="_blank" 
                rel="noreferrer"
                className="w-full bg-app-primary text-app-surface py-2 rounded-lg font-bold shadow-sm flex items-center justify-center gap-2 mb-4 hover:bg-app-primary-dark transition-colors"
              >
                <MapPin className="w-4 h-4" /> Pokaż Trasę
              </a>

              <div className="pt-4 border-t border-app-border border-dashed">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">⭐</span>
                  <p className="text-sm font-semibold text-app-text">Dodaj Ciekawe Miejsca na Trasie</p>
                </div>
                <p className="text-xs text-app-text-muted mb-3 leading-relaxed">
                  Jednym kliknięciem dodaj 11 polecanych przystanków i atrakcji w Wenecji Euganejskiej do swojej wirtualnej mapy!
                </p>
                <button
                  onClick={async () => {
                    const { addPlace, addTrip, trips, places, activeCollectionId, userName } = useStore.getState();
                    const { routeRecommendations, localRecommendations } = await import('../data/recommendations');
                    
                    const collectionId = activeCollectionId || 'seed-collection';
                    // 1. Add places if they don't exist
                    const currentPlaces = useStore.getState().places.filter(p => p.collectionId === collectionId);
                    const existingNames = currentPlaces.map(p => p.name);
                    
                    let addedCount = 0;
                    for (const rec of [...routeRecommendations, ...localRecommendations]) {
                      if (!existingNames.includes(rec.name!)) {
                        await addPlace({
                          id: crypto.randomUUID(),
                          name: rec.name || '',
                          description: rec.description || '',
                          category: (rec.category as import('../types').Category) || 'Atrakcja',
                          status: 'W planie',
                          imageUrl: '',
                          latitude: rec.latitude,
                          longitude: rec.longitude,
                          googleMapsUrl: rec.googleMapsUrl || '',
                          createdBy: userName || 'AtlasFlow AI',
                          collectionId,
                          createdAt: Date.now(),
                          updatedAt: Date.now(),
                        });
                        addedCount++;
                      }
                    }

                    // 2. Fetch updated places to get their IDs
                    const updatedPlaces = useStore.getState().places.filter(p => p.collectionId === collectionId);
                    const routePlaceIds = updatedPlaces.filter(p => routeRecommendations.some(r => r.name === p.name)).map(p => p.id);
                    const localPlaceIds = updatedPlaces.filter(p => localRecommendations.some(r => r.name === p.name)).map(p => p.id);

                    // 3. Create trips if they don't exist
                    const currentTrips = useStore.getState().trips || [];
                    const collectionTrips = currentTrips.filter(t => t.collectionId === collectionId);
                    let tripsAdded = 0;

                    if (!collectionTrips.some(t => t.name === 'W drodze do Włoch')) {
                      await addTrip({
                        id: crypto.randomUUID(),
                        collectionId,
                        name: 'W drodze do Włoch',
                        placeIds: routePlaceIds,
                        createdAt: Date.now(),
                        updatedAt: Date.now()
                      });
                      tripsAdded++;
                    }

                    if (!collectionTrips.some(t => t.name === 'Okolice Lido di Jesolo')) {
                      await addTrip({
                        id: crypto.randomUUID(),
                        collectionId,
                        name: 'Okolice Lido di Jesolo',
                        placeIds: localPlaceIds,
                        createdAt: Date.now(),
                        updatedAt: Date.now()
                      });
                      tripsAdded++;
                    }

                    if (addedCount > 0 || tripsAdded > 0) {
                      useStore.getState().setToast({ message: `Dodano ${addedCount} miejsc i ${tripsAdded} tras. Sprawdź zakładkę Plan!`, type: 'success' });
                    } else {
                      useStore.getState().setToast({ message: 'Te miejsca i trasy już istnieją - sprawdź zakładkę Plan (Trasy).', type: 'info' });
                    }
                  }}
                  className="w-full bg-app-muted-bg text-app-text py-2 rounded-lg font-semibold shadow-sm flex items-center justify-center gap-2 border border-app-border hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                >
                  <Map className="w-4 h-4" />
                  Zasil Mapę i Listę
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <h2 className="text-sm uppercase tracking-widest font-semibold text-app-text-muted mb-4">Aplikacja</h2>
            
            <div className="bg-app-surface p-4 rounded-xl border border-app-border space-y-4 shadow-sm">

              <div className="bg-app-muted-bg p-3 rounded-lg border border-app-border/50">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-lg">📢</span>
                  <p className="text-sm font-semibold text-app-text">Zaproś rodzinę</p>
                </div>
                <p className="text-xs text-app-text-muted leading-relaxed mb-3">
                  Udostępnij bezpiecznie link do aplikacji.
                </p>
                <button
                  onClick={async () => {
                    const appUrl = `${window.location.origin}?code=${accessCode || ''}`;
                    const shareData = {
                      title: 'AtlasFlow - Przestrzeń Wspólna',
                      text: `Dołącz do naszej przestrzeni w AtlasFlow! Otwórz ten link aby dołączyć:`,
                      url: appUrl
                    };
                    
                    if (navigator.share) {
                      try {
                        await navigator.share(shareData);
                      } catch (err: any) {
                        if (err.name !== 'AbortError') {
                          console.warn('Udostępnianie błąd:', err);
                        }
                      }
                    } else {
                      const copyText = `${shareData.text} ${shareData.url}\n(Twój kod logowania to: ${accessCode})`;
                      try {
                        if (navigator.clipboard) {
                           navigator.clipboard.writeText(copyText).catch(() => fallbackCopyTextToClipboard(copyText));
                        } else {
                           fallbackCopyTextToClipboard(copyText);
                        }
                        setCopied(true);
                        setTimeout(() => setCopied(false), 2000);
                      } catch (copyErr) {
                        console.error('Nie udało się skopiować:', copyErr);
                      }
                    }
                  }}
                  className="w-full bg-amber-500 hover:bg-amber-600 text-white py-3 rounded-xl font-bold shadow-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <Copy className="w-5 h-5" />
                  {copied ? 'Skopiowano Link!' : 'Wyślij zaproszenie'}
                </button>
              </div>

              <div className="bg-app-muted-bg p-3 rounded-lg border border-app-border/50">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-lg">📱</span>
                  <p className="text-sm font-semibold text-app-text">Zainstaluj Aplikację (PWA)</p>
                </div>
                {deferredPrompt ? (
                  <button
                    onClick={async () => {
                      deferredPrompt.prompt();
                      const { outcome } = await deferredPrompt.userChoice;
                      if (outcome === 'accepted') {
                        clearDeferredPrompt();
                      }
                    }}
                    className="mt-2 w-full bg-app-accent text-app-surface py-2 rounded-lg font-bold shadow-sm"
                  >
                    Kliknij by Zainstalować
                  </button>
                ) : (
                  <p className="text-xs text-app-text-muted leading-relaxed mt-2">
                    Jeśli nie widzisz przycisku instalacji: otwórz aplikację w Safari (iOS - "Udostępnij" i "Do ekranu początkowego") lub Chrome (Android - menu i "Zainstaluj aplikację").
                  </p>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
