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
