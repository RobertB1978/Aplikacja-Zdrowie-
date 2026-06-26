import { useStore } from '../store';
import { MapContainer, TileLayer, Marker, Popup, ZoomControl, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Link } from 'react-router-dom';
import L from 'leaflet';
import React, { useState } from 'react';

// Fix leaflet default icon issue
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function LocationControl() {
  const map = useMap();
  const [locating, setLocating] = useState(false);

  const handleLocate = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (locating) return;
    
    setLocating(true);
    map.locate().on('locationfound', function (e) {
      setLocating(false);
      map.flyTo(e.latlng, 14);
      // Optional: Add a marker for user's location, but basic flyTo is enough
    }).on('locationerror', function (e) {
      setLocating(false);
      alert('Nie udało się pobrać lokalizacji: ' + e.message);
    });
  };

  return (
    <div className="absolute top-24 right-4 z-[400] md:bottom-10 md:top-auto md:left-6 md:right-auto">
      <button 
        onClick={handleLocate}
        className="bg-app-surface w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl shadow-lg border border-app-border flex items-center justify-center text-app-text hover:bg-black/5 dark:hover:bg-white/5 transition-colors active:scale-95"
        title="Moja pozycja"
      >
        <span className={`text-xl md:text-2xl ${locating ? 'animate-pulse' : ''}`}>
           {locating ? '⌛' : '📍'}
        </span>
      </button>
    </div>
  );
}

