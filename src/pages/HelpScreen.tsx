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
