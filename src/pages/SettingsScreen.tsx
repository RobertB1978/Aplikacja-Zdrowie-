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
