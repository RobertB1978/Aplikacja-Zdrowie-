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

