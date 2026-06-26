# PEŁNY KOD ŹRÓDŁOWY

Ten plik zawiera CAŁY kod źródłowy aplikacji, bez skrótów, bez pominięć, bez kropek.


## .env.example
```
# GEMINI_API_KEY: Required for Gemini AI API calls.
# AI Studio automatically injects this at runtime from user secrets.
# Users configure this via the Secrets panel in the AI Studio UI.
GEMINI_API_KEY="MY_GEMINI_API_KEY"

# APP_URL: The URL where this applet is hosted.
# AI Studio automatically injects this at runtime with the Cloud Run service URL.
# Used for self-referential links, OAuth callbacks, and API endpoints.
APP_URL="MY_APP_URL"

```

## .firebaserc
```
{
  "projects": {
    "default": "ai-studio-a737b463-81f8-428b-8382-74c77615d37e"
  }
}

```

## .gitignore
```
node_modules/
build/
dist/
coverage/
.DS_Store
*.log
.env*
!.env.example

```

## README.md
```
# 📱 AtlasFlow - Instalacja krok po kroku (PWA)

AtlasFlow działa najlepiej jako samodzielna aplikacja, zainstalowana na ekranie głównym Twojego telefonu (tzw. Progressive Web App - PWA). Dzięki temu zyskuje natywny wygląd (brak paska adresu przeglądarki), pozwala na wygodny dostęp w trybie pełnoekranowym i ładuje się znacznie szybciej!

Postępuj zgodnie z poniższymi, krótkimi instrukcjami, aby dodać AtlasFlow do ekranu głównego na swoim telefonie.

---

## 🍎 Instalacja na urządzeniach iPhone / iPad (iOS)

⚠ **Ważne:** Na urządzeniach z systemem iOS, aplikację można prawidłowo zainstalować na ekranie głównym **tylko** za pomocą domyślnej przeglądarki **Safari**. Nie uda się to, jeśli otworzysz link przez Messengera, WhatsApp, czy Google Chrome!

1. Otwórz swój unikalny link do aplikacji AtlasFlow w przeglądarce **Safari**.
   > *Uwaga: Jeśli ktoś wysłał Ci link w aplikacji Messenger, po kliknięciu go w prawym dolnym rogu ekranu znajdź ikonę wyjścia/kompasu, a następnie kliknij "Otwórz w Safari" (Open in Safari).*
2. Po załadowaniu strony, znajdź na dolnym pasku przeglądarki Safari przycisk **Udostępnij** (ikona kwadratu ze strzałką skierowaną w górę).
3. Pojawi się menu. Przewiń je odrobinę w dół i wybierz opcję **"Do ekranu początkowego"** (Add to Home Screen - ikona kwadratu z plusem w środku).
4. Przeglądarka zapyta Cię o nazwę. Zostaw "AtlasFlow" i kliknij **"Dodaj"** (Add) w prawym górnym rogu.
5. Gotowe! 🍌 Ikona AtlasFlow pojawiła się na ekranie głównym. Kliknij ją i zaloguj się do grupy. Od teraz aplikacja będzie otwierać się na pełnym ekranie jak zwykła, natywna apka pobrana ze sklepu.

---

## 🤖 Instalacja na urządzeniach z systemem Android

Na urządzeniach z Androidem instalacja jest bardzo intuicyjna i działa świetnie w przeglądarce Google Chrome.

1. Otwórz link do AtlasFlow w standardowej przeglądarce **Google Chrome**.
2. Poczekaj, aż strona w pełni się załaduje. 
3. Bardzo często u dołu ekranu natychmiast wyskakuje baner **"Dodaj aplikację do ekranu głównego"**. Jeśli tak się stanie – po prostu go kliknij i sfinalizuj dodawanie.
4. **Jeśli baner się nie pojawił automatycznie:**
   - Otwórz menu przeglądarki dotykając ikony **trzech pionowych kropek** (zazwyczaj w prawym górnym rogu ekranu Chrome).
   - Odszukaj na liście i wybierz opcję **"Zainstaluj aplikację"** lub **"Dodaj do ekranu głównego"**.
5. W okienku, które pod spodem wyskoczy, potwierdź instalację, klikając "Zainstaluj" / "Dodaj".
6. System poinformuje Cię, że aplikacja została zainstalowana.
7. Gotowe! 🍌 Zamknij przeglądarkę i wejdź do AtlasFlow poprzez nowo dodaną ikonę bezpośrednio z siatki swoich aplikacji na telefonie.

---

## 💡 Bezpieczeństwo i udostępnianie

Przestrzeń (np. "Wspólne Wakacje") jest zabezpieczona wyznaczoną nazwą (Kodem przestrzeni). Aby zaprosić nową osobę z rodziny, po prostu przekaż jej:
1. Link do aplikacji.
2. Wspólny **Kod przestrzeni**, wygenerowany wcześniej w module dodawania.

Gdy zaproszona osoba pierwszy raz włączy zainstalowaną ikonę AtlasFlow, powinna wpisać swoje własne imię w polu identyfikacji i ten konkretny Kod grupy jako klucz dostępu do Waszych wspólnych notatek.

Udanego planowania! 🌍

```

## assets/.aistudio/.gitignore
```
*

```

## firebase-applet-config.json
```json
{
  "projectId": "gen-lang-client-0100098930",
  "appId": "1:754855987696:web:1110328d1ea0995d8ab535",
  "apiKey": "AIzaSyDnFyXvO_6pH4C2gkFzUsH3GhRDsPkW6nw",
  "authDomain": "gen-lang-client-0100098930.firebaseapp.com",
  "firestoreDatabaseId": "ai-studio-a737b463-81f8-428b-8382-74c77615d37e",
  "storageBucket": "gen-lang-client-0100098930.firebasestorage.app",
  "messagingSenderId": "754855987696",
  "measurementId": ""
}
```

## firebase.json
```json
{
  "hosting": {
    "public": "dist",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
}

```

## firestore.rules
```
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /workspaces/{workspaceId} {
      allow read, write: if true;
      
      match /collections/{docId} { allow read, write: if true; }
      match /places/{docId} { allow read, write: if true; }
      match /notes/{docId} { allow read, write: if true; }
      match /votes/{docId} { allow read, write: if true; }
      match /dayPlans/{docId} { allow read, write: if true; }
      match /trips/{docId} { allow read, write: if true; }
      match /messages/{docId} { allow read, write: if true; }
      match /activityLogs/{docId} { allow read, write: if true; }
      match /presence/{docId} { allow read, write: if true; }
      match /chatGroups/{docId} { allow read, write: if true; }
      match /photos/{docId} { allow read, write: if true; }
      match /calendarEvents/{docId} { allow read, write: if true; }

      match /{document=**} {
        allow read, write: if false;
      }
    }
  }
}

```

## index.html
```html
<!doctype html>
<html lang="pl">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
    <meta name="theme-color" content="#0f172a" />
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
    <link rel="apple-touch-icon" href="/apple-touch-icon.png">
    <link rel="icon" type="image/svg+xml" href="/icon.svg" />
    <link rel="manifest" href="/manifest.json">
    <title>AtlasFlow - Prywatny planer miejsc</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>


```

## metadata.json
```json
{
  "name": "AtlasFlow",
  "description": "AtlasFlow to prywatny, dostosowany do urządzeń mobilnych planer miejsc do odkrywania dla rodzin",
  "requestFramePermissions": [],
  "majorCapabilities": ["MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API"]
}

```

## package.json
```json
{
  "name": "react-example",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "tsx server.ts",
    "build": "vite build && esbuild server.ts --bundle --platform=node --format=cjs --packages=external --sourcemap --outfile=dist/server.cjs",
    "start": "node dist/server.cjs",
    "preview": "vite preview",
    "clean": "rm -rf dist server.js",
    "lint": "tsc --noEmit"
  },
  "dependencies": {
    "@google/genai": "^2.4.0",
    "@tailwindcss/vite": "^4.1.14",
    "@vitejs/plugin-react": "^5.0.4",
    "clsx": "^2.1.1",
    "dotenv": "^17.2.3",
    "express": "^4.21.2",
    "firebase": "^12.15.0",
    "leaflet": "^1.9.4",
    "lucide-react": "^0.546.0",
    "motion": "^12.23.24",
    "react": "^19.0.1",
    "react-dom": "^19.0.1",
    "react-leaflet": "^5.0.0",
    "react-router-dom": "^7.18.0",
    "tailwind-merge": "^3.6.0",
    "vite": "^6.2.3",
    "vite-plugin-pwa": "^1.3.0",
    "zustand": "^5.0.14"
  },
  "devDependencies": {
    "@types/express": "^4.17.21",
    "@types/leaflet": "^1.9.21",
    "@types/node": "^22.14.0",
    "autoprefixer": "^10.4.21",
    "esbuild": "^0.25.0",
    "sharp-cli": "^5.2.0",
    "tailwindcss": "^4.1.14",
    "tsx": "^4.21.0",
    "typescript": "~5.8.2",
    "vite": "^6.2.3"
  }
}

```

## public/icon.svg
```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" fill="#0f172a" rx="100"/>
  <path d="M256 120c-53 0-96 43-96 96 0 72 96 176 96 176s96-104 96-176c0-53-43-96-96-96zm0 136a40 40 0 1 1 0-80 40 40 0 0 1 0 80z" fill="#38bdf8"/>
</svg>

```

## public/manifest.json
```json
{
  "name": "AtlasFlow",
  "short_name": "AtlasFlow",
  "start_url": "/",
  "display": "standalone",
  "theme_color": "#0f172a",
  "background_color": "#0f172a",
  "icons": [
    {
      "src": "/icon.svg",
      "sizes": "512x512",
      "type": "image/svg+xml",
      "purpose": "any maskable"
    },
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}

```

## server.ts
```typescript
import express from "express";
import path from "path";
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    // SPA fallback
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

```

## src/App.tsx
```typescript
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

```

