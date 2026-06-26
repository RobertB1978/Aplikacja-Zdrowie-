import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Collection, Place, Note, Vote, SourceLink, DayPlan, Trip, ChatMessage, ActivityLog, Presence, Theme, ChatGroup, AppPhoto, CalendarEvent } from './types';
import { db } from './lib/firebase';
import { doc, setDoc, deleteDoc } from 'firebase/firestore';

interface AppState {
  // PWA Install Prompt
  deferredPrompt: any | null;
  setDeferredPrompt: (prompt: any) => void;
  clearDeferredPrompt: () => void;

  // User Session
  userId: string | null;
  userName: string | null;
  accessCode: string | null;
  theme: Theme;
  selectedTimezone: string;
  setSelectedTimezone: (tz: string) => void;
  isSyncingData: boolean;
  setIsSyncingData: (v: boolean) => void;
  toast: { message: string, type: 'error' | 'success' | 'info' } | null;
  setToast: (toast: { message: string, type: 'error' | 'success' | 'info' } | null) => void;

  setSession: (name: string, code: string, uid?: string) => void;
  clearSession: () => void;
  setTheme: (theme: Theme) => void;

  // Data
  collections: Collection[];
  places: Place[];
  notes: Note[];
  votes: Vote[];
  sourceLinks: SourceLink[];
  dayPlans: DayPlan[];
  trips: Trip[];
  messages: ChatMessage[];
  chatGroups: ChatGroup[];
  photos: AppPhoto[];
  calendarEvents: CalendarEvent[];
  activityLogs: ActivityLog[];
  presence: Presence[];

  activeCollectionId: string | null;
  setActiveCollection: (id: string) => void;

  // Actions
  addCollection: (col: Collection) => Promise<void>;
  updateCollection: (id: string, updates: Partial<Collection>) => Promise<void>;
  addPlace: (place: Place) => Promise<void>;
  updatePlace: (placeId: string, updates: Partial<Place>) => Promise<void>;
  deletePlace: (placeId: string) => Promise<void>;
  addNote: (note: Note) => Promise<void>;
  deleteNote: (id: string) => Promise<void>;
  addVote: (vote: Vote) => Promise<void>;
  addSourceLink: (link: SourceLink) => Promise<void>;
  deleteSourceLink: (linkId: string) => Promise<void>;
  addDayPlan: (plan: DayPlan) => Promise<void>;
  updateDayPlan: (planId: string, updates: Partial<DayPlan>) => Promise<void>;
  deleteDayPlan: (planId: string) => Promise<void>;
  addTrip: (trip: Trip) => Promise<void>;
  updateTrip: (tripId: string, updates: Partial<Trip>) => Promise<void>;
  deleteTrip: (tripId: string) => Promise<void>;
  addChatGroup: (group: ChatGroup) => Promise<void>;
  addPhoto: (photo: AppPhoto) => Promise<void>;
  deletePhoto: (photoId: string) => Promise<void>;
  addCalendarEvent: (event: CalendarEvent) => Promise<void>;
  deleteCalendarEvent: (eventId: string) => Promise<void>;
  sendMessage: (message: Omit<ChatMessage, 'id' | 'createdAt'>) => Promise<void>;
  addActivity: (activity: Omit<ActivityLog, 'id' | 'createdAt'>) => Promise<void>;
  updatePresence: (presenceUpdates: Partial<Presence>) => Promise<void>;

  // Data Management
  exportData: () => string;
  importData: (json: string) => boolean;
  resetLocalData: () => void;
  setCloudSync: (data: Partial<AppState>) => void;
}

// Initial seed data
const SEED_COLLECTION: Collection = {
  id: 'seed-collection',
  title: 'Nasza trasa',
  description: 'Współdzielona lista miejsc.',
  createdAt: Date.now(),
  updatedAt: Date.now()
};

// Helper to show a global toast notification
let toastTimeout: any = null;
export const showToast = (message: string, type: 'error' | 'success' | 'info' = 'info') => {
  useStore.getState().setToast({ message, type });
  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    useStore.getState().setToast(null);
  }, 4000);
};

// Helper to write to Firestore
const saveToDb = async (accessCode: string | null, collectionName: string, id: string, data: any) => {
  if (!accessCode) return;
  try {
    await setDoc(doc(db, 'workspaces', accessCode, collectionName, id), data);
  } catch (err: any) {
    if (err.code !== 'unavailable') {
      console.error('Error saving to DB:', err);
      // We don't throw or show error for offline/unavailable errors to support offline mode natively
    }
  }
};

