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
