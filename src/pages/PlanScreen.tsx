import React, { useState } from 'react';
import { useStore } from '../store';
import { PlusCircle, Save, Trash2, Calendar, Map } from 'lucide-react';
import { DayPlan, Trip } from '../types';

export function PlanScreen() {
  const { dayPlans, trips, activeCollectionId, places, addDayPlan, updateDayPlan, deleteDayPlan, addTrip, updateTrip, deleteTrip } = useStore();
  const activeCollectionPlaces = places.filter(p => p.collectionId === activeCollectionId || (!p.collectionId && activeCollectionId === 'seed-collection'));
  const plannedPlaces = activeCollectionPlaces.filter(p => p.status === 'W planie');
  
  const collectionPlans = dayPlans.filter(p => p.collectionId === activeCollectionId || (!p.collectionId && activeCollectionId === 'seed-collection')).sort((a,b) => a.dayNumber - b.dayNumber);
  const collectionTrips = trips ? trips.filter(p => p.collectionId === activeCollectionId || (!p.collectionId && activeCollectionId === 'seed-collection')).sort((a,b) => a.createdAt - b.createdAt) : [];

  const [activeTab, setActiveTab] = useState<'days' | 'trips'>('days');

  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [form, setForm] = useState<Partial<DayPlan>>({});
  const [tripForm, setTripForm] = useState<Partial<Trip>>({ placeIds: [] });

  const handleCreateNew = () => {
    if (activeTab === 'days') {
      setForm({
        dayNumber: collectionPlans.length + 1,
        title: `Dzień ${collectionPlans.length + 1}`,
        notes: '',
        backupPlan: ''
      });
    } else {
      setTripForm({
        name: `Nowa trasa ${collectionTrips.length + 1}`,
        placeIds: []
      });
    }
    setIsAdding(true);
    setEditingId(null);
  };

  const handleEditDay = (plan: DayPlan) => {
    setForm(plan);
    setEditingId(plan.id);
    setIsAdding(false);
  };

  const handleEditTrip = (trip: Trip) => {
    setTripForm(trip);
    setEditingId(trip.id);
    setIsAdding(false);
  };

  const [isSaving, setIsSaving] = useState(false);

  const handleSaveDay = async () => {
    setIsSaving(true);
    try {
      if (editingId) {
        await updateDayPlan(editingId, form);
      } else {
        await addDayPlan({
          id: Math.random().toString(36).substring(2,9),
          collectionId: activeCollectionId!,
          dayNumber: form.dayNumber || 1,
          title: form.title || 'Nowy dzień',
          morningPlaceId: form.morningPlaceId,
          afternoonPlaceId: form.afternoonPlaceId,
          eveningPlaceId: form.eveningPlaceId,
          backupPlan: form.backupPlan,
          notes: form.notes,
          createdAt: Date.now(),
          updatedAt: Date.now()
        });
      }
      setIsAdding(false);
      setEditingId(null);
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveTrip = async () => {
    setIsSaving(true);
    try {
      if (editingId) {
        await updateTrip(editingId, tripForm);
      } else {
        await addTrip({
          id: Math.random().toString(36).substring(2,9),
          collectionId: activeCollectionId!,
          name: tripForm.name || 'Nowa trasa',
          placeIds: tripForm.placeIds || [],
          createdAt: Date.now(),
          updatedAt: Date.now()
        });
      }
      setIsAdding(false);
      setEditingId(null);
    } finally {
      setIsSaving(false);
    }
  };

  const [isDeleting, setIsDeleting] = useState<string | null>(null);

  const handleDeleteDayPlan = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if(window.confirm('Usunąć ten plan?')) {
      setIsDeleting(id);
      try { await deleteDayPlan(id); }
      finally { setIsDeleting(null); }
    }
  };

  const handleDeleteTrip = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if(window.confirm('Usunąć tę trasę?')) {
      setIsDeleting(id);
      try { await deleteTrip(id); }
      finally { setIsDeleting(null); }
    }
  };

  const PlaceSelect = ({ label, field, value }: { label: string, field: keyof DayPlan, value?: string }) => (
    <div className="mb-3">
      <label className="block text-xs font-medium text-app-text-muted mb-1 uppercase tracking-widest">{label}</label>
      <select 
        value={value || ''}
        onChange={(e) => setForm({...form, [field]: e.target.value})}
        className="w-full bg-app-muted-bg border border-app-border text-app-text rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-app-accent"
      >
        <option value="">-- Brak przypisanego miejsca --</option>
        {activeCollectionPlaces.map(p => (
          <option key={p.id} value={p.id}>{p.name} ({p.status === 'W planie' ? 'W planie' : 'inne'})</option>
        ))}
      </select>
    </div>
  );

  const togglePlaceInTrip = (placeId: string) => {
    const currentList = tripForm.placeIds || [];
    if (currentList.includes(placeId)) {
      setTripForm({ ...tripForm, placeIds: currentList.filter(id => id !== placeId) });
    } else {
      setTripForm({ ...tripForm, placeIds: [...currentList, placeId] });
    }
  };

  return (
    <div className="pb-24 pt-6 px-4 md:px-6 bg-app-bg min-h-screen">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold text-app-text">Planowanie</h1>
          {(!isAdding && !editingId) && (
            <button onClick={handleCreateNew} className="flex items-center gap-2 text-app-surface bg-app-primary px-4 py-2 rounded-xl text-sm font-medium hover:bg-app-primary-dark transition-colors shadow-sm">
              <PlusCircle className="w-4 h-4"/> Dodaj {activeTab === 'days' ? 'dzień' : 'trasę'}
            </button>
          )}
        </div>

        {(!isAdding && !editingId) && (
          <div className="flex bg-app-muted-bg p-1 rounded-xl mb-6 shadow-inner">
            <button
              onClick={() => setActiveTab('days')}
              className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${activeTab === 'days' ? 'bg-app-surface shadow text-app-text' : 'text-app-text-muted hover:text-app-text'}`}
            >
              Plan dni
            </button>
            <button
              onClick={() => setActiveTab('trips')}
              className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${activeTab === 'trips' ? 'bg-app-surface shadow text-app-text' : 'text-app-text-muted hover:text-app-text'}`}
            >
              Trasy
            </button>
          </div>
        )}

        {/* Days Tab Contents */}
        {activeTab === 'days' && (
          <>
            {!isAdding && !editingId && plannedPlaces.length > 0 && (
              <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 mb-6 flex items-center justify-between shadow-sm dark:bg-amber-900/20 dark:border-amber-800">
                 <p className="text-sm font-medium text-amber-800 dark:text-amber-400">Masz {plannedPlaces.length} do zaplanowania.</p>
              </div>
            )}

            {(isAdding || editingId) && (
              <div className="bg-app-surface p-5 rounded-2xl shadow-sm border border-app-border mb-6">
                <h2 className="font-semibold text-app-text mb-4">{editingId ? 'Edytuj plan' : 'Planuj nowy dzień'}</h2>
                
                <div className="mb-4">
                  <label className="block text-xs font-medium text-app-text-muted mb-1 uppercase tracking-widest">Tytuł dnia</label>
                  <input 
                    type="text" 
                    value={form.title || ''} 
                    onChange={e => setForm({...form, title: e.target.value})}
                    className="w-full bg-app-muted-bg border border-app-border text-app-text rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-app-accent"
                    placeholder="np. Zwiedzanie centrum"
                  />
                </div>

                <PlaceSelect label="Poranek" field="morningPlaceId" value={form.morningPlaceId} />
                <PlaceSelect label="Popołudnie" field="afternoonPlaceId" value={form.afternoonPlaceId} />
                <PlaceSelect label="Wieczór" field="eveningPlaceId" value={form.eveningPlaceId} />

                <div className="mb-4">
                  <label className="block text-xs font-medium text-app-text-muted mb-1 uppercase tracking-widest">Plan B (Zła pogoda)</label>
                  <textarea 
                    value={form.backupPlan || ''} 
                    onChange={e => setForm({...form, backupPlan: e.target.value})}
                    className="w-full bg-app-muted-bg border border-app-border text-app-text rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-app-accent min-h-[60px]"
                    placeholder="Co robimy, jeśli pada?"
                  />
                </div>
                
                <div className="flex gap-2 justify-end mt-6">
                  <button onClick={() => { setIsAdding(false); setEditingId(null); }} className="px-4 py-2 text-sm text-app-text-muted font-medium hover:text-app-text">Anuluj</button>
                  <button onClick={handleSaveDay} disabled={isSaving} className="flex items-center gap-2 px-6 py-2 bg-app-primary text-app-surface rounded-xl font-medium text-sm hover:bg-app-primary-dark transition-colors shadow-sm disabled:opacity-70">
                    {isSaving ? 'Zapisywanie...' : <><Save className="w-4 h-4"/> Zapisz</>}
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-4">
              {!isAdding && !editingId && collectionPlans.length === 0 ? (
                <div className="bg-app-surface py-12 px-6 rounded-2xl shadow-sm border border-app-border text-center text-app-text-muted">
                  <Calendar className="w-12 h-12 mx-auto mb-4 opacity-20" />
                  <p className="font-medium text-app-text mb-1">Brak planów dziennych</p>
                  <p className="text-sm">Dodaj pierwszy dzień, żeby rozdzielić miejsca.</p>
                </div>
              ) : (
                (!isAdding && !editingId) && collectionPlans.map(plan => (
                  <div key={plan.id} className="bg-app-surface p-5 rounded-2xl shadow-sm border border-app-border cursor-pointer hover:border-app-accent transition-colors group" onClick={() => handleEditDay(plan)}>
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="font-semibold text-lg text-app-text">{plan.title}</h3>
                      <button onClick={(e) => handleDeleteDayPlan(e, plan.id)} disabled={isDeleting === plan.id} className="opacity-0 group-hover:opacity-100 p-2 text-red-500 hover:bg-red-50 rounded-full transition-all disabled:opacity-50">
                        {isDeleting === plan.id ? '...' : <Trash2 className="w-4 h-4" />}
                      </button>
                    </div>
                    {/* Places visualization */}
                    <div className="space-y-3">
                      <div className="flex border-l-2 border-cyan-300 pl-3">
                        <span className="w-20 text-[10px] font-bold uppercase tracking-wider text-app-text-muted pt-0.5">Rano</span>
                        <span className="font-medium text-sm text-app-text">{places.find(p=>p.id===plan.morningPlaceId)?.name || <span className="text-app-text-muted italic">--</span>}</span>
                      </div>
                      <div className="flex border-l-2 border-amber-300 pl-3">
                        <span className="w-20 text-[10px] font-bold uppercase tracking-wider text-app-text-muted pt-0.5">Popołudnie</span>
                        <span className="font-medium text-sm text-app-text">{places.find(p=>p.id===plan.afternoonPlaceId)?.name || <span className="text-app-text-muted italic">--</span>}</span>
                      </div>
                      <div className="flex border-l-2 border-indigo-300 pl-3">
                        <span className="w-20 text-[10px] font-bold uppercase tracking-wider text-app-text-muted pt-0.5">Wieczór</span>
                        <span className="font-medium text-sm text-app-text">{places.find(p=>p.id===plan.eveningPlaceId)?.name || <span className="text-app-text-muted italic">--</span>}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        )}

        {/* Trips Tab Contents */}
        {activeTab === 'trips' && (
          <>
            {(isAdding || editingId) && (
              <div className="bg-app-surface p-5 rounded-2xl shadow-sm border border-app-border mb-6">
                <h2 className="font-semibold text-app-text mb-4">{editingId ? 'Edytuj trasę' : 'Twórz nową trasę'}</h2>
                
                <div className="mb-4">
                  <label className="block text-xs font-medium text-app-text-muted mb-1 uppercase tracking-widest">Nazwa trasy</label>
                  <input 
                    type="text" 
                    value={tripForm.name || ''} 
                    onChange={e => setTripForm({...tripForm, name: e.target.value})}
                    className="w-full bg-app-muted-bg border border-app-border text-app-text rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-app-accent"
                    placeholder="np. Szlak winnic"
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-xs font-medium text-app-text-muted mb-2 uppercase tracking-widest">Miejsca na trasie</label>
                  <div className="space-y-1 bg-app-bg border border-app-border rounded-xl p-2 max-h-60 overflow-y-auto">
                    {activeCollectionPlaces.map(p => (
                      <label key={p.id} className="flex items-center gap-3 p-2 hover:bg-app-muted-bg rounded-lg cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={(tripForm.placeIds || []).includes(p.id)} 
                          onChange={() => togglePlaceInTrip(p.id)}
                          className="w-4 h-4 rounded text-app-accent focus:ring-app-accent"
                        />
                        <span className="text-sm font-medium text-app-text">{p.name} {p.status === 'W planie' && <span className="text-[10px] ml-1 bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded-full">W planie</span>}</span>
                      </label>
                    ))}
                    {activeCollectionPlaces.length === 0 && <p className="text-sm text-app-text-muted p-2">Brak miejsc do wyboru.</p>}
                  </div>
                </div>
                
                <div className="flex gap-2 justify-end mt-6">
                  <button onClick={() => { setIsAdding(false); setEditingId(null); }} className="px-4 py-2 text-sm text-app-text-muted font-medium hover:text-app-text">Anuluj</button>
                  <button onClick={handleSaveTrip} disabled={isSaving} className="flex items-center gap-2 px-6 py-2 bg-app-primary text-app-surface rounded-xl font-medium text-sm hover:bg-app-primary-dark transition-colors shadow-sm disabled:opacity-70">
                    {isSaving ? 'Zapisywanie...' : <><Save className="w-4 h-4"/> Zapisz</>}
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-4">
              {!isAdding && !editingId && collectionTrips.length === 0 ? (
                <div className="bg-app-surface py-12 px-6 rounded-2xl shadow-sm border border-app-border text-center text-app-text-muted">
                  <Map className="w-12 h-12 mx-auto mb-4 opacity-20" />
                  <p className="font-medium text-app-text mb-1">Brak tras</p>
                  <p className="text-sm">Dodaj pierwszą trasę, żeby pogrupować miejsca.</p>
                </div>
              ) : (
                (!isAdding && !editingId) && collectionTrips.map(trip => (
                  <div key={trip.id} className="bg-app-surface p-5 rounded-2xl shadow-sm border border-app-border cursor-pointer hover:border-app-accent transition-colors group" onClick={() => handleEditTrip(trip)}>
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="font-semibold text-lg text-app-text">{trip.name}</h3>
                      <button onClick={(e) => handleDeleteTrip(e, trip.id)} disabled={isDeleting === trip.id} className="opacity-0 group-hover:opacity-100 p-2 text-red-500 hover:bg-red-50 rounded-full transition-all disabled:opacity-50">
                        {isDeleting === trip.id ? '...' : <Trash2 className="w-4 h-4" />}
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {trip.placeIds?.map((pid, idx) => {
                        const place = places.find(p => p.id === pid);
                        if (!place) return null;
                        return (
                          <div key={pid} className="flex items-center text-xs">
                            <span className="bg-app-muted-bg border border-app-border px-2 py-1 rounded-md text-app-text font-medium">{place.name}</span>
                            {idx < trip.placeIds.length - 1 && <span className="mx-1 text-app-text-muted text-[10px]">→</span>}
                          </div>
                        );
                      })}
                      {(!trip.placeIds || trip.placeIds.length === 0) && <span className="text-xs text-app-text-muted italic">Brak miejsc</span>}
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