export function MapScreen() {
  const { collections, activeCollectionId, places } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  
  const activeCollection = collections.find(c => c.id === activeCollectionId) || collections[0];
  
  let collectionPlaces = activeCollection ? places.filter(p => p.collectionId === activeCollection.id || (!p.collectionId && activeCollection.id === 'seed-collection')) : [];
  
  if (searchQuery.trim()) {
    const query = searchQuery.toLowerCase();
    collectionPlaces = collectionPlaces.filter(p => 
      p.name.toLowerCase().includes(query) || 
      p.category.toLowerCase().includes(query) ||
      (p.tags && p.tags.some(tag => tag.toLowerCase().includes(query)))
    );
  }

  const placesWithCoords = collectionPlaces.filter(p => p.latitude && p.longitude);

  const fallbackLat = 52.0;
  const fallbackLng = 19.0;
  const centerLat = placesWithCoords.length > 0 ? placesWithCoords[0].latitude! : fallbackLat;
  const centerLng = placesWithCoords.length > 0 ? placesWithCoords[0].longitude! : fallbackLng;
  const initialZoom = placesWithCoords.length > 0 ? 10 : 5;

  // Stats
  const categoriesStats = collectionPlaces.reduce((acc, place) => {
    acc[place.category] = (acc[place.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  const sortedCategories = Object.entries(categoriesStats).sort((a, b) => b[1] - a[1]);
  const visitedCount = collectionPlaces.filter(p => p.status === 'Odwiedzone').length;

  return (
    <div className="absolute inset-0 flex flex-col md:flex-row bg-app-bg pb-20 md:pb-0">
      
      {/* Map Area */}
      <div className="flex-1 w-full h-full relative z-0">
        <MapContainer 
          center={[centerLat, centerLng]} 
          zoom={initialZoom} 
          scrollWheelZoom={true} 
          className="w-full h-full z-0"
          zoomControl={false}
        >
          <ZoomControl position="bottomright" />
          <LocationControl />
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {placesWithCoords.map(place => (
            <Marker key={place.id} position={[place.latitude!, place.longitude!]}>
              <Popup className="rounded-xl overflow-hidden [&_.leaflet-popup-content-wrapper]:bg-app-surface [&_.leaflet-popup-content-wrapper]:text-app-text [&_.leaflet-popup-tip]:bg-app-surface border border-app-border shadow-md">
                <div className="p-1 min-w-[200px]">
                  <h3 className="font-semibold text-sm mb-1">{place.name}</h3>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] text-app-accent font-bold tracking-wider uppercase">{place.category}</span>
                    <span className="text-[10px] bg-app-muted-bg text-app-text-muted px-1.5 py-0.5 rounded-sm uppercase">{place.status}</span>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <Link to={`/places/${place.id}`} className="text-xs bg-app-primary text-app-surface px-3 py-2 rounded-lg text-center flex-1 font-medium hover:bg-app-primary-dark transition-colors">
                      Szczegóły
                    </Link>
                    {place.googleMapsUrl && (
                      <a href={place.googleMapsUrl} target="_blank" rel="noreferrer" className="text-xs bg-app-muted-bg border border-app-border text-app-text px-3 py-2 rounded-lg text-center font-medium hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                        Mapy
                      </a>
                     )}
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
        
        {/* Floating Header Overlay (Mobile only) */}
        <div className="md:hidden absolute top-0 z-10 w-full p-4 pointer-events-none">
          <div className="bg-app-surface/90 backdrop-blur-md px-4 py-3 rounded-2xl shadow-sm border border-app-border pointer-events-auto flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h1 className="font-semibold text-app-text">Mapa</h1>
              <span className="text-xs bg-app-muted-bg text-app-text-muted px-2 py-1 rounded-full font-medium">
                {collectionPlaces.length} miejsc
              </span>
            </div>
            
            <input 
              type="text"
              placeholder="Szukaj po nazwie lub tagach..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-sm bg-app-bg text-app-text border border-app-border rounded-xl px-3 py-2 outline-none focus:border-app-accent focus:ring-1 focus:ring-app-accent"
            />
            
            {collectionPlaces.length > 0 && (
              <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide -mx-2 px-2">
                <span className="text-[10px] whitespace-nowrap bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 px-2 py-1 rounded-full font-bold">
                  ✓ Odwiedzone: {visitedCount}
                </span>
                {sortedCategories.slice(0, 3).map(([cat, count]) => (
                  <span key={cat} className="text-[10px] whitespace-nowrap bg-app-muted-bg text-app-text-muted px-2 py-1 rounded-full">
                    {cat}: {count}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Side Panel (Desktop only) */}
      <div className="hidden md:flex w-80 lg:w-96 bg-app-surface border-l border-app-border flex-col shadow-[-4px_0_15px_-3px_rgba(0,0,0,0.1)] z-10 relative">
        <div className="p-6 border-b border-app-border bg-app-bg/50">
          <h1 className="text-2xl font-bold text-app-text mb-4">Miejsca na mapie</h1>
          
          <input 
            type="text"
            placeholder="Szukaj po nazwie lub tagach..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-sm bg-app-surface text-app-text border border-app-border rounded-xl px-4 py-3 outline-none focus:border-app-accent focus:ring-1 focus:ring-app-accent shadow-sm mb-4"
          />
          
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-app-surface border border-app-border p-3 rounded-xl">
              <p className="text-xs text-app-text-muted font-medium mb-1">Z pinami</p>
              <p className="text-xl font-bold text-app-text">{placesWithCoords.length}<span className="text-sm font-normal text-app-text-muted ml-1">/ {collectionPlaces.length}</span></p>
            </div>
            <div className="bg-app-surface border border-app-border p-3 rounded-xl">
              <p className="text-xs text-app-text-muted font-medium mb-1">Odwiedzone</p>
              <p className="text-xl font-bold text-green-600 dark:text-green-400">{visitedCount}<span className="text-sm font-normal text-app-text-muted ml-1">/ {collectionPlaces.length}</span></p>
            </div>
          </div>
          
          {sortedCategories.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-app-text-muted uppercase tracking-wider mb-2">Popularne Kategorie</p>
              <div className="flex flex-wrap gap-2">
                {sortedCategories.map(([cat, count]) => (
                   <span key={cat} className="text-xs bg-app-muted-bg border border-app-border text-app-text px-2 py-1 rounded-lg font-medium">
                     {cat} <span className="opacity-50 ml-1">{count}</span>
                   </span>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3 pb-24">
          {collectionPlaces.map(place => (
            <Link key={place.id} to={`/places/${place.id}`} className="block bg-app-bg border border-app-border rounded-xl p-3 hover:border-app-accent hover:shadow-sm transition-all group">
              <h3 className="font-medium text-app-text group-hover:text-app-accent transition-colors">{place.name}</h3>
              <div className="flex justify-between items-center mt-1">
                 <span className="text-xs text-app-text-muted uppercase tracking-wider">{place.category}</span>
                 {place.latitude ? (
                    <span className="w-2 h-2 rounded-full bg-green-500" title="Posiada współrzędne"></span>
                 ) : (
                    <span className="w-2 h-2 rounded-full bg-app-border" title="Brak współrzędnych"></span>
                 )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
