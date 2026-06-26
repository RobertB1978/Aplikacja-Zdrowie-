import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useStore } from './store';
import { BottomNav } from './components/BottomNav';
import { AccessScreen } from './pages/AccessScreen';
import { Dashboard } from './pages/Dashboard';
import { MapScreen } from './pages/MapScreen';
import { PlacesList } from './pages/PlacesList';
import { PlaceDetails } from './pages/PlaceDetails';
import { AddPlace } from './pages/AddPlace';
import { PlanScreen } from './pages/PlanScreen';
import { RankingScreen } from './pages/RankingScreen';
import { SettingsScreen } from './pages/SettingsScreen';
import { HelpScreen } from './pages/HelpScreen';
import { ChatScreen } from './pages/ChatScreen';
import { ActivityScreen } from './pages/ActivityScreen';
import { GalleryScreen } from './pages/GalleryScreen';
import { CalendarScreen } from './pages/CalendarScreen';

import { SyncProvider } from './components/SyncProvider';

import { NotesScreen } from './pages/NotesScreen';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const userName = useStore(state => state.userName);
  const accessCode = useStore(state => state.accessCode);
  const theme = useStore(state => state.theme);
  const isSyncingData = useStore(state => state.isSyncingData);
React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  if (!userName || !accessCode) {
    return <Navigate to="/access" replace />;
  }
  return (
    <SyncProvider>
      <div className="max-w-7xl mx-auto bg-app-bg min-h-screen relative shadow-2xl overflow-x-hidden pb-24 md:border-l md:border-r border-app-border">
        {isSyncingData && (
          <div className="absolute top-0 left-0 right-0 z-[100] h-1 bg-app-accent/20 overflow-hidden">
            <div className="h-full bg-app-accent animate-pulse w-full origin-left scale-x-0 animate-[loading-bar_1.5s_ease-in-out_infinite]" />
          </div>
        )}
        <style>{`
          @keyframes loading-bar {
            0% { transform: scaleX(0); transform-origin: left; }
            50% { transform: scaleX(1); transform-origin: left; }
            50.1% { transform: scaleX(1); transform-origin: right; }
            100% { transform: scaleX(0); transform-origin: right; }
          }
        `}</style>
        {children}
        <BottomNav />
      </div>
    </SyncProvider>
  );
}

function ToastNotification() {
    const toast = useStore(state => state.toast);
  const setToast = useStore(state => state.setToast);
if (!toast) return null;
  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[200] max-w-[90vw] md:max-w-md w-full px-4">
      <div className={`px-4 py-3 rounded-2xl shadow-xl border text-sm font-medium flex items-start gap-3 ${
        toast.type === 'error' ? 'bg-red-50 text-red-700 border-red-200 shadow-red-500/10' : 
        toast.type === 'success' ? 'bg-green-50 text-green-700 border-green-200 shadow-green-500/10' :
        'bg-blue-50 text-blue-700 border-blue-200 shadow-blue-500/10'
      }`}>
        <span className="shrink-0 mt-0.5">
          {toast.type === 'error' ? '⚠️' : toast.type === 'success' ? '✅' : 'ℹ️'}
        </span>
        <span className="break-words flex-1 leading-relaxed">{toast.message}</span>
        <button onClick={() => setToast(null)} className="shrink-0 p-1 opacity-50 hover:opacity-100 transition-opacity">✕</button>
      </div>
    </div>
  );
}

import InstallBanner from './components/InstallBanner';

export default function App() {
  React.useEffect(() => {
    const handleBeforeInstallPrompt = (e: any) => {
      // Prevent the mini-infobar from appearing on mobile
      e.preventDefault();
      // Stash the event so it can be triggered later.
      useStore.getState().setDeferredPrompt(e);
      console.log(`'beforeinstallprompt' event was fired.`);
    };
    
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen">
      <ToastNotification />
      <InstallBanner />
      <Router>
        <Routes>
          <Route path="/access" element={<AccessScreen />} />
          <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/map" element={<ProtectedRoute><MapScreen /></ProtectedRoute>} />
          <Route path="/places" element={<ProtectedRoute><PlacesList /></ProtectedRoute>} />
          <Route path="/places/:id" element={<ProtectedRoute><PlaceDetails /></ProtectedRoute>} />
          <Route path="/add" element={<ProtectedRoute><AddPlace /></ProtectedRoute>} />
          <Route path="/plan" element={<ProtectedRoute><PlanScreen /></ProtectedRoute>} />
          <Route path="/ranking" element={<ProtectedRoute><RankingScreen /></ProtectedRoute>} />
          <Route path="/notes" element={<ProtectedRoute><NotesScreen /></ProtectedRoute>} />
          <Route path="/chat" element={<ProtectedRoute><ChatScreen /></ProtectedRoute>} />
          <Route path="/activity" element={<ProtectedRoute><ActivityScreen /></ProtectedRoute>} />
          <Route path="/gallery" element={<ProtectedRoute><GalleryScreen /></ProtectedRoute>} />
          <Route path="/calendar" element={<ProtectedRoute><CalendarScreen /></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute><SettingsScreen /></ProtectedRoute>} />
          <Route path="/help" element={<ProtectedRoute><HelpScreen /></ProtectedRoute>} />
        </Routes>
      </Router>
    </div>
  );
}
