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