## src/components/BottomNav.tsx
```typescript
import { Link, useLocation } from 'react-router-dom';
import { Home, Map as MapIcon, MapPin, Calendar, PlusCircle } from 'lucide-react';
import { cn } from '../utils';

export function BottomNav() {
  const location = useLocation();

  const links = [
    { to: '/', icon: Home, label: 'Start' },
    { to: '/map', icon: MapIcon, label: 'Mapa' },
    { to: '/places', icon: MapPin, label: 'Miejsca' },
    { to: '/plan', icon: Calendar, label: 'Plan' },
    { to: '/add', icon: PlusCircle, label: 'Dodaj' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 w-full bg-app-surface border-t border-app-border pb-safe z-50">
      <div className="flex justify-around items-center h-16 max-w-7xl mx-auto px-2">
        {links.map((link) => {
          const isActive = location.pathname === link.to;
          const Icon = link.icon;
          return (
            <Link
              key={link.to}
              to={link.to}
              className={cn(
                "flex flex-col items-center justify-center w-full h-full space-y-1 text-[10px] sm:text-xs font-medium transition-colors",
                isActive ? "text-app-accent" : "text-app-text-muted hover:text-app-text"
              )}
            >
              <div className={cn("p-1 rounded-full transition-colors", isActive ? "bg-app-accent/10" : "")}>
                 <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <span className="hidden sm:inline-block">{link.label}</span>
              <span className="sm:hidden">{link.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

```

## src/components/InstallBanner.tsx
```typescript
import React, { useState, useEffect } from 'react';
import { useStore } from '../store';

export default function InstallBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const deferredPrompt = useStore(state => state.deferredPrompt);
  const clearDeferredPrompt = useStore(state => state.clearDeferredPrompt);

  // Show banner only if prompt is available AND we haven't dismissed it in this session.
  // In a real app we could persist dismissal in localStorage.
  useEffect(() => {
    // Only show if prompt is available
    if (deferredPrompt) {
      // Small delay to not be too aggressive
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 3000);
      return () => clearTimeout(timer);
    } else {
      setIsVisible(false);
    }
  }, [deferredPrompt]);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;

    // Show the install prompt
    deferredPrompt.prompt();

    // Wait for the user to respond to the prompt
    const { outcome } = await deferredPrompt.userChoice;
    
    // We've used the prompt, and can't use it again, throw it away
    clearDeferredPrompt();
    setIsVisible(false);
    
    console.log(`User response to the install prompt: ${outcome}`);
  };

  const handleDismiss = () => {
    setIsVisible(false);
  };

  if (!isVisible || !deferredPrompt) return null;

  return (
    <div className="fixed bottom-20 left-4 right-4 z-50 animate-in slide-in-from-bottom-5 fade-in duration-300">
      <div className="bg-app-accent text-app-surface p-4 rounded-2xl shadow-lg flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-2 rounded-xl text-xl flex-shrink-0">
            📱
          </div>
          <div>
            <h4 className="font-bold text-sm">Dodaj do ekranu głównego</h4>
            <p className="text-xs opacity-90 leading-tight">Zainstaluj aplikację dla szybkiego dostępu i trybu pełnoekranowego.</p>
          </div>
        </div>
        
        <div className="flex flex-col gap-2 flex-shrink-0">
          <button 
            onClick={handleInstallClick}
            className="bg-app-surface text-app-accent px-4 py-2 rounded-lg text-xs font-bold shadow-sm active:scale-95 transition-transform"
          >
            Zainstaluj
          </button>
          <button 
            onClick={handleDismiss}
            className="text-xs text-white/70 hover:text-white transition-colors"
          >
            Później
          </button>
        </div>
      </div>
    </div>
  );
}

```

## src/components/SyncProvider.tsx
```typescript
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

```

## src/components/WeatherForecast.tsx
```typescript
import React, { useEffect, useState } from 'react';
import { Cloud, CloudFog, CloudLightning, CloudRain, CloudSnow, Sun, CloudDrizzle } from 'lucide-react';

interface WeatherForecastProps {
  latitude: number;
  longitude: number;
}

interface DailyWeather {
  time: string[];
  weather_code: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
}

interface WeatherResponse {
  daily: DailyWeather;
}

const getWeatherIcon = (code: number, className: string = "w-6 h-6") => {
  // WMO Weather interpretation codes (WW)
  // 0: Clear sky
  // 1, 2, 3: Mainly clear, partly cloudy, and overcast
  // 45, 48: Fog and depositing rime fog
  // 51, 53, 55: Drizzle: Light, moderate, and dense intensity
  // 56, 57: Freezing Drizzle: Light and dense intensity
  // 61, 63, 65: Rain: Slight, moderate and heavy intensity
  // 66, 67: Freezing Rain: Light and heavy intensity
  // 71, 73, 75: Snow fall: Slight, moderate, and heavy intensity
  // 77: Snow grains
  // 80, 81, 82: Rain showers: Slight, moderate, and violent
  // 85, 86: Snow showers slight and heavy
  // 95: Thunderstorm: Slight or moderate
  // 96, 99: Thunderstorm with slight and heavy hail
  
  if (code === 0) return <Sun className={`${className} text-yellow-500`} />;
  if (code >= 1 && code <= 3) return <Cloud className={`${className} text-gray-400`} />;
  if (code === 45 || code === 48) return <CloudFog className={`${className} text-gray-400`} />;
  if ((code >= 51 && code <= 57) || code === 80 || code === 81 || code === 82) return <CloudDrizzle className={`${className} text-blue-400`} />;
  if ((code >= 61 && code <= 67) || code === 80 || code === 81 || code === 82) return <CloudRain className={`${className} text-blue-500`} />;
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return <CloudSnow className={`${className} text-blue-200`} />;
  if (code >= 95 && code <= 99) return <CloudLightning className={`${className} text-yellow-600`} />;
  return <Sun className={className} />;
};

export function WeatherForecast({ latitude, longitude }: WeatherForecastProps) {
  const [data, setData] = useState<WeatherResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true);
        const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=5`);
        if (!res.ok) throw new Error('Weather fetch failed');
        const json = await res.json();
        setData(json);
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [latitude, longitude]);

  if (loading) {
    return <div className="animate-pulse bg-app-surface border border-app-border rounded-xl p-4 h-24"></div>;
  }

  if (error || !data || !data.daily) {
    return null;
  }

  return (
    <div className="bg-app-surface border border-app-border rounded-xl p-4 shadow-sm">
      <h3 className="text-xs font-semibold uppercase tracking-widest text-app-text-muted mb-3">Prognoza pogody (5 dni)</h3>
      <div className="flex justify-between items-center overflow-x-auto gap-4 pb-2 snap-x">
        {data.daily.time.map((dateStr, i) => {
           const date = new Date(dateStr);
           const dayName = date.toLocaleDateString('pl-PL', { weekday: 'short' });
           const dayMonth = date.toLocaleDateString('pl-PL', { day: 'numeric', month: 'numeric' });
           
           return (
             <div key={dateStr} className="flex flex-col items-center flex-shrink-0 snap-center min-w-[50px]">
               <div className="text-[10px] text-app-text-muted uppercase font-medium">{dayName}</div>
               <div className="text-[10px] text-app-text-muted mb-1">{dayMonth}</div>
               {getWeatherIcon(data.daily.weather_code[i])}
               <div className="mt-1 flex gap-1.5 text-xs font-bold">
                 <span className="text-app-text">{Math.round(data.daily.temperature_2m_max[i])}°</span>
               </div>
               <div className="text-[10px] text-app-text-muted">
                 {Math.round(data.daily.temperature_2m_min[i])}°
               </div>
             </div>
           );
        })}
      </div>
    </div>
  );
}

```

## src/data/recommendations.ts
```typescript
import { Place, Category } from '../types';

export const routeRecommendations: Partial<Place>[] = [
  {
    name: 'Wiedeń (Austria)',
    description: 'Idealny przystanek na trasie. Warto zobaczyć Pałac Schönbrunn, Katedrę św. Szczepana lub wesołe miasteczko Prater.',
    category: 'Miasteczko',
    status: 'W planie',
    googleMapsUrl: 'https://goo.gl/maps/viqHhYVq3i1u8XZi7',
    latitude: 48.2082,
    longitude: 16.3738
  },
  {
    name: 'Graz (Austria)',
    description: 'Drugie co do wielkości miasto Austrii ze wspaniałym Starym Miastem wpisanym na listę UNESCO i wzgórzem zamkowym Schlossberg.',
    category: 'Miasteczko',
    status: 'W planie',
    googleMapsUrl: 'https://goo.gl/maps/i1H5XZtK8XG8Z1H98',
    latitude: 47.0707,
    longitude: 15.4395
  },
  {
    name: 'Ołomuniec (Czechy)',
    description: 'Historyczne serce Moraw. Przepiękny rynek i Kolumna Trójcy Przenajświętszej to obowiązkowe punkty podczas przejazdu.',
    category: 'Miasteczko',
    status: 'W planie',
    googleMapsUrl: 'https://goo.gl/maps/8XZi7viqHhYVq3i1u',
    latitude: 49.5938,
    longitude: 17.2509
  },
  {
    name: 'Brno (Czechy)',
    description: 'Kolejny świetny przystanek. Warto zobaczyć Zamek Špilberk lub pobliskie jaskinie Morawskiego Krasu.',
    category: 'Atrakcja',
    status: 'W planie',
    googleMapsUrl: 'https://goo.gl/maps/q3i1u8XZi7viqHhYV',
    latitude: 49.1951,
    longitude: 16.6068
  },
  {
    name: 'Jezioro Wörthersee (Austria)',
    description: 'Piękne, ciepłe alpejskie jezioro położone zaraz przy autostradzie na południu Austrii. Idealne na krótką przerwę i kawę z widokiem.',
    category: 'Natura',
    status: 'W planie',
    googleMapsUrl: 'https://goo.gl/maps/8XZi7viqHhYVq3i11',
    latitude: 46.6228,
    longitude: 14.1328
  }
];

