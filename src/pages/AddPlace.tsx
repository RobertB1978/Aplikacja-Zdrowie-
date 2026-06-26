import React, { useState, useEffect } from 'react';
import { useStore } from '../store';
import { useNavigate, Link } from 'react-router-dom';
import { Category, Place, Status } from '../types';
import { Map, MapPin, Search } from 'lucide-react';

export function AddPlace() {
  const { activeCollectionId, addPlace, userName } = useStore();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [category, setCategory] = useState<Category>('Miasteczko');
  const [description, setDescription] = useState('');
  const [googleMapsUrl, setGoogleMapsUrl] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [rating, setRating] = useState('');
  const [userRatingsTotal, setUserRatingsTotal] = useState('');
  const [tags, setTags] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const [showAdvanced, setShowAdvanced] = useState(false);

  const [submitted, setSubmitted] = useState(false);
  const [lastAddedId, setLastAddedId] = useState<string | null>(null);

  useEffect(() => {
    if (googleMapsUrl && googleMapsUrl.includes('@')) {
      const match = googleMapsUrl.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
      if (match) {
        if (!latitude) setLatitude(match[1]);
        if (!longitude) setLongitude(match[2]);
      }
    }
  }, [googleMapsUrl, latitude, longitude]);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}&limit=5`);
      const data = await res.json();
      setSearchResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSearching(false);
    }
  };

  const selectResult = (item: any) => {
    if (!name) setName(item.name || item.display_name.split(',')[0]);
    if (!description && item.display_name) setDescription(item.display_name);
    setLatitude(item.lat);
    setLongitude(item.lon);
    setSearchResults([]);
    setSearchQuery('');
  };

  const [isSaving, setIsSaving] = useState(false);

  // ... rest of the code

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !category || !description) return;

    setIsSaving(true);
    let parsedLat: number | undefined;
    let parsedLng: number | undefined;

    if (latitude && longitude) {
      parsedLat = parseFloat(latitude);
      parsedLng = parseFloat(longitude);
    } else if (googleMapsUrl) {
      const match = googleMapsUrl.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
      if (match) {
        parsedLat = parseFloat(match[1]);
        parsedLng = parseFloat(match[2]);
      }
    }

    const newId = Math.random().toString(36).substr(2, 9);
    const newPlace: Place = {
      id: newId,
      collectionId: activeCollectionId || '',
      name,
      category,
      description,
      googleMapsUrl,
      imageUrl,
      latitude: parsedLat,
      longitude: parsedLng,
      rating: rating ? parseFloat(rating) : undefined,
      userRatingsTotal: userRatingsTotal ? parseInt(userRatingsTotal, 10) : undefined,
      tags: tags ? tags.split(',').map(t => t.trim()).filter(Boolean) : undefined,
      status: 'Do sprawdzenia' as Status,
      createdBy: userName || 'Nieznany',
      createdAt: Date.now(),
      updatedAt: Date.now()
    };

    try {
      await addPlace(newPlace);
      setLastAddedId(newId);
      setSubmitted(true);
    } finally {
      setIsSaving(false);
    }
  };

  const handleAddAnother = () => {
    setName('');
    setDescription('');
    setGoogleMapsUrl('');
    setImageUrl('');
    setLatitude('');
    setLongitude('');
    setRating('');
    setUserRatingsTotal('');
    setTags('');
    setSearchQuery('');
    setSubmitted(false);
    setLastAddedId(null);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-app-bg p-6">
        <div className="bg-app-surface p-8 mx-auto max-w-sm rounded-2xl shadow-sm border border-app-border text-center">
          <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl dark:bg-green-900/30 dark:text-green-400">✓</div>
          <h2 className="text-xl font-medium text-app-text mb-6">Miejsce zostało dodane!</h2>
          <div className="space-y-3">
             <Link to={`/places/${lastAddedId}`} className="block w-full py-3 bg-app-primary text-app-surface rounded-xl font-medium shadow-sm hover:bg-app-primary-dark transition-colors">
               Zobacz miejsce
             </Link>
             <button onClick={handleAddAnother} className="block w-full py-3 bg-app-muted-bg text-app-text rounded-xl font-medium shadow-sm hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
               Dodaj kolejne
             </button>
             <Link to="/map" className="block w-full py-3 text-app-accent font-medium hover:underline transition-colors">
               Przejdź do mapy
             </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-24 pt-6 px-4 md:px-6 bg-app-bg min-h-screen">
      <div className="max-w-xl mx-auto">
        <h1 className="text-2xl font-semibold text-app-text mb-6">Dodaj nowe miejsce</h1>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-app-surface p-6 rounded-2xl shadow-sm border border-app-border space-y-5">
            
            {/* SEARCH AREA */}
            <div className="bg-app-bg p-4 rounded-xl border border-app-border shadow-inner">
              <label className="block text-sm font-semibold text-app-text mb-2">Wyszukaj i wypełnij automatycznie</label>
              <div className="flex gap-2 mb-3">
                <input 
                  type="text" 
                  value={searchQuery} 
                  onChange={e => setSearchQuery(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), handleSearch())}
                  className="w-full px-4 py-2 bg-app-surface text-app-text border border-app-border rounded-xl focus:outline-none focus:ring-2 focus:ring-app-accent/30 focus:border-app-accent"
                  placeholder="np. Koloseum Rzym"
                />
                <button type="button" onClick={handleSearch} disabled={isSearching} className="px-4 py-2 bg-app-accent text-white border border-app-border rounded-xl flex items-center justify-center font-bold shadow-sm hover:brightness-110 transition-colors">
                  Szukaj
                </button>
              </div>
              <div className="text-xs text-app-text-muted flex items-center gap-2 mb-2">
                <span>Nie znajdujesz?</span>
                <a href={`https://www.google.com/maps/search/${encodeURIComponent(searchQuery || 'ciekawe miejsca')}`} target="_blank" rel="noreferrer" className="text-app-accent hover:underline font-semibold">
                  Znajdź w Google Maps
                </a>
                <span>i wklej link poniżej!</span>
              </div>
              
              {searchResults.length > 0 && (
                <div className="mt-3 border border-app-border rounded-xl overflow-hidden divide-y divide-gray-100 dark:divide-gray-800 shadow-sm border-b">
                  {searchResults.map((item, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => selectResult(item)}
                      className="w-full text-left px-4 py-3 bg-app-surface hover:bg-app-muted-bg text-sm transition-colors flex items-start gap-3"
                    >
                      <MapPin className="w-4 h-4 text-app-accent mt-0.5 shrink-0" />
                      <span className="text-app-text">{item.display_name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-app-text mb-1">Nazwa miejsca *</label>
              <input 
                type="text" 
                value={name} 
                onChange={e => setName(e.target.value)} 
                className="w-full px-4 py-3 bg-app-muted-bg text-app-text border border-app-border rounded-xl focus:outline-none focus:ring-2 focus:ring-app-accent/30 focus:border-app-accent transition-all"
                placeholder="np. Koloseum"
                required 
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-app-text mb-1">Kategoria *</label>
              <select 
                value={category} 
                onChange={e => setCategory(e.target.value as Category)}
                className="w-full px-4 py-3 bg-app-muted-bg text-app-text border border-app-border rounded-xl focus:outline-none focus:ring-2 focus:ring-app-accent/30 focus:border-app-accent transition-all"
              >
                <option value="Miasteczko">Miasto / Miasteczko</option>
                <option value="Plaża">Plaża</option>
                <option value="Natura">Natura</option>
                <option value="Punkt widokowy">Punkt widokowy</option>
                <option value="Restauracja">Restauracja</option>
                <option value="Kemping / Nocleg">Kemping / Nocleg</option>
                <option value="Atrakcja">Atrakcja</option>
                <option value="Muzeum">Muzeum</option>
                <option value="Spacer">Spacer</option>
                <option value="Zakupy">Zakupy</option>
                <option value="Dla dzieci">Dla dzieci</option>
                <option value="Plan B">Plan B</option>
                <option value="Inne">Inne</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-app-text mb-1">Krótki opis lub notatka *</label>
              <textarea 
                value={description} 
                onChange={e => setDescription(e.target.value)} 
                className="w-full px-4 py-3 bg-app-muted-bg text-app-text border border-app-border rounded-xl focus:outline-none focus:ring-2 focus:ring-app-accent/30 focus:border-app-accent transition-all min-h-[100px]"
                placeholder="Dlaczego warto tu przyjechać? (Zostanie uzupełnione automatycznie z wyszukiwania)"
                required 
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-app-text mb-1">Tagi</label>
              <input 
                type="text" 
                value={tags} 
                onChange={e => setTags(e.target.value)} 
                className="w-full px-4 py-3 bg-app-muted-bg text-app-text border border-app-border rounded-xl focus:outline-none focus:ring-2 focus:ring-app-accent/30 focus:border-app-accent transition-all"
                placeholder="np. pizza, widoki, darmowe (po przecinku)"
              />
            </div>
            
            {(!latitude || !longitude) && (
              <div className="p-4 bg-[var(--app-muted-bg)] rounded-xl border border-[var(--app-border)]">
                <p className="text-xs text-[var(--app-text-muted)]">Brak współrzędnych. Miejsce nie pokaże się precyzyjnie na mapie.</p>
              </div>
            )}
            
            <div>
               <button type="button" onClick={() => setShowAdvanced(!showAdvanced)} className="text-sm text-app-accent font-medium hover:underline">
                 {showAdvanced ? 'Ukryj dodatkowe opcje' : 'Więcej szczegółów (opcjonalne)'}
               </button>
            </div>
            
            {showAdvanced && (
              <div className="pt-4 border-t border-app-border space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-app-text mb-1">Link do Google Maps</label>
                  <input 
                    type="url" 
                    value={googleMapsUrl} 
                    onChange={e => setGoogleMapsUrl(e.target.value)} 
                    className="w-full px-4 py-3 bg-app-muted-bg text-app-text border border-app-border rounded-xl focus:outline-none focus:ring-2 focus:ring-app-accent/30 focus:border-app-accent transition-all"
                    placeholder="https://maps.app.goo.gl/..."
                  />
                  <p className="text-xs text-app-text-muted mt-2">Wklej link, aby ułatwić nawigację w trakcie wyjazdu. Jeśli zawiera koordynaty (@lat,lng), skrypt spróbuje je odczytać.</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-app-text mb-1">URL zdjęcia</label>
                  <input 
                    type="url" 
                    value={imageUrl} 
                    onChange={e => setImageUrl(e.target.value)} 
                    className="w-full px-4 py-3 bg-app-muted-bg text-app-text border border-app-border rounded-xl focus:outline-none focus:ring-2 focus:ring-app-accent/30 focus:border-app-accent transition-all"
                    placeholder="https://..."
                  />
                  <p className="text-xs text-app-text-muted mt-2">Link do zewnętrznego obrazka. Wersja MVP nie obsługuje jeszcze uploadu zdjęć.</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-app-text mb-1">Ocena (gwiazdki)</label>
                    <input 
                      type="number" 
                      step="0.1"
                      min="1"
                      max="5"
                      value={rating} 
                      onChange={e => setRating(e.target.value)} 
                      className="w-full px-4 py-3 bg-app-muted-bg text-app-text border border-app-border rounded-xl focus:outline-none focus:ring-2 focus:ring-app-accent/30 focus:border-app-accent transition-all font-mono"
                      placeholder="np. 4.8"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-app-text mb-1">Liczba opinii</label>
                    <input 
                      type="number" 
                      step="1"
                      min="0"
                      value={userRatingsTotal} 
                      onChange={e => setUserRatingsTotal(e.target.value)} 
                      className="w-full px-4 py-3 bg-app-muted-bg text-app-text border border-app-border rounded-xl focus:outline-none focus:ring-2 focus:ring-app-accent/30 focus:border-app-accent transition-all font-mono"
                      placeholder="np. 1436"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-app-text mb-1">Szerokość geogr. (Lat)</label>
                    <input 
                      type="number" 
                      step="any"
                      value={latitude} 
                      onChange={e => setLatitude(e.target.value)} 
                      className="w-full px-4 py-3 bg-app-muted-bg text-app-text border border-app-border rounded-xl focus:outline-none focus:ring-2 focus:ring-app-accent/30 focus:border-app-accent transition-all font-mono"
                      placeholder="np. 45.4408"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-app-text mb-1">Długość geogr. (Lng)</label>
                    <input 
                      type="number" 
                      step="any"
                      value={longitude} 
                      onChange={e => setLongitude(e.target.value)} 
                      className="w-full px-4 py-3 bg-app-muted-bg text-app-text border border-app-border rounded-xl focus:outline-none focus:ring-2 focus:ring-app-accent/30 focus:border-app-accent transition-all font-mono"
                      placeholder="np. 12.3155"
                    />
                  </div>
                </div>
                <p className="text-xs text-app-text-muted mt-1">
                  Jeżeli nie masz współrzędnych ani udanego wyszukiwania - miejsce nie pojawi się dokładnie na mapie.
                </p>
              </div>
            )}
            
          </div>

          <button 
            type="submit" 
            disabled={isSaving}
            className="w-full py-4 bg-app-primary text-app-surface rounded-xl font-semibold shadow-sm hover:bg-app-primary-dark transition-colors active:scale-[0.98] disabled:opacity-70 flex justify-center items-center gap-2"
          >
            {isSaving ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Zapisywanie...
              </>
            ) : 'Zapisz miejsce'}
          </button>
        </form>
      </div>
    </div>
  );
}