const deleteFromDb = async (accessCode: string | null, collectionName: string, id: string) => {
  if (!accessCode) return;
  try {
    await deleteDoc(doc(db, 'workspaces', accessCode, collectionName, id));
  } catch (err: any) {
    console.error('Error deleting from DB:', err);
    showToast(`Błąd usuwania danych: ${err?.message || 'Brak uprawnień lub błąd sieci'}`, 'error');
    throw err;
  }
};

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      deferredPrompt: null,
      setDeferredPrompt: (prompt) => set({ deferredPrompt: prompt }),
      clearDeferredPrompt: () => set({ deferredPrompt: null }),
      userId: null,
      userName: null,
      accessCode: null,
      theme: 'atlas',
      selectedTimezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Europe/Warsaw',
      setSelectedTimezone: (tz) => set({ selectedTimezone: tz }),
      isSyncingData: false,
      setIsSyncingData: (v) => set({ isSyncingData: v }),
      toast: null,
      setToast: (toast) => set({ toast }),
      collections: [SEED_COLLECTION],
      places: [],
      notes: [],
      votes: [],
      sourceLinks: [],
      dayPlans: [],
      trips: [],
      messages: [],
      chatGroups: [],
      photos: [],
      calendarEvents: [],
      activityLogs: [],
      presence: [],
      activeCollectionId: 'seed-collection',

      setSession: (name, code, uid) => set({ userName: name, accessCode: code, userId: uid || null }),
      clearSession: () => set({ userName: null, accessCode: null, userId: null, activeCollectionId: 'seed-collection', places: [], notes: [], votes: [], sourceLinks: [], dayPlans: [], trips: [], messages: [], chatGroups: [], photos: [], calendarEvents: [], activityLogs: [], presence: [] }),
      setTheme: (theme) => set({ theme }),

      setActiveCollection: (id) => set({ activeCollectionId: id }),

      addCollection: async (col) => {
        set((state) => ({ collections: [...state.collections, col] }));
        await saveToDb(get().accessCode, 'collections', col.id, col);
      },
      updateCollection: async (id, updates) => {
        set((state) => ({
          collections: state.collections.map(c => c.id === id ? { ...c, ...updates, updatedAt: Date.now() } : c)
        }));
        const col = get().collections.find(c => c.id === id);
        if (col) await saveToDb(get().accessCode, 'collections', id, col);
      },

      addPlace: async (place) => {
        set((state) => ({ places: [...state.places, place] }));
        await saveToDb(get().accessCode, 'places', place.id, place);
        await get().addActivity({
          workspaceId: get().accessCode!,
          actorName: get().userName || 'Anonim',
          actionType: 'place_added',
          entityType: 'place',
          entityId: place.id,
          entityLabel: place.name
        });
      },
      updatePlace: async (id, updates) => {
        set((state) => ({
          places: state.places.map(p => p.id === id ? { ...p, ...updates, updatedAt: Date.now() } : p)
        }));
        const place = get().places.find(p => p.id === id);
        if (place) {
          await saveToDb(get().accessCode, 'places', id, place);
          await get().addActivity({
            workspaceId: get().accessCode!,
            actorName: get().userName || 'Anonim',
            actionType: 'place_updated',
            entityType: 'place',
            entityId: place.id,
            entityLabel: place.name
          });
        }
      },
      deletePlace: async (id) => {
        const state = get();
        const accessCode = state.accessCode;
        const place = state.places.find(p => p.id === id);
        
        const votesToDelete = state.votes.filter(v => v.placeId === id);
        const notesToDelete = state.notes.filter(n => n.placeId === id);
        const linksToDelete = state.sourceLinks ? state.sourceLinks.filter(l => l.placeId === id) : [];
        
        const dayPlansToUpdate = state.dayPlans.filter(p => 
          p.morningPlaceId === id || p.afternoonPlaceId === id || p.eveningPlaceId === id
        ).map(p => {
           let updated = { ...p, updatedAt: Date.now() };
           if (updated.morningPlaceId === id) updated.morningPlaceId = undefined;
           if (updated.afternoonPlaceId === id) updated.afternoonPlaceId = undefined;
           if (updated.eveningPlaceId === id) updated.eveningPlaceId = undefined;
           return updated;
        });

        set((state) => ({
          places: state.places.filter(p => p.id !== id),
          votes: state.votes.filter(v => v.placeId !== id),
          notes: state.notes.filter(n => n.placeId !== id),
          sourceLinks: state.sourceLinks ? state.sourceLinks.filter(l => l.placeId !== id) : [],
          dayPlans: state.dayPlans.map(p => {
             const updated = dayPlansToUpdate.find(u => u.id === p.id);
             return updated ? updated : p;
          })
        }));

        await deleteFromDb(accessCode, 'places', id);
        if (place) {
          await get().addActivity({
            workspaceId: accessCode!,
            actorName: state.userName || 'Anonim',
            actionType: 'place_deleted',
            entityType: 'place',
            entityId: id,
            entityLabel: place.name
          });
        }
        for(const v of votesToDelete) await deleteFromDb(accessCode, 'votes', v.id);
        for(const n of notesToDelete) await deleteFromDb(accessCode, 'notes', n.id);
        for(const l of linksToDelete) await deleteFromDb(accessCode, 'sourceLinks', l.id);
        for(const dp of dayPlansToUpdate) await saveToDb(accessCode, 'dayPlans', dp.id, dp);
      },

      addNote: async (note) => {
        set((state) => ({ notes: [...state.notes, note] }));
        await saveToDb(get().accessCode, 'notes', note.id, note);
        await get().addActivity({
          workspaceId: get().accessCode!,
          actorName: get().userName || 'Anonim',
          actionType: 'note_added',
          entityType: 'note',
          entityId: note.id,
          entityLabel: 'notatki'
        });
      },
      deleteNote: async (id) => {
        set((state) => ({ notes: state.notes.filter(n => n.id !== id) }));
        await deleteFromDb(get().accessCode, 'notes', id);
      },
      
      addVote: async (newVote) => {
        set((state) => {
          const filtered = state.votes.filter(v => !(v.placeId === newVote.placeId && v.voterName === newVote.voterName));
          return { votes: [...filtered, newVote] };
        });
        await saveToDb(get().accessCode, 'votes', newVote.id, newVote);
        const place = get().places.find(p => p.id === newVote.placeId);
        await get().addActivity({
          workspaceId: get().accessCode!,
          actorName: get().userName || 'Anonim',
          actionType: 'vote_added',
          entityType: 'vote',
          entityId: newVote.id,
          entityLabel: place ? place.name : 'miejsca'
        });
      },

      addSourceLink: async (link) => {
        set((state) => ({ sourceLinks: [...(state.sourceLinks || []), link] }));
        await saveToDb(get().accessCode, 'sourceLinks', link.id, link);
        await get().addActivity({
          workspaceId: get().accessCode!,
          actorName: get().userName || 'Anonim',
          actionType: 'link_added',
          entityType: 'link',
          entityId: link.id,
          entityLabel: link.label
        });
      },
      deleteSourceLink: async (id) => {
        set((state) => ({ sourceLinks: (state.sourceLinks || []).filter(l => l.id !== id) }));
        await deleteFromDb(get().accessCode, 'sourceLinks', id);
      },

      addDayPlan: async (plan) => {
        set((state) => ({ dayPlans: [...state.dayPlans, plan] }));
        await saveToDb(get().accessCode, 'dayPlans', plan.id, plan);
        await get().addActivity({
          workspaceId: get().accessCode!,
          actorName: get().userName || 'Anonim',
          actionType: 'day_plan_created',
          entityType: 'dayPlan',
          entityId: plan.id,
          entityLabel: plan.title
        });
      },
      updateDayPlan: async (id, updates) => {
        set((state) => ({
          dayPlans: state.dayPlans.map(p => p.id === id ? { ...p, ...updates, updatedAt: Date.now() } : p)
        }));
        const plan = get().dayPlans.find(d => d.id === id);
        if (plan) {
          await saveToDb(get().accessCode, 'dayPlans', id, plan);
          await get().addActivity({
            workspaceId: get().accessCode!,
            actorName: get().userName || 'Anonim',
            actionType: 'day_plan_updated',
            entityType: 'dayPlan',
            entityId: plan.id,
            entityLabel: plan.title
          });
        }
      },
      deleteDayPlan: async (id) => {
        const plan = get().dayPlans.find(d => d.id === id);
        set((state) => ({ dayPlans: state.dayPlans.filter(p => p.id !== id) }));
        await deleteFromDb(get().accessCode, 'dayPlans', id);
        if (plan) {
          await get().addActivity({
            workspaceId: get().accessCode!,
            actorName: get().userName || 'Anonim',
            actionType: 'day_plan_deleted',
            entityType: 'dayPlan',
            entityId: id,
            entityLabel: plan.title
          });
        }
      },

      addTrip: async (trip) => {
        set((state) => ({ trips: [...state.trips, trip] }));
        await saveToDb(get().accessCode, 'trips', trip.id, trip);
        await get().addActivity({
          workspaceId: get().accessCode!,
          actorName: get().userName || 'Anonim',
          actionType: 'trip_created',
          entityType: 'trip',
          entityId: trip.id,
          entityLabel: trip.name
        });
      },
      updateTrip: async (id, updates) => {
        set((state) => ({
          trips: state.trips.map(p => p.id === id ? { ...p, ...updates, updatedAt: Date.now() } : p)
        }));
        const trip = get().trips.find(t => t.id === id);
        if (trip) {
          await saveToDb(get().accessCode, 'trips', id, trip);
          await get().addActivity({
            workspaceId: get().accessCode!,
            actorName: get().userName || 'Anonim',
            actionType: 'trip_updated',
            entityType: 'trip',
            entityId: trip.id,
            entityLabel: trip.name
          });
        }
      },
      deleteTrip: async (id) => {
        set((state) => ({ trips: state.trips.filter(t => t.id !== id) }));
        await deleteFromDb(get().accessCode, 'trips', id);
      },

      addChatGroup: async (group) => {
        set((state) => ({ chatGroups: [...(state.chatGroups || []), group] }));
        await saveToDb(get().accessCode, 'chatGroups', group.id, group);
      },

      addPhoto: async (photo) => {
        set((state) => ({ photos: [photo, ...(state.photos || [])] }));
        await saveToDb(get().accessCode, 'photos', photo.id, photo);
      },
      deletePhoto: async (id) => {
        set((state) => ({ photos: (state.photos || []).filter(p => p.id !== id) }));
        await deleteFromDb(get().accessCode, 'photos', id);
      },

      addCalendarEvent: async (event) => {
        set((state) => ({ calendarEvents: [...(state.calendarEvents || []), event] }));
        await saveToDb(get().accessCode, 'calendarEvents', event.id, event);
      },
      deleteCalendarEvent: async (id) => {
        set((state) => ({ calendarEvents: (state.calendarEvents || []).filter(e => e.id !== id) }));
        await deleteFromDb(get().accessCode, 'calendarEvents', id);
      },

      sendMessage: async (msgData) => {
        const id = Math.random().toString(36).substr(2, 9);
        const msg: ChatMessage = { ...msgData, id, createdAt: Date.now() };
        set((state) => ({ messages: [...(state.messages || []), msg] }));
        await saveToDb(get().accessCode, 'messages', id, msg);
      },

      addActivity: async (actData) => {
        const id = Math.random().toString(36).substr(2, 9);
        const act: ActivityLog = { ...actData, id, createdAt: Date.now() };
        set((state) => ({ activityLogs: [act, ...(state.activityLogs || [])].slice(0, 30) }));
        await saveToDb(get().accessCode, 'activityLogs', id, act);
      },

      updatePresence: async (updates) => {
        const state = get();
        if (!state.accessCode || !state.userId) return;
        const sessionId = state.userId;
        const displayName = state.userName || 'Anonim';
        const presenceData: Presence = {
          sessionId,
          displayName,
          lastSeenAt: Date.now(),
          ...updates
        };
        
        // optimistic update logic for self in presence
        set((s) => {
           let updatedList = [...(s.presence || [])];
           const idx = updatedList.findIndex(p => p.sessionId === sessionId);
           if (idx >= 0) {
             updatedList[idx] = { ...updatedList[idx], ...presenceData };
           } else {
             updatedList.push(presenceData);
           }
           return { presence: updatedList };
        });

        await saveToDb(state.accessCode, 'presence', sessionId, presenceData);
      },

      exportData: () => {
        const state = get();
        return JSON.stringify({
          collections: state.collections,
          places: state.places,
          notes: state.notes,
          votes: state.votes,
          sourceLinks: state.sourceLinks,
          dayPlans: state.dayPlans,
          trips: state.trips,
          messages: state.messages,
          chatGroups: state.chatGroups,
          photos: state.photos || [],
          calendarEvents: state.calendarEvents || [],
          activityLogs: state.activityLogs,
        });
      },
      importData: (jsonStr) => {
        try {
          const data = JSON.parse(jsonStr);
          if (data && data.collections) {
            set((state) => ({
              ...state,
              collections: data.collections,
              places: data.places || [],
              notes: data.notes || [],
              votes: data.votes || [],
              sourceLinks: data.sourceLinks || [],
              dayPlans: data.dayPlans || [],
              trips: data.trips || [],
              messages: data.messages || [],
              chatGroups: data.chatGroups || [],
              photos: data.photos || [],
              calendarEvents: data.calendarEvents || [],
              activityLogs: data.activityLogs || [],
              activeCollectionId: data.collections.length > 0 ? data.collections[0].id : null,
            }));
            return true;
          }
        } catch(e) {}
        return false;
      },
      resetLocalData: () => set({
        collections: [SEED_COLLECTION],
        places: [],
        notes: [],
        votes: [],
        sourceLinks: [],
        dayPlans: [],
        trips: [],
        messages: [],
        chatGroups: [],
        photos: [],
        calendarEvents: [],
        activityLogs: [],
        presence: [],
        activeCollectionId: 'seed-collection',
      }),
      setCloudSync: (data) => set((state) => {
        // Deep merge logic if we only replace incoming data:
        // Because Firestore is source of truth, we just replace arrays.
        return { ...state, ...data };
      })
    }),
    {
      name: 'atlasflow-storage',
    }
  )
);