export const localRecommendations: Partial<Place>[] = [
  {
    name: 'Wenecja',
    description: 'Klasyk w odległości 45 km. Rejs tramwajem wodnym (vaporetto) na Plac św. Marka i spacer wzdłuż kanałów.',
    category: 'Atrakcja',
    status: 'W planie',
    googleMapsUrl: 'https://goo.gl/maps/1',
    latitude: 45.4408,
    longitude: 12.3155
  },
  {
    name: 'Padwa',
    description: 'Ok. 80 km. Bazylika św. Antoniego i ogromny plac Prato della Valle. Mniej turystów niż w Wenecji, a równie urokliwie.',
    category: 'Miasteczko',
    status: 'W planie',
    googleMapsUrl: 'https://goo.gl/maps/2',
    latitude: 45.4064,
    longitude: 11.8768
  },
  {
    name: 'Werona',
    description: 'Ok. 160 km stąd. Miasto Romeo i Julii – zobacz słynny balkon i rzymski amfiteatr (Arena di Verona).',
    category: 'Miasteczko',
    status: 'W planie',
    googleMapsUrl: 'https://goo.gl/maps/3',
    latitude: 45.4384,
    longitude: 10.9916
  },
  {
    name: 'Jezioro Garda (Sirmione)',
    description: 'Ok. 180 km. Przepiękne widoki, Zamek Scaligerów, urokliwe knajpki. Niedaleko znajduje się również Gardaland (świetne dla dzieci).',
    category: 'Natura',
    status: 'W planie',
    googleMapsUrl: 'https://goo.gl/maps/4',
    latitude: 45.4925,
    longitude: 10.6083
  },
  {
    name: 'Dolomity (np. Cortina d\'Ampezzo)',
    description: 'Ok. 160 km w kierunku północnym. Spektakularne wapienne szczyty – idealne na jednodniową, górską wycieczkę samochodową.',
    category: 'Natura',
    status: 'W planie',
    googleMapsUrl: 'https://goo.gl/maps/5',
    latitude: 46.5405,
    longitude: 12.1357
  },
  {
    name: 'Triest',
    description: 'Ok. 140 km. Zamek Miramare położony na klifie, wspaniałe nadmorskie kawiarnie na Piazza Unità d\'Italia.',
    category: 'Miasteczko',
    status: 'W planie',
    googleMapsUrl: 'https://goo.gl/maps/6',
    latitude: 45.6495,
    longitude: 13.7768
  }
];

```

## src/index.css
```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  
  --color-app-bg: var(--theme-bg);
  --color-app-surface: var(--theme-surface);
  --color-app-primary: var(--theme-primary);
  --color-app-primary-dark: var(--theme-primary-dark);
  --color-app-accent: var(--theme-accent);
  --color-app-text: var(--theme-text);
  --color-app-text-muted: var(--theme-text-muted);
  --color-app-border: var(--theme-border);
  --color-app-muted-bg: var(--theme-muted-bg);
}

@layer base {
  :root {
    --theme-bg: #FDFBF7;
    --theme-surface: #ffffff;
    --theme-primary: #1A365D;
    --theme-primary-dark: #122643;
    --theme-accent: #0ea5e9;
    --theme-text: #111827;
    --theme-text-muted: #6b7280;
    --theme-border: #e5e7eb;
    --theme-muted-bg: #f3f4f6;
  }
  
  html[data-theme="sea"] {
    --theme-bg: #f0f9ff;
    --theme-surface: #ffffff;
    --theme-primary: #0369a1;
    --theme-primary-dark: #075985;
    --theme-accent: #0284c7;
    --theme-text: #0f172a;
    --theme-text-muted: #475569;
    --theme-border: #e0f2fe;
    --theme-muted-bg: #e0f2fe;
  }
  
  html[data-theme="sand"] {
    --theme-bg: #f5f5f4;
    --theme-surface: #ffffff;
    --theme-primary: #57534e;
    --theme-primary-dark: #44403c;
    --theme-accent: #d97706;
    --theme-text: #1c1917;
    --theme-text-muted: #78716c;
    --theme-border: #e7e5e4;
    --theme-muted-bg: #e7e5e4;
  }
  
  html[data-theme="dark"] {
    --theme-bg: #0f172a;
    --theme-surface: #1e293b;
    --theme-primary: #334155;
    --theme-primary-dark: #0f172a;
    --theme-accent: #38bdf8;
    --theme-text: #f8fafc;
    --theme-text-muted: #94a3b8;
    --theme-border: #334155;
    --theme-muted-bg: #334155;
  }
  
  body {
    background-color: var(--theme-bg);
    color: var(--theme-text);
  }
}

.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
```

## src/lib/firebase.ts
```typescript
import { initializeApp } from "firebase/app";
import { getFirestore, enableIndexedDbPersistence } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import firebaseConfig from '../../firebase-applet-config.json';

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

enableIndexedDbPersistence(db).catch((err) => {
  if (err.code == 'failed-precondition') {
    console.warn('Multiple tabs open, offline not working.');
  } else if (err.code == 'unimplemented') {
    console.warn('Browser missing support for offline.');
  }
});

export const auth = getAuth(app);

```

## src/main.tsx
```typescript
import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { registerSW } from 'virtual:pwa-register';

const updateSW = registerSW({
  immediate: true,
  onNeedRefresh() {
    // Kiedy zjawi się nowa wersja z serwera, natychmiast aplikujemy
    // aktualizację z Service Workera.
    updateSW(true);
  },
  onOfflineReady() {
    console.log('Aplikacja gotowa do pracy offline');
  },
});

// Dodatkowo kiedy service worker przejmie kontrolę
// lub nastąpi jego wymiana, przeładuj okno aby pokazać nowe widoki
let refreshing = false;
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!refreshing) {
      refreshing = true;
      window.location.reload();
    }
  });

  // Cykliczne sprawdzanie aktualizacji co minutę,
  // jeśli użytkownik ma otwartą aplikację przez dłuższy czas.
  navigator.serviceWorker.ready.then((registration) => {
    setInterval(() => {
      registration.update();
    }, 60 * 1000);
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

```

## src/pages/AccessScreen.tsx
```typescript
import React, { useState, useEffect } from 'react';
import { useStore } from '../store';
import { MapPin, Phone, KeySquare, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const USER_MAPPING: Record<string, string> = {
  '604417089': 'Robert',
  '509279305': 'MARTA',
  '533381955': 'Karol',
  '513213217': 'Ala / Alicja',
  // Możliwe z +48, chociaż funkcja normalize wyczyści wszystko co nie jest cyfrą.
  '48604417089': 'Robert',
  '48509279305': 'MARTA',
  '48533381955': 'Karol',
  '48513213217': 'Ala / Alicja',
};

const normalizePhone = (phone: string) => phone.replace(/\D/g, '');

export function AccessScreen() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  
  const { setSession, deferredPrompt, clearDeferredPrompt } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const codeParam = params.get('code');
    if (codeParam) {
      setCode(codeParam);
    }
  }, []);

  const handleJoinWorkspace = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanPhone = normalizePhone(phoneNumber);
    let userName = USER_MAPPING[cleanPhone];

    if (!userName) {
      if (cleanPhone.length >= 9) {
        userName = 'Gość (' + cleanPhone.slice(-9) + ')';
      } else {
        setError('Podaj prawidłowy numer telefonu.');
        return;
      }
    }

    const normalizedCode = code.trim().toUpperCase();
    if (!normalizedCode) {
      setError('Podaj kod przestrzeni (np. KOD-RODZINY).');
      return;
    }

    setSession(userName, normalizedCode, cleanPhone); // używamy telefonu jako quasi userId do oznaczania w Firebase
    navigate('/', { replace: true });
  };

  const generateCode = () => {
    const randomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    setCode(randomCode);
  };

  return (
    <div className="min-h-screen bg-app-bg flex flex-col items-center justify-center p-6 relative">
      <div className="w-full max-w-sm bg-app-surface rounded-3xl shadow-sm p-8 border border-app-border overflow-y-auto max-h-[85vh]">
        <div className="flex flex-col items-center mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-amber-400 rounded-2xl rotate-3 flex items-center justify-center shadow-[0_4px_12px_rgba(251,191,36,0.5)] border-2 border-app-surface z-10">
              <span className="text-3xl drop-shadow-sm" role="img" aria-label="banana">🍌</span>
            </div>
            <div>
              <h1 className="text-2xl font-black text-app-text tracking-tight flex items-center">
                AtlasFlow <span className="text-amber-500 ml-1">.</span>
              </h1>
            </div>
          </div>
          <p className="text-sm text-app-text-muted mt-2 text-center font-medium">
            Wspólna przestrzeń planowania
          </p>
        </div>

        <form onSubmit={handleJoinWorkspace} className="space-y-5 animate-in fade-in slide-in-from-bottom-4">
          
          <div>
            <label className="block text-xs font-semibold text-app-text-muted mb-1.5 uppercase tracking-wider">Twój numer telefonu</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Phone className="w-5 h-5 text-gray-400" />
              </div>
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-app-border focus:border-app-primary focus:ring-2 focus:ring-app-primary/20 outline-none transition-all bg-app-muted-bg text-app-text font-medium"
                placeholder="np. 604 417 089"
              />
            </div>
            <p className="text-xs text-app-text-muted mt-2.5 font-medium leading-relaxed">Numer służy jako identyfikator żeby system Cię rozpoznał.</p>
          </div>
          
          <div>
            <label className="block text-xs font-semibold text-app-text-muted mb-1.5 uppercase tracking-wider">Kod przestrzeni (grupy)</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl border border-app-border focus:border-app-accent focus:ring-2 focus:ring-app-accent/20 outline-none transition-all uppercase bg-app-muted-bg text-app-text font-bold tracking-wider"
                placeholder="KOD"
              />
              <button 
                type="button" 
                onClick={generateCode}
                className="px-5 py-3.5 bg-app-muted-bg border border-app-border rounded-xl text-app-text text-sm font-bold hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors shadow-sm"
              >
                Nowy
              </button>
            </div>
          </div>

          {error && <div className="text-sm text-red-600 font-medium text-center bg-red-50 p-2 rounded-lg border border-red-100">{error}</div>}

          <button
            type="submit"
            className="w-full bg-app-primary text-app-surface font-semibold py-3.5 rounded-xl hover:bg-app-primary-dark transition-colors mt-2 shadow-sm"
          >
            Wejdź do przestrzeni
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-app-border space-y-4">
          <h3 className="text-sm font-semibold text-app-text-muted uppercase tracking-wider text-center">Jak zainstalować aplikację?</h3>
          <div className="space-y-3">
            <div className="bg-app-muted-bg p-3.5 rounded-xl border border-app-border">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">📱</span>
                <p className="text-sm font-semibold text-app-text">Zainstaluj na urządzeniu</p>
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
                  className="w-full bg-app-accent text-app-surface py-3 rounded-xl font-bold shadow-sm mb-2"
                >
                  Kliknij by Zainstalować
                </button>
              ) : (
                <p className="text-xs text-app-text-muted leading-relaxed">
                  Zawsze możesz zainstalować aplikację prosto z menu przeglądarki: <br/><br/>
                  • <strong>Android</strong>: W menu przeglądarki (⋮) wybierz "Zainstaluj aplikację" lub "Dodaj do ekranu głównego".<br/>
                  • <strong>iPhone / Safari</strong>: Przycisk udostępniania (kwadrat ze strzałką) i "Do ekranu początkowego".
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-0 right-0 px-8 text-center text-xs font-medium text-app-text-muted opacity-80">
        Po wpisaniu numeru przypisanego do członka rodziny zostaniesz natychmiast zalogowany.
      </div>
    </div>
  );
}


