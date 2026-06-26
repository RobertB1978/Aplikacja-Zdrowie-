import { useState } from 'react';
import { useStore } from '../store';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Search, X, MessageSquare, Plus, Check } from 'lucide-react';
import { Category, Place } from '../types';
import { routeRecommendations, localRecommendations } from '../data/recommendations';

export function PlacesList() {
  const { collections, activeCollectionId, places, notes, addPlace } = useStore();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<Category | 'Wszystkie'>('Wszystkie');
  const [activeTab, setActiveTab] = useState<'moje' | 'polecane'>('moje');
  const [addingIds, setAddingIds] = useState<string[]>([]);
  
  const activeCollection = collections.find(c => c.id === activeCollectionId) || collections[0];
  let filteredPlaces = activeCollection ? places.filter(p => p.collectionId === activeCollection.id || (!p.collectionId && activeCollection.id === 'seed-collection')) : [];

  if (search.trim()) {
    const s = search.toLowerCase();
    filteredPlaces = filteredPlaces.filter(p => {
      const nameMatch = p.name.toLowerCase().includes(s);
      const descMatch = p.description.toLowerCase().includes(s);
      const catMatch = p.category.toLowerCase().includes(s);
      const tagsMatch = p.tags ? p.tags.some(tag => tag.toLowerCase().includes(s)) : false;
      return nameMatch || descMatch || catMatch || tagsMatch;
    });
  }
  
  if (categoryFilter !== 'Wszystkie') {
    filteredPlaces = filteredPlaces.filter(p => p.category === categoryFilter);
  }

  const categories: (Category | 'Wszystkie')[] = ['Wszystkie', 'Miasteczko', 'Plaża', 'Natura', 'Restauracja', 'Atrakcja', 'Dla dzieci'];

  const clearFilters = () => {
    setSearch('');
    setCategoryFilter('Wszystkie');
  };

  const handleAddRecommendation = async (rec: Partial<Place>, index: string) => {
    setAddingIds(prev => [...prev, index]);
    
    const newPlace: Place = {
      id: crypto.randomUUID(),
      name: rec.name || '',
      description: rec.description || '',
      category: (rec.category as Category) || 'Atrakcja',
      status: 'W planie',
      imageUrl: '',
      latitude: undefined,
      longitude: undefined,
      googleMapsUrl: rec.googleMapsUrl || '',
      createdBy: useStore.getState().userName || 'Anonim',
      collectionId: activeCollectionId || 'seed-collection',
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    
    await addPlace(newPlace);
    
    setTimeout(() => {
      setAddingIds(prev => prev.filter(i => i !== index));
    }, 1500);
  };

  const renderRecommendationCard = (rec: Partial<Place>, index: string) => {
    // Check if a place with a similar name already exists
    const isAdded = places.some(p => p.name === rec.name && (p.collectionId === activeCollection.id || (!p.collectionId && activeCollection.id === 'seed-collection')));
    const isAdding = addingIds.includes(index);

    return (
      <div key={index} className="bg-app-surface rounded-2xl shadow-sm border border-app-border overflow-hidden flex flex-col hover:shadow-md transition-shadow">
        <div className="p-4 flex-1 flex flex-col">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="font-semibold text-app-text text-lg leading-tight">{rec.name}</h3>
              <span className="text-xs text-app-accent font-semibold tracking-wider uppercase">{rec.category}</span>
            </div>
          </div>
          <p className="text-sm text-app-text-muted line-clamp-3 mb-4 flex-1">{rec.description}</p>
          <div className="flex gap-2 mt-auto pt-2">
            <button 
              onClick={() => !isAdded && !isAdding && handleAddRecommendation(rec, index)}
              disabled={isAdded || isAdding}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-sm font-bold transition-colors ${
                isAdded ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400' 
                : isAdding ? 'bg-app-primary-dark text-app-surface'
                : 'bg-app-primary text-app-surface hover:bg-app-primary-dark'
              }`}
            >
              {isAdded ? (
                <><Check className="w-4 h-4" /> Dodane</>
              ) : isAdding ? (
                'Dodawanie...'
              ) : (
                <><Plus className="w-4 h-4" /> Dodaj do moich</>
              )}
            </button>
            {rec.googleMapsUrl && (
              <a href={rec.googleMapsUrl} target="_blank" rel="noreferrer" className="w-12 flex items-center justify-center bg-app-muted-bg rounded-xl text-app-text-muted hover:text-app-accent transition-colors">
                <MapPin className="w-5 h-5" />
              </a>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="pb-24 pt-6 px-4 sm:px-6 bg-app-bg min-h-screen">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold text-app-text">Miejsca</h1>
        </div>
        
        {/* Tabs */}
        <div className="flex bg-app-muted-bg p-1 rounded-xl mb-6">
          <button 
            onClick={() => setActiveTab('moje')}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${activeTab === 'moje' ? 'bg-app-surface text-app-text shadow-sm' : 'text-app-text-muted hover:text-app-text'}`}
          >
            Moje Miejsca ({filteredPlaces.length})
          </button>
          <button 
            onClick={() => setActiveTab('polecane')}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${activeTab === 'polecane' ? 'bg-app-surface text-app-text shadow-sm' : 'text-app-text-muted hover:text-app-text'}`}
          >
            Polecane Atrakcje
          </button>
        </div>

        {activeTab === 'moje' ? (
          <>
            <div className="relative mb-4">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Szukaj po nazwie, kategorii lub tagach..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 w-full px-4 py-3 rounded-xl border border-app-border focus:border-app-accent focus:ring-2 focus:ring-app-accent/20 outline-none bg-app-surface text-app-text transition-all shadow-sm"
              />
            </div>

            <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide mb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-colors border ${categoryFilter === cat ? 'bg-app-primary text-app-surface border-app-primary' : 'bg-app-surface text-app-text-muted border-app-border hover:bg-app-muted-bg'}`}
                >
                  {cat}
                </button>
              ))}
              {(search.trim() || categoryFilter !== 'Wszystkie') && (
                <button onClick={clearFilters} className="whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 flex items-center gap-1 dark:bg-red-900/30 dark:border-red-800 dark:text-red-400">
                  <X className="w-4 h-4" /> Wyczyść filtry
                </button>
              )}
            </div>

            {filteredPlaces.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredPlaces.map(place => (
                  <div key={place.id} className="bg-app-surface rounded-2xl shadow-sm border border-app-border overflow-hidden flex flex-col hover:shadow-md transition-shadow">
                    {place.imageUrl ? (
                      <div className="h-40 w-full overflow-hidden bg-app-muted-bg">
                        <img src={place.imageUrl} alt={place.name} className="w-full h-full object-cover" />
                      </div>
                    ) : (
                      <div className="h-16 w-full bg-gradient-to-r from-app-muted-bg to-transparent"></div>
                    )}
                    <div className="p-4 flex-1 flex flex-col">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-semibold text-app-text text-lg leading-tight flex items-center gap-2">
                            {place.name}
                          </h3>
                          <div className="flex flex-wrap items-center gap-2 mt-1">
                            <span className="text-xs text-app-accent font-semibold tracking-wider uppercase">{place.category}</span>
                            {place.rating && (
                              <span className="flex items-center gap-1 text-xs font-bold text-amber-500">
                                ⭐ {place.rating.toFixed(1)} {place.userRatingsTotal ? `(${place.userRatingsTotal.toLocaleString()})` : ''}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded-full ${place.status === 'W planie' ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400' : 'bg-app-muted-bg text-app-text-muted'}`}>
                            {place.status === 'Do sprawdzenia' ? 'Do sprawdz.' : place.status}
                          </span>
                          {notes.filter(n => n.placeId === place.id).length > 0 && (
                            <span className="text-[10px] flex items-center gap-1 font-semibold text-app-text-muted px-2 py-0.5 rounded-full bg-app-muted-bg">
                              <MessageSquare className="w-3 h-3" />
                              {notes.filter(n => n.placeId === place.id).length}
                            </span>
                          )}
                        </div>
                      </div>
                      <p className="text-sm text-app-text-muted line-clamp-2 mb-2 flex-1">{place.description}</p>
                      {place.tags && place.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-4">
                          {place.tags.map(tag => (
                            <span key={tag} className="text-[10px] bg-app-muted-bg text-app-text-muted px-2 py-0.5 rounded-full border border-app-border">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}
                      <div className="flex gap-2 mt-auto pt-2 border-t border-app-border/50">
                        <Link to={`/places/${place.id}`} className="flex-1 bg-app-muted-bg text-center py-2 rounded-xl text-sm font-bold text-app-text hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                          Szczegóły
                        </Link>
                        {place.googleMapsUrl && (
                          <a href={place.googleMapsUrl} target="_blank" rel="noreferrer" className="w-12 flex items-center justify-center bg-app-muted-bg rounded-xl text-app-text-muted hover:text-app-accent transition-colors">
                            <MapPin className="w-5 h-5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center p-8 bg-app-surface rounded-2xl border border-app-border mt-4 shadow-sm">
                <p className="text-app-text font-medium mb-2">Nie znaleziono miejsc.</p>
                <p className="text-app-text-muted text-sm mb-6">Przełącz na "Polecane Atrakcje" aby łatwo dodać coś ciekawego!</p>
                <div className="flex justify-center gap-3">
                  <button onClick={() => setActiveTab('polecane')} className="px-4 py-2 bg-app-primary text-app-surface rounded-xl font-medium text-sm hover:bg-app-primary-dark transition-colors">
                    Przeglądaj Polecane
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div>
              <h2 className="text-lg font-bold text-app-text mb-2">Na trasie do Włoch (z Warszawy)</h2>
              <p className="text-sm text-app-text-muted mb-4">Miejsca idealne na krótki przystanek i rozprostowanie nóg, blisko wjazdu i zjazdu z autostrady.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {routeRecommendations.map((rec, i) => renderRecommendationCard(rec, `route-${i}`))}
              </div>
            </div>

            <div className="pt-2 border-t border-app-border">
              <h2 className="text-lg font-bold text-app-text mb-2">Okolice Lido di Jesolo (max ~200 km)</h2>
              <p className="text-sm text-app-text-muted mb-4">Największe atrakcje Północnych Włoch, idealne na szybką wycieczkę w wolny dzień z Waszego kurortu.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {localRecommendations.map((rec, i) => renderRecommendationCard(rec, `local-${i}`))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
