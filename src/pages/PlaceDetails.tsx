import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import { ArrowLeft, MapPin, Clock, Camera, Coffee, CloudRain, Edit, ExternalLink, Trash2 } from 'lucide-react';
import { Status, VoteValue, Note } from '../types';
import { WeatherForecast } from '../components/WeatherForecast';

export function PlaceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { places, votes, notes, userName, addVote, updatePlace, addNote, deleteNote, deletePlace } = useStore();
  const [noteText, setNoteText] = useState('');
  const [noteError, setNoteError] = useState('');

  const place = places.find(p => p.id === id);
  if (!place) return <div className="p-6">Nie znaleziono miejsca.</div>;

  const [isDeleting, setIsDeleting] = useState(false);
  const handleDeletePlace = async () => {
    if (window.confirm('Czy na pewno chcesz usunąć to miejsce? Usunięte zostaną również powiązane notatki i głosy.')) {
      setIsDeleting(true);
      try {
        await deletePlace(place.id);
        navigate('/dashboard');
      } catch {
        setIsDeleting(false);
      }
    }
  };

  const placeVotes = votes.filter(v => v.placeId === place.id);
  const myVote = placeVotes.find(v => v.voterName === userName)?.vote;
  
  const placeNotes = [...notes.filter(n => n.placeId === place.id)].sort((a, b) => b.createdAt - a.createdAt);

  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const handleStatusChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    setIsUpdatingStatus(true);
    try {
      await updatePlace(place.id, { status: e.target.value as Status });
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  const [isVoting, setIsVoting] = useState(false);
  const handleVote = async (value: VoteValue) => {
    if (userName) {
      setIsVoting(true);
      try {
        await addVote({
          id: Math.random().toString(36).substr(2, 9),
          placeId: place.id,
          voterName: userName,
          vote: value,
          createdAt: Date.now()
        });
      } finally {
        setIsVoting(false);
      }
    }
  };

  const [isSavingNote, setIsSavingNote] = useState(false);

  const handleAddNote = async () => {
    const trimmed = noteText.trim();
    if (!trimmed) {
      setNoteError('Wpisz treść notatki.');
      return;
    }
    setNoteError('');
    setIsSavingNote(true);
    try {
      await addNote({
        id: Math.random().toString(36).substr(2, 9),
        placeId: place.id,
        authorName: userName || 'Anonim',
        text: trimmed,
        createdAt: Date.now()
      });
      setNoteText('');
    } finally {
      setIsSavingNote(false);
    }
  };

  return (
    <div className="pb-24 bg-app-bg min-h-screen">
      {place.imageUrl ? (
        <div className="h-64 w-full relative">
          <img src={place.imageUrl} alt={place.name} className="w-full h-full object-cover" />
          <button onClick={() => navigate(-1)} className="absolute top-4 left-4 w-10 h-10 bg-white/50 backdrop-blur-md rounded-full flex items-center justify-center">
            <ArrowLeft className="text-gray-900 w-6 h-6" />
          </button>
        </div>
      ) : (
        <div className="pt-6 px-4">
           <button onClick={() => navigate(-1)} className="w-10 h-10 bg-app-surface shadow-sm border border-app-border rounded-full flex items-center justify-center mb-4 text-app-text">
            <ArrowLeft className="w-5 h-5" />
          </button>
        </div>
      )}

      <div className="px-6 mt-[-1rem] relative z-10 max-w-2xl mx-auto">
        <div className="bg-app-surface rounded-[2rem] shadow-sm border border-app-border p-6 -mt-6">
          <div className="flex justify-between items-start mb-2">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] text-app-accent font-bold tracking-widest uppercase">{place.category}</span>
                {place.tags && place.tags.map(tag => (
                  <span key={tag} className="text-[10px] bg-app-muted-bg text-app-text-muted px-2 py-0.5 rounded-full border border-app-border">
                    #{tag}
                  </span>
                ))}
              </div>
              {place.rating ? (
                <span className="text-xs font-bold text-amber-500 flex items-center gap-1">
                  ⭐ {place.rating.toFixed(1)} {place.userRatingsTotal ? `(${place.userRatingsTotal.toLocaleString()})` : ''}
                </span>
              ) : null}
            </div>
          </div>
          <h1 className="text-2xl font-bold text-app-text leading-tight mb-4">{place.name}</h1>
          <p className="text-app-text-muted text-sm mb-6 leading-relaxed bg-app-muted-bg p-4 rounded-xl border border-app-border">{place.description}</p>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="flex flex-col">
              <span className="text-xs text-app-text-muted mb-1 font-medium uppercase tracking-wider">
                Status miejsca {isUpdatingStatus && <span className="opacity-70 animate-pulse">(Zapisywanie...)</span>}
              </span>
              <select 
                value={place.status} 
                onChange={handleStatusChange}
                disabled={isUpdatingStatus}
                className="bg-app-muted-bg border border-app-border text-app-text text-sm rounded-xl px-2 py-2 focus:outline-none focus:ring-1 focus:ring-app-accent disabled:opacity-70"
              >
                <option value="Do sprawdzenia">Do sprawdzenia</option>
                <option value="Chcemy odwiedzić">Chcemy odwiedzić</option>
                <option value="Może">Może</option>
                <option value="W planie">W planie</option>
                <option value="Odwiedzone">Odwiedzone</option>
                <option value="Odpuścić">Odpuścić</option>
              </select>
            </div>
            {place.googleMapsUrl && (
              <div className="flex items-end">
                <a 
                  href={place.googleMapsUrl} 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-full bg-app-primary text-app-surface py-2 rounded-xl text-sm text-center font-medium flex items-center justify-center gap-2 hover:bg-app-primary-dark transition-colors"
                >
                  <MapPin className="w-4 h-4" /> Google Maps
                </a>
              </div>
            )}
          </div>

          {place.latitude && place.longitude && (
            <div className="mb-6">
              <WeatherForecast latitude={place.latitude} longitude={place.longitude} />
            </div>
          )}

          <div className="mb-6 space-y-2">
            <h3 className="text-xs uppercase tracking-widest font-semibold text-app-text-muted mb-3 border-b border-app-border pb-2">
              Głosowanie ekipy {isVoting && <span className="opacity-70 animate-pulse">(Zapisywanie...)</span>}
            </h3>
            <div className="flex gap-2">
              {(['Chcę', 'Może być', 'Odpuśćmy'] as VoteValue[]).map(val => (
                <button
                  key={val}
                  onClick={() => handleVote(val)}
                  disabled={isVoting}
                  className={`flex-1 py-2 rounded-xl text-[11px] sm:text-xs font-bold border transition-colors disabled:opacity-50
                    ${myVote === val 
                      ? 'bg-app-accent/10 border-app-accent text-app-accent' 
                      : 'bg-app-surface border-app-border text-app-text-muted hover:bg-app-muted-bg'}`}
                >
                  {val}
                </button>
              ))}
            </div>
            {placeVotes.length > 0 && (
              <div className="pt-3 text-xs text-app-text-muted bg-app-muted-bg/50 p-3 rounded-lg border border-app-border">
                <span className="font-semibold text-app-text">Głosy:</span> {placeVotes.map(v => `${v.voterName} (${v.vote})`).join(', ')}
              </div>
            )}
          </div>

          <div className="space-y-3 mb-8">
             <h3 className="text-xs uppercase tracking-widest font-semibold text-app-text-muted border-b border-app-border pb-2 mb-2">Szczegóły</h3>
             {place.suggestedDuration && (
               <div className="flex items-center gap-3 text-sm text-app-text-muted"><Clock className="w-4 h-4 text-app-text-muted opacity-50"/> Sugerowany czas: <span className="text-app-text font-medium">{place.suggestedDuration}</span></div>
             )}
             {place.goodForPhotos && (
               <div className="flex items-center gap-3 text-sm text-app-text-muted"><Camera className="w-4 h-4 text-app-text-muted opacity-50"/> Dobre na zdjęcia</div>
             )}
             {place.badWeatherOption && (
               <div className="flex items-center gap-3 text-sm text-app-text-muted"><CloudRain className="w-4 h-4 text-app-text-muted opacity-50"/> Opcja na złą pogodę</div>
             )}
             {(!place.suggestedDuration && !place.goodForPhotos && !place.badWeatherOption) && (
               <p className="text-xs text-app-text-muted">Brak dodatkowych informacji.</p>
             )}
          </div>

          <div className="space-y-4">
             <h3 className="text-xs uppercase tracking-widest font-semibold text-app-text-muted border-b border-app-border pb-2 mb-2">Notatki i komentarze</h3>
             
             {/* Note input */}
             <div className="flex flex-col gap-2">
               <textarea
                 value={noteText}
                 onChange={(e) => {
                   setNoteText(e.target.value);
                   if (noteError) setNoteError('');
                 }}
                 placeholder="Dodaj wskazówkę, opinię albo ważną informację…"
                 className="w-full bg-app-muted-bg border border-app-border text-app-text text-sm rounded-xl p-3 min-h-[80px] focus:outline-none focus:ring-1 focus:ring-app-accent resize-none"
               />
               {noteError && <p className="text-xs text-red-500 font-medium px-1">{noteError}</p>}
               <button
                 onClick={handleAddNote}
                 disabled={isSavingNote}
                 className="w-full bg-app-bg border border-app-border text-app-text text-sm font-medium py-3 rounded-xl hover:bg-app-muted-bg transition-colors h-12 flex items-center justify-center gap-2 disabled:opacity-70"
               >
                 {isSavingNote ? (
                   <>
                     <svg className="animate-spin h-4 w-4 text-app-text" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                       <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                       <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                     </svg>
                     Wysyłanie...
                   </>
                 ) : 'Dodaj notatkę'}
               </button>
             </div>

             {/* Notes list */}
             <div className="flex flex-col gap-3 mt-4">
               {placeNotes.length === 0 ? (
                 <div className="text-center py-6 bg-app-muted-bg/30 rounded-xl border border-dashed border-app-border">
                   <p className="text-sm text-app-text-muted mb-1">Brak notatek dla tego miejsca.</p>
                   <p className="text-xs text-app-text-muted/70">Dodaj pierwszą wskazówkę dla grupy.</p>
                 </div>
               ) : (
                 placeNotes.map(note => (
                   <div key={note.id} className="bg-app-bg border border-app-border rounded-xl p-3 relative group">
                     <div className="flex justify-between items-start mb-1">
                       <span className="font-semibold text-sm text-app-text">{note.authorName}</span>
                       <span className="text-[10px] text-app-text-muted">
                         {new Date(note.createdAt).toLocaleString('pl-PL', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}
                       </span>
                     </div>
                     <p className="text-sm text-app-text-muted whitespace-pre-wrap break-words">{note.text}</p>
                     
                     <button
                       onClick={async () => {
                         const btn = document.getElementById(`del-btn-${note.id}`);
                         if (btn) btn.innerHTML = '...';
                         await deleteNote(note.id);
                       }}
                       id={`del-btn-${note.id}`}
                       className="absolute top-2 right-2 p-1.5 bg-app-surface text-app-text-muted hover:text-red-500 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity border border-app-border shadow-sm hidden md:flex"
                       title="Usuń notatkę"
                     >
                       <Trash2 className="w-3.5 h-3.5" />
                     </button>
                     {/* Always show delete on mobile using hover fallback or focus within */}
                     <button 
                        onClick={async () => {
                          const btn = document.getElementById(`del-btn-mob-${note.id}`);
                          if (btn) btn.innerHTML = 'Usuwanie...';
                          await deleteNote(note.id);
                        }}
                        id={`del-btn-mob-${note.id}`}
                        className="mt-2 text-[10px] text-red-500 font-medium md:hidden"
                     >
                       Usuń
                     </button>
                   </div>
                 ))
               )}
             </div>
          </div>

          <div className="pt-6 mt-8 border-t border-app-border flex justify-center">
            <button 
              onClick={handleDeletePlace}
              disabled={isDeleting}
              className="flex items-center gap-2 text-red-500 font-medium text-sm py-2 px-4 rounded-xl hover:bg-red-500/10 transition-colors disabled:opacity-50"
            >
              {isDeleting ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-red-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Usuwanie...
                </>
              ) : (
                <>
                  <Trash2 className="w-4 h-4" /> Usuń to miejsce
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
