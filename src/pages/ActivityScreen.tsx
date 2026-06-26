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
