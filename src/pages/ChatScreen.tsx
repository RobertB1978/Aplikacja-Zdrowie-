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