```

## src/pages/ActivityScreen.tsx
```typescript
import React, { useEffect } from 'react';
import { useStore } from '../store';
import { ArrowLeft, Activity, MapPin, CheckCircle, FileText, Calendar, Map } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ActivityScreen() {
  const { activityLogs, accessCode, updatePresence } = useStore();

  useEffect(() => {
    updatePresence({ currentScreen: '/activity' });
  }, []);

  const getIcon = (type: string) => {
    switch(type) {
      case 'place': return <MapPin className="w-4 h-4 text-app-accent" />;
      case 'vote': return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'note': return <FileText className="w-4 h-4 text-blue-500" />;
      case 'dayPlan': return <Calendar className="w-4 h-4 text-indigo-500" />;
      case 'trip': return <Map className="w-4 h-4 text-amber-500" />;
      default: return <Activity className="w-4 h-4 text-app-text-muted" />;
    }
  };

  const getActionText = (action: string) => {
    switch (action) {
      case 'place_added': return 'dodał(a) miejsce';
      case 'place_updated': return 'zaktualizował(a) miejsce';
      case 'place_deleted': return 'usunął/usunęła miejsce';
      case 'note_added': return 'dodał(a) notatkę do';
      case 'vote_added': return 'zagłosował(a) na';
      case 'day_plan_created': return 'utworzył(a) dzień planu';
      case 'day_plan_updated': return 'zaktualizował(a) dzień planu';
      case 'day_plan_deleted': return 'usunął/usunęła dzień planu';
      case 'trip_created': return 'utworzył(a) trasę';
      case 'trip_updated': return 'zaktualizował(a) trasę';
      default: return action;
    }
  };

const logs = activityLogs || [];
  return (
    <div className="flex flex-col min-h-screen bg-app-bg pb-24">
      <header className="flex items-center gap-3 p-4 bg-app-surface border-b border-app-border sticky top-0 z-10 shadow-sm">
        <Link to="/dashboard" className="p-2 -ml-2 rounded-full hover:bg-app-muted-bg text-app-text transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-lg font-semibold text-app-text">Ostatnia aktywność</h1>
          <p className="text-[10px] text-app-text-muted">Przestrzeń: {accessCode}</p>
        </div>
      </header>

      <div className="p-4 md:p-6 max-w-2xl w-full mx-auto">
        {logs.length === 0 ? (
          <div className="text-center py-12 bg-app-surface rounded-2xl border border-app-border">
            <Activity className="w-10 h-10 mx-auto text-app-text-muted opacity-30 mb-3" />
            <p className="text-app-text-muted">Brak zapisanej aktywności w przestrzeni.</p>
          </div>
        ) : (
          <div className="space-y-4 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-app-border before:to-transparent">
            {logs.map((log) => (
              <div key={log.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-app-bg bg-app-surface shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm relative z-10">
                  {getIcon(log.entityType)}
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-app-border bg-app-surface shadow-sm">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-app-text text-sm">{log.actorName}</span>
                    <span className="text-[10px] text-app-text-muted">{new Date(log.createdAt).toLocaleDateString()} {new Date(log.createdAt).toLocaleTimeString([], { hour:'2-digit', minute:'2-digit'})}</span>
                  </div>
                  <div className="text-sm text-app-text-muted">
                    {getActionText(log.actionType)}: <span className="font-medium text-app-text">{log.entityLabel}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

```

## src/pages/AddPlace.tsx
```typescript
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

```

## src/pages/CalendarScreen.tsx
```typescript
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

```

## src/pages/ChatScreen.tsx
```typescript
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useStore, showToast } from '../store';
import { Send, ArrowLeft, Users, Plus, Lock, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ChatScreen() {
  const { messages, chatGroups, addChatGroup, sendMessage, userName, accessCode, presence, updatePresence, places, votes, notes } = useStore();
  const [text, setText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [activeGroupId, setActiveGroupId] = useState<string | null>(null); // null = global
  const [showNewGroup, setShowNewGroup] = useState(false);
  const [newGroupName, setNewGroupName] = useState('');
  const [newGroupMembers, setNewGroupMembers] = useState<string[]>([]);
  
  const endRef = useRef<HTMLDivElement>(null);

  // Extract all unique users across the app to form the "4 persons" (or all persons)
  const allKnownUsers = useMemo(() => {
    const names = new Set<string>();
    if (userName) names.add(userName);
    presence?.forEach(p => names.add(p.displayName));
    messages?.forEach(m => names.add(m.authorName));
    places?.forEach(p => names.add(p.createdBy));
    votes?.forEach(v => names.add(v.voterName));
    notes?.forEach(n => names.add(n.authorName));
    return Array.from(names).filter(n => !!n);
  }, [userName, presence, messages, places, votes, notes]);

  // Ensure we display at least the user themselves
  const displayUsers = allKnownUsers.length > 0 ? allKnownUsers : (userName ? [userName] : ['Ty']);

  const myGroups = (chatGroups || []).filter(g => g.members.includes(userName || 'Anonim'));

  const activeMessages = (messages || [])
    .filter(m => (activeGroupId === null ? !m.groupId : m.groupId === activeGroupId))
    .sort((a, b) => a.createdAt - b.createdAt);
  
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeMessages.length, activeGroupId]);

  // typing indicator logic
  useEffect(() => {
    if (text.length > 0) {
      updatePresence({ isTypingChat: true });
      const timer = setTimeout(() => {
        updatePresence({ isTypingChat: false });
      }, 3000);
      return () => clearTimeout(timer);
    } else {
      updatePresence({ isTypingChat: false });
    }
  }, [text]);

  const handleSend = async () => {
    const trimmed = text.trim();
    if (!trimmed) {
      showToast('Wpisz treść wiadomości.', 'error');
      return;
    }
    
    setIsSending(true);
    try {
      await sendMessage({
        workspaceId: accessCode!,
        authorName: userName || 'Anonim',
        text: trimmed,
        groupId: activeGroupId || undefined
      });
      setText('');
      updatePresence({ isTypingChat: false });
    } catch (e) {
      // Offline writes are natively supported
    } finally {
      setIsSending(false);
    }
  };

  const handleCreateGroup = async () => {
    if (!newGroupName.trim()) {
      showToast('Podaj nazwę grupy', 'error');
      return;
    }
    const finalMembers = [...new Set([...newGroupMembers, userName || 'Anonim'])];
    if (customMemberName.trim() && !finalMembers.includes(customMemberName.trim())) {
      finalMembers.push(customMemberName.trim());
    }
    const group = {
      id: crypto.randomUUID(),
      workspaceId: accessCode!,
      name: newGroupName.trim(),
      members: finalMembers,
      createdAt: Date.now()
    };
    await addChatGroup(group);
    setShowNewGroup(false);
    setNewGroupName('');
    setNewGroupMembers([]);
    setCustomMemberName('');
    setActiveGroupId(group.id);
  };

  const [customMemberName, setCustomMemberName] = useState('');

  const handleAddCustomMember = () => {
    const trimmed = customMemberName.trim();
    if (trimmed && !newGroupMembers.includes(trimmed)) {
      setNewGroupMembers([...newGroupMembers, trimmed]);
      setCustomMemberName('');
    }
  };

  const activeTyping = (presence || []).filter(p => p.isTypingChat && p.displayName !== userName);

  return (
    <div className="flex flex-col h-screen bg-app-bg pb-20 md:pb-0">
      <header className="flex flex-col p-4 bg-app-surface border-b border-app-border sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Link to="/dashboard" className="p-2 -ml-2 rounded-full hover:bg-app-muted-bg text-app-text transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-lg font-semibold text-app-text">Czat</h1>
            <p className="text-[10px] text-app-text-muted">Przestrzeń: {accessCode}</p>
          </div>
        </div>

        {/* Groups Navigation */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          <button 
            onClick={() => setActiveGroupId(null)}
            className={`flex items-center gap-1.5 whitespace-nowrap px-4 py-2 rounded-xl text-sm font-semibold transition-colors border ${activeGroupId === null ? 'bg-app-primary text-app-surface border-app-primary' : 'bg-app-surface text-app-text-muted border-app-border hover:bg-app-muted-bg'}`}
          >
            <Globe className="w-4 h-4" /> Wszyscy
          </button>
          
          {myGroups.map(g => (
            <button 
              key={g.id}
              onClick={() => setActiveGroupId(g.id)}
              className={`flex items-center gap-1.5 whitespace-nowrap px-4 py-2 rounded-xl text-sm font-semibold transition-colors border ${activeGroupId === g.id ? 'bg-amber-500 text-white border-amber-500' : 'bg-app-surface text-amber-500/80 border-app-border hover:bg-app-muted-bg'}`}
            >
              <Lock className="w-3.5 h-3.5" /> {g.name}
            </button>
          ))}

          <button 
            onClick={() => setShowNewGroup(true)}
            className="flex items-center gap-1.5 whitespace-nowrap px-4 py-2 rounded-xl text-sm font-semibold transition-colors border border-dashed border-app-border text-app-text-muted hover:bg-app-muted-bg hover:text-app-text"
          >
            <Plus className="w-4 h-4" /> Nowa grupa
          </button>
        </div>
      </header>

      {/* Participants Banner */}
      {activeGroupId === null && (
        <div className="bg-app-muted-bg px-4 py-2 text-xs flex items-center justify-between border-b border-app-border">
          <span className="font-semibold text-app-text-muted flex items-center gap-1"><Users className="w-3.5 h-3.5"/> Osoby w przestrzeni:</span>
          <div className="flex gap-2">
            {displayUsers.map(u => (
              <span key={u} className="bg-app-surface border border-app-border px-2 py-0.5 rounded-full text-[10px] text-app-text font-medium">{u}</span>
            ))}
          </div>
        </div>
      )}
      
      {activeGroupId !== null && (
        <div className="bg-amber-50/50 dark:bg-amber-900/10 px-4 py-2 text-xs flex flex-col gap-1 border-b border-app-border">
          <span className="font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1"><Lock className="w-3.5 h-3.5"/> Prywatna grupa niezależna</span>
          <span className="text-[10px] text-app-text-muted">Członkowie: {chatGroups.find(g => g.id === activeGroupId)?.members.join(', ')}</span>
        </div>
      )}

      {showNewGroup && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-app-surface rounded-2xl p-6 w-full max-w-sm">
            <h2 className="text-xl font-bold mb-4">Nowa prywatna grupa</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-app-text-muted mb-1 uppercase tracking-widest">Nazwa grupy</label>
                <input 
                  type="text" 
                  value={newGroupName}
                  onChange={(e) => setNewGroupName(e.target.value)}
                  className="w-full bg-app-bg border border-app-border rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                  placeholder="np. Niespodzianka dla taty"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-app-text-muted mb-2 uppercase tracking-widest">Wybierz z obecnych</label>
                <div className="space-y-2 max-h-40 overflow-y-auto mb-4">
                  {displayUsers.filter(u => u !== userName).map(u => (
                    <label key={u} className="flex items-center gap-2 p-2 rounded-lg border border-app-border hover:bg-app-muted-bg cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={newGroupMembers.includes(u)}
                        onChange={(e) => {
                          if (e.target.checked) setNewGroupMembers([...newGroupMembers, u]);
                          else setNewGroupMembers(newGroupMembers.filter(m => m !== u));
                        }}
                        className="rounded border-gray-300 text-amber-500 focus:ring-amber-500"
                      />
                      <span className="text-sm font-medium">{u}</span>
                    </label>
                  ))}
                  {displayUsers.filter(u => u !== userName).length === 0 && (
                     <p className="text-xs text-app-text-muted">Nikt jeszcze nie dołączył do tej przestrzeni.</p>
                  )}
                </div>

                <label className="block text-xs font-semibold text-app-text-muted mb-2 uppercase tracking-widest">Lub dodaj kogoś, kogo tu nie ma</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customMemberName}
                    onChange={e => setCustomMemberName(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleAddCustomMember()}
                    placeholder="Wpisz imię i wciśnij Enter"
                    className="flex-1 bg-app-bg border border-app-border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                  <button onClick={handleAddCustomMember} className="px-4 py-2 bg-app-muted-bg text-app-text rounded-xl text-sm font-semibold hover:bg-app-border">Dodaj</button>
                </div>
                {newGroupMembers.filter(m => !displayUsers.includes(m)).length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {newGroupMembers.filter(m => !displayUsers.includes(m)).map(m => (
                      <span key={m} className="px-2 py-1 bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400 rounded-md text-xs font-semibold flex items-center gap-1">
                        {m}
                        <button onClick={() => setNewGroupMembers(newGroupMembers.filter(x => x !== m))} className="text-amber-600 hover:text-amber-800 ml-1">×</button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div className="pt-4 flex gap-3">
                <button onClick={() => setShowNewGroup(false)} className="flex-1 py-2 text-sm font-semibold rounded-xl text-app-text-muted bg-app-muted-bg hover:bg-app-border">Anuluj</button>
                <button onClick={handleCreateGroup} className="flex-1 py-2 text-sm font-bold rounded-xl text-white bg-amber-500 hover:bg-amber-600 shadow-sm">Utwórz</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {activeMessages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-app-text-muted">
            <p className="font-semibold text-app-text">Brak wiadomości.</p>
            <p className="text-xs mt-1 text-center max-w-xs">{activeGroupId ? 'Napisz pierwszą wiadomość. Tylko wybrani członkowie zobaczą ten czat, nawet bez dostępu do WiFi!' : 'Napisz pierwszą wiadomość do wszystkich w przestrzeni.'}</p>
          </div>
        ) : (
          activeMessages.map(msg => {
            const isMe = msg.authorName === userName;
            return (
              <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                <span className="text-[10px] text-app-text-muted ml-1 mr-1 mb-1">{msg.authorName}</span>
                <div className={`px-4 py-2 rounded-2xl max-w-[85%] break-words shadow-sm ${isMe ? (activeGroupId ? 'bg-amber-500 text-white rounded-br-sm' : 'bg-app-primary text-app-surface rounded-br-sm') : 'bg-app-surface border border-app-border text-app-text rounded-bl-sm'}`}>
                  {msg.text}
                </div>
                <span className="text-[9px] text-app-text-muted mt-1 opacity-70">
                  {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            );
          })
        )}
        <div ref={endRef} />
      </div>

      <div className="p-3 bg-app-surface border-t border-app-border fixed bottom-[90px] md:bottom-0 left-0 right-0 md:absolute max-w-7xl mx-auto shadow-[0_-4px_10px_rgba(0,0,0,0.02)]">
        {activeTyping.length > 0 && (
          <div className="text-[10px] text-app-text-muted mb-2 italic animate-pulse">
            {activeTyping.map(p => p.displayName).join(', ')} pisze...
          </div>
        )}
        <div className="flex items-center gap-2">
          <input 
            type="text" 
            value={text}
            onChange={e => setText(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') handleSend(); }}
            placeholder={activeGroupId ? "Prywatna wiadomość..." : "Napisz do wszystkich..."}
            className={`flex-1 bg-app-muted-bg border text-app-text rounded-full px-4 py-3 text-sm focus:outline-none focus:ring-1 ${activeGroupId ? 'border-amber-200 focus:ring-amber-500' : 'border-app-border focus:ring-app-primary'}`}
          />
          <button 
            onClick={handleSend}
            disabled={isSending || !text.trim()}
            className={`p-3 text-white rounded-full shadow-sm transition-colors flex-shrink-0 disabled:opacity-50 ${activeGroupId ? 'bg-amber-500 hover:bg-amber-600' : 'bg-app-primary hover:bg-app-primary-dark'}`}
          >
            {isSending ? (
              <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <Send className="w-5 h-5 -ml-0.5 mt-0.5" />
            )}
          </button>
        </div>
      </div>
      
      <div className="h-20 shrink-0 md:hidden"></div>
    </div>
  );
}

```

## src/pages/Dashboard.tsx
```typescript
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

```

## src/pages/GalleryScreen.tsx
```typescript
import React, { useRef, useState } from 'react';
import { useStore, showToast } from '../store';
import { Camera, Share2, ArrowLeft, Image as ImageIcon, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export function GalleryScreen() {
  const { photos, addPhoto, deletePhoto, userName, accessCode } = useStore();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const resizeImage = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          const MAX_SIZE = 1200;

          if (width > height) {
            if (width > MAX_SIZE) {
              height *= MAX_SIZE / width;
              width = MAX_SIZE;
            }
          } else {
            if (height > MAX_SIZE) {
              width *= MAX_SIZE / height;
              height = MAX_SIZE;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.7)); // 0.7 quality to save space
        };
        img.onerror = reject;
        img.src = e.target?.result as string;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsProcessing(true);
    try {
      showToast('Przetwarzanie zdjęcia...', 'info');
      const dataUrl = await resizeImage(file);
      await addPhoto({
        id: crypto.randomUUID(),
        workspaceId: accessCode!,
        authorName: userName || 'Anonim',
        dataUrl,
        createdAt: Date.now()
      });
      showToast('Zdjęcie dodane do galerii!', 'success');
    } catch (err) {
      console.error(err);
      showToast('Nie udało się dodać zdjęcia.', 'error');
    } finally {
      setIsProcessing(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const dataUrlToFile = async (dataUrl: string, filename: string): Promise<File> => {
    const res = await fetch(dataUrl);
    const blob = await res.blob();
    return new File([blob], filename, { type: 'image/jpeg' });
  };

  const handleShare = async (photo: any) => {
    try {
      const file = await dataUrlToFile(photo.dataUrl, 'trasa-zdjecie.jpg');
      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: 'Zobacz nasze zdjęcie z trasy!',
          text: 'Zrobione w aplikacji AtlasFlow!',
          files: [file],
        });
      } else {
        // Fallback or error
        showToast('System nie wspiera bezpośredniego udostępniania plików lub musisz to zrobić z telefonu mobilnego.', 'error');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const sortedPhotos = [...(photos || [])].sort((a, b) => b.createdAt - a.createdAt);

  return (
    <div className="flex flex-col h-screen bg-app-bg">
      <header className="flex items-center justify-between p-4 bg-app-surface border-b border-app-border sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-3">
          <Link to="/dashboard" className="p-2 -ml-2 rounded-full hover:bg-app-muted-bg text-app-text transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-lg font-semibold text-app-text flex items-center gap-2">
            <ImageIcon className="w-5 h-5" /> Galeria / Zdjęcia z trasy
          </h1>
        </div>
      </header>

      <div className="p-4 flex-1 overflow-y-auto w-full max-w-5xl mx-auto space-y-6 pb-24">
        
        <div className="bg-app-surface rounded-2xl p-6 border border-app-border shadow-sm text-center">
          <p className="text-app-text-muted mb-4 text-sm font-medium">Zrób zdjęcie (zapisze się też w Twojej rolce w telefonie) prosto do wspólnej aplikacji!</p>
          
          <input 
            type="file" 
            accept="image/*" 
            capture="environment"
            ref={fileInputRef}
            className="hidden"
            onChange={handleFileChange}
          />
          
          <button 
            onClick={() => fileInputRef.current?.click()}
            disabled={isProcessing}
            className="w-full sm:w-auto mx-auto bg-app-primary text-app-surface px-6 py-3 rounded-xl font-bold shadow-sm flex items-center justify-center gap-2 hover:bg-app-primary-dark transition-colors disabled:opacity-50"
          >
            {isProcessing ? (
               <><span className="animate-spin w-5 h-5 border-2 border-white/30 border-t-white rounded-full"></span> Przetwarzanie...</>
            ) : (
               <><Camera className="w-5 h-5" /> Zrób / Dodaj zdjęcie</>
            )}
          </button>
        </div>

        {sortedPhotos.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-app-text-muted">
            <ImageIcon className="w-12 h-12 mb-3 opacity-20" />
            <p className="font-semibold text-app-text">Brak zdjęć w Galerii.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {sortedPhotos.map(photo => (
              <div key={photo.id} className="bg-app-surface rounded-2xl border border-app-border overflow-hidden shadow-sm flex flex-col group">
                <div className="w-full aspect-[4/3] bg-app-muted-bg relative">
                  <img src={photo.dataUrl} className="w-full h-full object-cover" alt="Zdjęcie z aplikacji" />
                  {photo.authorName === userName && (
                    <button 
                      onClick={() => deletePhoto(photo.id)}
                      className="absolute top-2 right-2 bg-black/50 hover:bg-red-500 text-white p-2 rounded-full backdrop-blur-md transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <div className="p-4 flex flex-col items-start gap-3">
                  <div className="flex justify-between w-full items-center">
                    <span className="text-sm font-semibold text-app-text">Od: {photo.authorName}</span>
                    <span className="text-[10px] text-app-text-muted">{new Date(photo.createdAt).toLocaleDateString()}</span>
                  </div>
                  <button 
                    onClick={() => handleShare(photo)}
                    className="w-full bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400 py-2 rounded-xl font-bold text-sm tracking-wide transition-colors flex items-center justify-center gap-2"
                  >
                    <Share2 className="w-4 h-4" /> Wyślij FB / WhatsApp
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

```

## src/pages/HelpScreen.tsx
```typescript
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Users, MapPin, ThumbsUp, Smartphone, WifiOff } from 'lucide-react';

export function HelpScreen() {
  const navigate = useNavigate();

  return (
    <div className="pb-24 bg-app-bg min-h-screen">
      <div className="bg-app-surface border-b border-app-border pt-12 pb-4 px-6 sticky top-0 z-30 flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="w-10 h-10 bg-app-muted-bg rounded-full flex items-center justify-center text-app-text">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-2xl font-bold text-app-text tracking-tight">Pomoc</h1>
      </div>

      <div className="px-6 py-6 space-y-6 max-w-2xl mx-auto">
        
        <div className="bg-app-surface border border-app-border rounded-xl p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
               <Users className="w-4 h-4" />
            </div>
            <h2 className="font-semibold text-app-text">Jak zacząć</h2>
          </div>
          <ul className="text-sm text-app-text-muted space-y-2 list-disc pl-5">
            <li>Utwórz wspólną przestrzeń.</li>
            <li>Skopiuj kod przestrzeni.</li>
            <li>Wyślij kod rodzinie.</li>
            <li>Każda osoba wpisuje swoje imię i ten sam kod.</li>
          </ul>
        </div>

        <div className="bg-app-surface border border-app-border rounded-xl p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
               <Users className="w-4 h-4" />
            </div>
            <h2 className="font-semibold text-app-text">Gdzie są notatki i komentarze?</h2>
          </div>
          <ul className="text-sm text-app-text-muted space-y-2 list-disc pl-5">
            <li>Komentarze nie są wymieszane. Są przypisane <b>do konkretnego miejsca</b>.</li>
            <li>Wejdź w "Miejsca" i kliknij na dowolne z nich, by wejść w jego szczegóły.</li>
            <li>Sekcję komentarzy ("Notatki i komentarze") znajdziesz <b>na samym dole widoku tego miejsca</b>. Po wpisaniu komentarza inni od razu go zobaczą.</li>
          </ul>
        </div>

        <div className="bg-app-surface border border-app-border rounded-xl p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
               <MapPin className="w-4 h-4" />
            </div>
            <h2 className="font-semibold text-app-text">Jak dodać miejsce</h2>
          </div>
          <ul className="text-sm text-app-text-muted space-y-2 list-disc pl-5">
            <li>Wejdź w "Dodaj".</li>
            <li>Wpisz nazwę miejsca.</li>
            <li>Kliknij "Znajdź na mapie".</li>
            <li>Wybierz wynik.</li>
            <li>Zapisz miejsce.</li>
          </ul>
        </div>

        <div className="bg-app-surface border border-app-border rounded-xl p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-500">
               <ThumbsUp className="w-4 h-4" />
            </div>
            <h2 className="font-semibold text-app-text">Jak głosować</h2>
          </div>
          <ul className="text-sm text-app-text-muted space-y-2 list-disc pl-5">
            <li>Otwórz szczegóły miejsca.</li>
            <li>Wybierz: Chcę / Może być / Odpuśćmy.</li>
            <li>Ranking zaktualizuje się automatycznie.</li>
          </ul>
        </div>

        <div className="bg-app-surface border border-app-border rounded-xl p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-orange-500/10 flex items-center justify-center text-orange-500">
               <Smartphone className="w-4 h-4" />
            </div>
            <h2 className="font-semibold text-app-text">Jak dodać aplikację do telefonu</h2>
          </div>
          <div className="space-y-4">
            <div>
              <h3 className="text-xs font-semibold uppercase text-app-text mb-1">Android:</h3>
              <ul className="text-sm text-app-text-muted space-y-1 list-disc pl-5">
                <li>Otwórz aplikację w Chrome.</li>
                <li>Kliknij menu przeglądarki (trzy kropki).</li>
                <li>Wybierz "Zainstaluj aplikację" albo "Dodaj do ekranu głównego".</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase text-app-text mb-1">iPhone / iPad:</h3>
              <ul className="text-sm text-app-text-muted space-y-1 list-disc pl-5">
                <li>Otwórz aplikację w Safari.</li>
                <li>Kliknij przycisk udostępniania (kwadrat ze strzałką).</li>
                <li>Wybierz "Dodaj do ekranu początkowego".</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-app-surface border border-app-border rounded-xl p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-gray-500/10 flex items-center justify-center text-app-text-muted">
               <WifiOff className="w-4 h-4" />
            </div>
            <h2 className="font-semibold text-app-text">Co działa offline</h2>
          </div>
          <ul className="text-sm text-app-text-muted space-y-2 list-disc pl-5">
            <li>wcześniej zapisane dane mogą być widoczne,</li>
            <li>mapa może nie pobrać kafelków bez internetu,</li>
            <li>pełna synchronizacja wymaga internetu.</li>
          </ul>
        </div>

      </div>
    </div>
  );
}

```

## src/pages/MapScreen.tsx
```typescript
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

```

## src/pages/NotesScreen.tsx
```typescript
import React, { useState } from 'react';
import { useStore } from '../store';
import { Trash2, MessageSquare, PlusCircle } from 'lucide-react';

export function NotesScreen() {
  const { notes, userName, addNote, deleteNote } = useStore();
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const generalNotes = [...notes.filter(n => !n.placeId || n.placeId === 'general')].sort((a, b) => b.createdAt - a.createdAt);

  const handleAdd = async () => {
    const trimmed = text.trim();
    if (!trimmed) {
      setError('Wpisz treść notatki.');
      return;
    }
    setError('');
    setIsSaving(true);
    try {
      await addNote({
        id: Math.random().toString(36).substr(2, 9),
        placeId: 'general',
        authorName: userName || 'Anonim',
        text: trimmed,
        createdAt: Date.now()
      });
      setText('');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteNote = async (id: string) => {
    if(window.confirm('Usunąć notatkę?')) {
      setDeletingId(id);
      try {
        await deleteNote(id);
      } finally {
        setDeletingId(null);
      }
    }
  };

  return (
    <div className="pb-24 pt-6 px-4 md:px-6 bg-app-bg min-h-screen">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-semibold text-app-text mb-6">Notatki ogólne</h1>
        
        <div className="bg-app-surface p-6 rounded-2xl shadow-sm border border-app-border mb-6">
          <label className="block text-xs uppercase tracking-widest font-semibold text-app-text-muted mb-3">Dodaj nową notatkę</label>
          <textarea
            value={text}
            onChange={(e) => { setText(e.target.value); setError(''); }}
            placeholder="O czym warto pamiętać przed wyjazdem? Co spakować?"
            className="w-full bg-app-muted-bg border border-app-border text-app-text text-sm rounded-xl p-3 min-h-[100px] focus:outline-none focus:ring-1 focus:ring-app-accent resize-none mb-3"
          />
          {error && <p className="text-xs text-red-500 font-medium px-1 mb-2">{error}</p>}
          <button
            onClick={handleAdd}
            disabled={isSaving}
            className="w-full flex items-center justify-center gap-2 bg-app-primary text-app-surface text-sm font-medium py-3 rounded-xl hover:bg-app-primary-dark transition-colors shadow-sm disabled:opacity-70"
          >
            {isSaving ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Zapisywanie...
              </>
            ) : (
              <>
                <PlusCircle className="w-4 h-4" /> Zapisz notatkę
              </>
            )}
          </button>
        </div>

        <div className="space-y-4">
          <h2 className="text-sm uppercase tracking-widest font-semibold text-app-text-muted mb-2">Wpisy</h2>
          {generalNotes.length === 0 ? (
            <div className="text-center py-10 bg-app-surface rounded-2xl border border-dashed border-app-border shadow-sm">
              <MessageSquare className="w-10 h-10 text-app-text-muted opacity-20 mx-auto mb-3" />
              <p className="font-medium text-app-text mb-1">Brak ogólnych notatek</p>
              <p className="text-sm text-app-text-muted">Tutaj zamieszczaj uwagi niezwiązane z konkretnym miejscem.</p>
            </div>
          ) : (
            generalNotes.map(note => (
              <div key={note.id} className="bg-app-surface border border-app-border rounded-2xl p-5 relative group shadow-sm transition-shadow hover:shadow-md">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-semibold text-app-text">{note.authorName}</span>
                  <span className="text-xs text-app-text-muted">
                    {new Date(note.createdAt).toLocaleString('pl-PL', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <p className="text-app-text-muted whitespace-pre-wrap break-words text-sm leading-relaxed">{note.text}</p>
                
                <button
                  onClick={() => handleDeleteNote(note.id)}
                  disabled={deletingId === note.id}
                  className="absolute top-4 right-4 p-2 bg-red-50 text-red-500 hover:bg-red-100 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity border border-red-100 shadow-sm md:flex hidden disabled:opacity-50"
                  title="Usuń notatkę"
                >
                  {deletingId === note.id ? '...' : <Trash2 className="w-4 h-4" />}
                </button>
                <button 
                  onClick={() => handleDeleteNote(note.id)}
                  disabled={deletingId === note.id}
                  className="mt-3 text-[11px] text-red-500 font-medium md:hidden disabled:opacity-50"
                >
                  {deletingId === note.id ? 'Usuwanie...' : 'Usuń'}
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

```

## src/pages/PlaceDetails.tsx
```typescript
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

```

## src/pages/PlacesList.tsx
```typescript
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

```

## src/pages/PlanScreen.tsx
```typescript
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

```

## src/pages/RankingScreen.tsx
```typescript
import { Link } from 'react-router-dom';
import { useStore } from '../store';
import { ChevronLeft, Star } from 'lucide-react';
import { Place } from '../types';

export function RankingScreen() {
  const { places, votes, activeCollectionId } = useStore();
  
  const collectionPlaces = places.filter(p => p.collectionId === activeCollectionId || (!p.collectionId && activeCollectionId === 'seed-collection'));
  
  const getScore = (placeId: string) => {
    return votes.filter(v => v.placeId === placeId).reduce((acc, vote) => {
      if (vote.vote === 'Chcę') return acc + 2;
      if (vote.vote === 'Może być') return acc + 1;
      if (vote.vote === 'Odpuśćmy') return acc - 1;
      return acc;
    }, 0);
  };

  const rankedPlaces = collectionPlaces
    .map(p => ({ ...p, score: getScore(p.id), voteCount: votes.filter(v => v.placeId === p.id).length }))
    .sort((a, b) => b.score - a.score);

  const getBadge = (score: number) => {
    if (score >= 3) return <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider dark:bg-green-900/30 dark:text-green-400">Pewniak</span>;
    if (score > 0) return <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider dark:bg-amber-900/30 dark:text-amber-400">Może</span>;
    return <span className="bg-red-100 text-red-800 px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider dark:bg-red-900/30 dark:text-red-400">Raczej nie</span>;
  };

  return (
    <div className="pb-24 pt-6 px-4 md:px-6 bg-app-bg min-h-screen">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <Link to="/" className="w-10 h-10 bg-app-surface shadow-sm border border-app-border rounded-full flex items-center justify-center hover:bg-app-muted-bg transition-colors">
            <ChevronLeft className="w-5 h-5 text-app-text" />
          </Link>
          <h1 className="text-2xl font-semibold text-app-text">Ranking miejsc</h1>
        </div>

        <div className="space-y-3">
          {rankedPlaces.map((place, index) => (
            <Link key={place.id} to={`/places/${place.id}`} className="bg-app-surface p-4 rounded-2xl shadow-sm border border-app-border flex items-center justify-between hover:border-app-accent hover:shadow-md transition-all">
              <div className="flex gap-4 items-center">
                <div className="w-8 flex justify-center">
                   {index < 3 ? (
                     <Star className={`w-6 h-6 ${index === 0 ? 'text-yellow-500 fill-yellow-500' : index === 1 ? 'text-gray-400 fill-gray-400' : 'text-amber-700 fill-amber-700'}`} />
                   ) : (
                     <span className="font-bold text-app-text-muted text-lg">{index + 1}</span>
                   )}
                </div>
                <div>
                  <h3 className="font-medium text-app-text">{place.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-app-text-muted">{place.voteCount} {place.voteCount === 1 ? 'głos' : 'głosów'}</span>
                    {place.voteCount > 0 && getBadge(place.score)}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1 bg-app-muted-bg text-app-text px-3 py-1.5 rounded-full font-bold text-sm border border-app-border">
                {place.score > 0 ? `+${place.score}` : place.score} <span className="text-[10px] text-app-text-muted opacity-80 uppercase ml-0.5 mt-0.5">pt</span>
              </div>
            </Link>
          ))}
          {rankedPlaces.length === 0 && (
            <div className="text-center p-8 bg-app-surface rounded-2xl border border-app-border shadow-sm">
              <p className="text-app-text-muted font-medium">Brak miejsc do rankingu.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

```

## src/pages/SettingsScreen.tsx
```typescript
import React, { useState } from 'react';
import { useStore } from '../store';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Download, Upload, LogOut, Check, AlertTriangle, Monitor, HelpCircle } from 'lucide-react';
import { Theme } from '../types';

export function SettingsScreen() {
  const navigate = useNavigate();
  const { userName, activeCollectionId, collections, updateCollection, theme, setTheme, exportData, importData, clearSession, resetLocalData } = useStore();
  const activeCollection = collections.find(c => c.id === activeCollectionId) || collections[0];

  const [message, setMessage] = useState('');

  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(exportData());
    const ele = document.createElement('a');
    ele.setAttribute("href", dataStr);
    ele.setAttribute("download", "atlasflow_eksport.json");
    document.body.appendChild(ele);
    ele.click();
    ele.remove();
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const success = importData(event.target?.result as string);
        if (success) {
          setMessage('Pomyślnie zaimportowano dane.');
        } else {
          setMessage('Błąd importu. Zły format pliku.');
        }
      };
      reader.readAsText(e.target.files[0]);
    }
  };

  const handleReset = () => {
    if (window.confirm("Czy na pewno chcesz zresetować wszystkie dane lokalne powracając do wersji demonstracyjnej? Usuwa to wszystkie Twoje miejsca!")) {
      resetLocalData();
      setMessage('Dane zostały zresetowane.');
    }
  };

  const handleLogout = () => {
    clearSession();
    navigate('/access');
  };

  return (
    <div className="pb-24 pt-6 px-6 bg-app-bg min-h-screen">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate(-1)} className="w-10 h-10 bg-app-surface shadow-sm border border-app-border rounded-full flex items-center justify-center text-app-text">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h1 className="text-2xl font-semibold text-app-text">Ustawienia</h1>
      </div>

      <div className="space-y-6 max-w-2xl mx-auto">
        
        {/* Wygląd */}
        <section className="bg-app-surface p-5 rounded-2xl shadow-sm border border-app-border">
          <h2 className="text-sm font-semibold text-app-text-muted mb-4 uppercase tracking-wider">Wygląd aplikacji</h2>
          <div className="grid grid-cols-2 gap-3">
            {(['atlas', 'sea', 'sand', 'dark'] as Theme[]).map(t => (
              <button 
                key={t}
                onClick={() => setTheme(t)}
                className={`py-3 px-4 rounded-xl border text-sm font-medium flex justify-between items-center transition-colors ${theme === t ? 'border-app-accent bg-app-muted-bg text-app-text' : 'border-app-border text-app-text-muted hover:bg-app-muted-bg'}`}
              >
                <span className="capitalize">{t}</span>
                {theme === t && <Check className="w-4 h-4 text-app-accent" />}
              </button>
            ))}
          </div>
        </section>

        {/* Info użytkownika i kolekcji */}
        <section className="bg-app-surface p-5 rounded-2xl shadow-sm border border-app-border">
          <h2 className="text-sm font-semibold text-app-text-muted mb-4 uppercase tracking-wider">Twoja przestrzeń</h2>
          <div className="space-y-4 text-app-text">
            <div className="flex justify-between items-center pb-4 border-b border-app-border">
              <span className="text-sm text-app-text-muted">Imię / Nick</span>
              <span className="font-medium">{userName}</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-app-border">
              <span className="text-sm text-app-text-muted">Kod Twojej rodziny</span>
              <span className="font-mono font-medium tracking-widest">{useStore.getState().accessCode || 'Brak (Lokalnie)'}</span>
            </div>
            {activeCollection && (
              <div className="flex flex-col gap-2 pb-4 border-b border-app-border">
                <span className="text-sm text-app-text-muted">Nazwa aktywnej trasy</span>
                <input 
                  type="text" 
                  value={activeCollection.title}
                  onChange={(e) => updateCollection(activeCollection.id, { title: e.target.value })}
                  className="w-full bg-app-muted-bg text-app-text px-3 py-2 rounded-xl border border-app-border text-sm focus:outline-none focus:ring-2 focus:ring-app-accent/30 focus:border-app-accent transition-all"
                />
              </div>
            )}
          </div>
        </section>

        {/* Import/Export */}
        <section className="bg-app-surface p-5 rounded-2xl shadow-sm border border-app-border">
           <h2 className="text-sm font-semibold text-app-text-muted mb-4 uppercase tracking-wider">Kopia zapasowa danych</h2>
           {message && <div className="mb-4 text-sm bg-green-50 text-green-700 p-3 rounded-xl border border-green-100">{message}</div>}
           <div className="space-y-3">
             <button onClick={handleExport} className="w-full flex items-center justify-center gap-2 bg-app-primary text-app-surface py-3 rounded-xl font-medium hover:bg-app-primary-dark transition-colors">
               <Download className="w-4 h-4" /> Eksportuj zasoby (JSON)
             </button>
             <p className="text-xs text-app-text-muted text-center mb-2">Eksport zapisze kopię Twoich miejsc i planów do pliku.</p>
             
             <label className="w-full flex items-center justify-center gap-2 bg-app-surface border border-app-border text-app-text py-3 rounded-xl font-medium hover:bg-app-muted-bg transition-colors cursor-pointer cursor-allowed">
               <Upload className="w-4 h-4" /> Importuj z kopii
               <input type="file" accept=".json" className="hidden" onChange={handleImport} />
             </label>
             <p className="text-xs text-app-text-muted text-center">Import zastąpi lub doda dane — upewnij się używając odpowiedniego pliku.</p>
           </div>
        </section>

        {/* Help section */}
        <section className="bg-app-surface border border-app-border rounded-[2rem] p-6 shadow-sm flex flex-col gap-4">
           <div className="flex justify-between items-center">
             <div>
               <h2 className="font-semibold text-app-text">Pomoc i działanie</h2>
               <p className="text-sm text-app-text-muted mt-1">Zobacz jak dodać apkę do ekranu i organizować miejsca</p>
             </div>
             <button onClick={() => navigate('/help')} className="w-10 h-10 bg-app-muted-bg rounded-full flex items-center justify-center text-app-text">
               <HelpCircle className="w-5 h-5 text-app-accent" />
             </button>
           </div>
        </section>

        {/* Niebezpieczna strefa */}
        <section className="pt-4">
           <button onClick={handleReset} className="w-full flex items-center justify-center gap-2 text-red-600 bg-red-50 py-3 rounded-xl font-medium hover:bg-red-100 transition-colors border border-red-100 dark:bg-red-900/20 dark:border-red-900 dark:text-red-400">
              <AlertTriangle className="w-4 h-4" /> Wyczyść historię urządzenia
           </button>
        </section>

        <section className="pt-2 text-center">
           <button onClick={handleLogout} className="inline-flex items-center gap-2 text-sm text-app-text-muted hover:text-app-text font-medium py-2 px-4 rounded-full">
              <LogOut className="w-4 h-4" /> Wyjdź z przestrzeni
           </button>
        </section>

      </div>
    </div>
  );
}

```

## src/store.ts
```typescript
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

```

## src/types.ts
```typescript
export type Category = 
  | 'Miasteczko'
  | 'Plaża'
  | 'Natura'
  | 'Punkt widokowy'
  | 'Restauracja'
  | 'Atrakcja'
  | 'Muzeum'
  | 'Spacer'
  | 'Zakupy'
  | 'Dla dzieci'
  | 'Kemping / Nocleg'
  | 'Plan B'
  | 'Inne';

export type Status = 
  | 'Do sprawdzenia'
  | 'Chcemy odwiedzić'
  | 'Może'
  | 'W planie'
  | 'Odwiedzone'
  | 'Odpuścić';

export type VoteValue = 'Chcę' | 'Może być' | 'Odpuśćmy';

export type Theme = 'atlas' | 'sea' | 'sand' | 'dark';

export interface Collection {
  id: string;
  title: string;
  description?: string;
  coverImageUrl?: string;
  baseLocationName?: string;
  baseLatitude?: number;
  baseLongitude?: number;
  accessCode?: string;
  createdAt: number;
  updatedAt: number;
}

export interface Place {
  id: string;
  collectionId: string;
  name: string;
  category: Category;
  description: string;
  latitude?: number;
  longitude?: number;
  address?: string;
  googleMapsUrl?: string;
  imageUrl?: string;
  distanceFromBase?: string; // string for MVP e.g., '15 min'
  estimatedTravelTime?: string;
  bestTimeOfDay?: string;
  suggestedDuration?: string;
  childFriendly?: boolean;
  goodForPhotos?: boolean;
  goodForFood?: boolean;
  badWeatherOption?: boolean;
  priceLevel?: string;
  tags?: string[];
  rating?: number;
  userRatingsTotal?: number;
  priority?: number;
  status: Status;
  createdBy: string; // name
  createdAt: number;
  updatedAt: number;
}

export interface Note {
  id: string;
  placeId: string;
  authorName: string;
  text: string;
  createdAt: number;
}

export interface Vote {
  id: string;
  placeId: string;
  voterName: string;
  vote: VoteValue;
  comment?: string;
  createdAt: number;
}

export interface SourceLink {
  id: string;
  placeId: string;
  label: string;
  url: string;
  type: string;
  createdAt: number;
}

export interface DayPlan {
  id: string;
  collectionId: string;
  dayNumber: number;
  title: string;
  morningPlaceId?: string;
  afternoonPlaceId?: string;
  eveningPlaceId?: string;
  backupPlan?: string;
  notes?: string;
  createdAt: number;
  updatedAt: number;
}

export interface ChatMessage {
  id: string;
  workspaceId: string;
  authorName: string;
  sessionId?: string;
  text: string;
  createdAt: number;
  groupId?: string;
}

export interface ChatGroup {
  id: string;
  workspaceId: string;
  name: string;
  members: string[]; // array of user names
  createdAt: number;
}

export interface ActivityLog {
  id: string;
  workspaceId: string;
  actorName: string;
  actionType: string;
  entityType: string;
  entityId: string;
  entityLabel: string;
  createdAt: number;
}

export interface Presence {
  sessionId: string;
  displayName: string;
  lastSeenAt: number;
  currentScreen?: string;
  isTypingChat?: boolean;
}

export interface AppPhoto {
  id: string;
  workspaceId: string;
  authorName: string;
  dataUrl: string; // base64 string
  caption?: string;
  createdAt: number;
}

export interface CalendarEvent {
  id: string;
  workspaceId: string;
  date: string; // YYYY-MM-DD format
  title: string;
  description?: string;
  authorName: string;
  createdAt: number;
}

export interface Trip {
  id: string;
  collectionId: string;
  name: string;
  placeIds: string[];
  createdAt: number;
  updatedAt: number;
}

```

## src/utils.ts
```typescript
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function generateId() {
  return Math.random().toString(36).substring(2, 9);
}

```

## src/vite-env.d.ts
```typescript
/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />

```

## tsconfig.json
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "experimentalDecorators": true,
    "useDefineForClassFields": false,
    "module": "ESNext",
    "lib": [
      "ES2022",
      "DOM",
      "DOM.Iterable"
    ],
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "isolatedModules": true,
    "moduleDetection": "force",
    "allowJs": true,
    "jsx": "react-jsx",
    "paths": {
      "@/*": [
        "./*"
      ]
    },
    "allowImportingTsExtensions": true,
    "noEmit": true
  }
}

```

## vite.config.ts
```typescript
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import fs from 'fs';

// Read firebase-applet-config.json
let firebaseConfig: any = {};
try {
  const configContent = fs.readFileSync('./firebase-applet-config.json', 'utf-8');
  firebaseConfig = JSON.parse(configContent);
} catch (e) {
  console.warn('Could not read firebase-applet-config.json', e);
}

export default defineConfig(() => {
  return {
    define: {
      'import.meta.env.VITE_FIREBASE_PROJECT_ID': JSON.stringify(firebaseConfig.projectId || ''),
      'import.meta.env.VITE_FIREBASE_APP_ID': JSON.stringify(firebaseConfig.appId || ''),
      'import.meta.env.VITE_FIREBASE_API_KEY': JSON.stringify(firebaseConfig.apiKey || ''),
      'import.meta.env.VITE_FIREBASE_AUTH_DOMAIN': JSON.stringify(firebaseConfig.authDomain || ''),
      'import.meta.env.VITE_FIREBASE_STORAGE_BUCKET': JSON.stringify(firebaseConfig.storageBucket || ''),
      'import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID': JSON.stringify(firebaseConfig.messagingSenderId || ''),
      'import.meta.env.VITE_FIREBASE_DATABASE_ID': JSON.stringify(firebaseConfig.firestoreDatabaseId || ''),
    },
    plugins: [
      react(), 
      tailwindcss(),
      VitePWA({
        registerType: 'prompt',
        manifest: {
          name: 'AtlasFlow',
          short_name: 'AtlasFlow',
          description: 'Prywatny planer miejsc i podróży',
          theme_color: '#0f172a',
          background_color: '#0f172a',
          display: 'standalone',
          icons: [
            {
              src: 'icon.svg',
              sizes: 'any',
              type: 'image/svg+xml',
              purpose: 'any maskable'
            },
            {
              src: 'icon-192.png',
              sizes: '192x192',
              type: 'image/png'
            },
            {
              src: 'icon-512.png',
              sizes: '512x512',
              type: 'image/png'
            }
          ]
        }
      })
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});

```
