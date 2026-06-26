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
