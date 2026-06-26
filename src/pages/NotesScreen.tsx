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
