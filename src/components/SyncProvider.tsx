import React, { useEffect, useRef } from 'react';
import { useStore, showToast } from '../store';
import { db } from '../lib/firebase';
import { collection, doc, onSnapshot, setDoc, getDoc, getDocs } from 'firebase/firestore';

export function SyncProvider({ children }: { children: React.ReactNode }) {
  const { accessCode, setCloudSync, setIsSyncingData } = useStore();

  useEffect(() => {
    if (!accessCode) return;
    
    setIsSyncingData(true);
    // Listen to Workspace settings/collections
    const workspaceRef = doc(db, 'workspaces', accessCode);
    const unsubs: (() => void)[] = [];

    let snapshotsReceived = 0;
    const totalSnapshots = 12; // places, collections, votes, notes, dayPlans, trips, messages, activityLogs, presence, chatGroups, photos, calendarEvents
    
    let hasShownOfflineToast = false;
    const handleOfflineError = (err: any) => {
      console.warn('Offline mode:', err);
      if (!hasShownOfflineToast) {
        showToast('Jesteś offline. Pobieranie danych się nie powiodło.', 'error');
        hasShownOfflineToast = true;
      }
      checkInitialLoad();
    };

    const checkInitialLoad = () => {
      snapshotsReceived++;
      if (snapshotsReceived >= totalSnapshots) {
        setIsSyncingData(false);
      }
    };

    // Initialize workspace if it doesn't exist
    getDoc(workspaceRef).then(snap => {
      if (!snap.exists()) {
        setDoc(workspaceRef, {
          createdAt: Date.now(),
          title: 'Wspólna przestrzeń'
        }, { merge: true }).catch(err => {
          console.warn('Offline mode:', err);
          showToast('Nie można utworzyć obszaru roboczego (offline).', 'error');
        });
      }
    }).catch(err => {
      console.warn('Offline mode:', err);
      showToast('Błąd pobierania obszaru roboczego (offline).', 'error');
    });

    // Listeners for subcollections
    const placesRef = collection(workspaceRef, 'places');
    unsubs.push(onSnapshot(placesRef, (snap) => {
      const places = snap.docs.map(d => d.data() as any);
      setCloudSync({ places });
      checkInitialLoad();
    }, handleOfflineError));

    const collectionsRef = collection(workspaceRef, 'collections');
    unsubs.push(onSnapshot(collectionsRef, (snap) => {
      if (!snap.empty) {
        const collections = snap.docs.map(d => d.data() as any);
        setCloudSync({ collections });
      }
      checkInitialLoad();
    }, handleOfflineError));

    const votesRef = collection(workspaceRef, 'votes');
    unsubs.push(onSnapshot(votesRef, (snap) => {
      const votes = snap.docs.map(d => d.data() as any);
      setCloudSync({ votes });
      checkInitialLoad();
    }, handleOfflineError));

    const notesRef = collection(workspaceRef, 'notes');
    unsubs.push(onSnapshot(notesRef, (snap) => {
      const notes = snap.docs.map(d => d.data() as any);
      setCloudSync({ notes });
      checkInitialLoad();
    }, handleOfflineError));

    const daysRef = collection(workspaceRef, 'dayPlans');
    unsubs.push(onSnapshot(daysRef, (snap) => {
      const dayPlans = snap.docs.map(d => d.data() as any);
      setCloudSync({ dayPlans });
      checkInitialLoad();
    }, handleOfflineError));

    const tripsRef = collection(workspaceRef, 'trips');
    unsubs.push(onSnapshot(tripsRef, (snap) => {
      const trips = snap.docs.map(d => d.data() as any);
      setCloudSync({ trips });
      checkInitialLoad();
    }, handleOfflineError));

    const messagesRef = collection(workspaceRef, 'messages');
    unsubs.push(onSnapshot(messagesRef, (snap) => {
      const messages = snap.docs.map(d => d.data() as any);
      setCloudSync({ messages });
      checkInitialLoad();
    }, handleOfflineError));

    const chatGroupsRef = collection(workspaceRef, 'chatGroups');
    unsubs.push(onSnapshot(chatGroupsRef, (snap) => {
      const chatGroups = snap.docs.map(d => d.data() as any);
      setCloudSync({ chatGroups });
      checkInitialLoad();
    }, handleOfflineError));

    const photosRef = collection(workspaceRef, 'photos');
    unsubs.push(onSnapshot(photosRef, (snap) => {
      const photos = snap.docs.map(d => d.data() as any);
      setCloudSync({ photos });
      checkInitialLoad();
    }, handleOfflineError));

    const calendarEventsRef = collection(workspaceRef, 'calendarEvents');
    unsubs.push(onSnapshot(calendarEventsRef, (snap) => {
      const calendarEvents = snap.docs.map(d => d.data() as any);
      setCloudSync({ calendarEvents });
      checkInitialLoad();
    }, handleOfflineError));

    const activityRef = collection(workspaceRef, 'activityLogs');
    unsubs.push(onSnapshot(activityRef, (snap) => {
      const activityLogs = snap.docs.map(d => d.data() as any);
      // Ensure local state cap of 30 items
      activityLogs.sort((a, b) => b.createdAt - a.createdAt);
      setCloudSync({ activityLogs: activityLogs.slice(0, 30) });
      checkInitialLoad();
    }, handleOfflineError));

    const presenceRef = collection(workspaceRef, 'presence');
    unsubs.push(onSnapshot(presenceRef, (snap) => {
      const presence = snap.docs.map(d => d.data() as any);
      setCloudSync({ presence });
      checkInitialLoad();
    }, handleOfflineError));

    // Periodic heartbeat
    useStore.getState().updatePresence({ currentScreen: window.location.pathname });
    const heartbeatParams = setInterval(() => {
      useStore.getState().updatePresence({});
    }, 60000);

    return () => {
      unsubs.forEach(u => u());
      clearInterval(heartbeatParams);
      setIsSyncingData(false);
    };
  }, [accessCode]);

  return <>{children}</>;
}
