export type Category = 
  | 'Miasteczko'
  | 'Plaża'
  | 'Natura'
  | 'Punkt widokowy'
  | 'Restauracja'
  | 'Atrakcja'
  | 'Muzeum'
  | 'Spacer'
  | 'Zakupy'
  | 'Dla dzieci'
  | 'Kemping / Nocleg'
  | 'Plan B'
  | 'Inne';

export type Status = 
  | 'Do sprawdzenia'
  | 'Chcemy odwiedzić'
  | 'Może'
  | 'W planie'
  | 'Odwiedzone'
  | 'Odpuścić';

export type VoteValue = 'Chcę' | 'Może być' | 'Odpuśćmy';

export type Theme = 'atlas' | 'sea' | 'sand' | 'dark';

export interface Collection {
  id: string;
  title: string;
  description?: string;
  coverImageUrl?: string;
  baseLocationName?: string;
  baseLatitude?: number;
  baseLongitude?: number;
  accessCode?: string;
  createdAt: number;
  updatedAt: number;
}

export interface Place {
  id: string;
  collectionId: string;
  name: string;
  category: Category;
  description: string;
  latitude?: number;
  longitude?: number;
  address?: string;
  googleMapsUrl?: string;
  imageUrl?: string;
  distanceFromBase?: string; // string for MVP e.g., '15 min'
  estimatedTravelTime?: string;
  bestTimeOfDay?: string;
  suggestedDuration?: string;
  childFriendly?: boolean;
  goodForPhotos?: boolean;
  goodForFood?: boolean;
  badWeatherOption?: boolean;
  priceLevel?: string;
  tags?: string[];
  rating?: number;
  userRatingsTotal?: number;
  priority?: number;
  status: Status;
  createdBy: string; // name
  createdAt: number;
  updatedAt: number;
}

export interface Note {
  id: string;
  placeId: string;
  authorName: string;
  text: string;
  createdAt: number;
}

export interface Vote {
  id: string;
  placeId: string;
  voterName: string;
  vote: VoteValue;
  comment?: string;
  createdAt: number;
}

export interface SourceLink {
  id: string;
  placeId: string;
  label: string;
  url: string;
  type: string;
  createdAt: number;
}

export interface DayPlan {
  id: string;
  collectionId: string;
  dayNumber: number;
  title: string;
  morningPlaceId?: string;
  afternoonPlaceId?: string;
  eveningPlaceId?: string;
  backupPlan?: string;
  notes?: string;
  createdAt: number;
  updatedAt: number;
}

export interface ChatMessage {
  id: string;
  workspaceId: string;
  authorName: string;
  sessionId?: string;
  text: string;
  createdAt: number;
  groupId?: string;
}

export interface ChatGroup {
  id: string;
  workspaceId: string;
  name: string;
  members: string[]; // array of user names
  createdAt: number;
}

export interface ActivityLog {
  id: string;
  workspaceId: string;
  actorName: string;
  actionType: string;
  entityType: string;
  entityId: string;
  entityLabel: string;
  createdAt: number;
}

export interface Presence {
  sessionId: string;
  displayName: string;
  lastSeenAt: number;
  currentScreen?: string;
  isTypingChat?: boolean;
}

export interface AppPhoto {
  id: string;
  workspaceId: string;
  authorName: string;
  dataUrl: string; // base64 string
  caption?: string;
  createdAt: number;
}

export interface CalendarEvent {
  id: string;
  workspaceId: string;
  date: string; // YYYY-MM-DD format
  title: string;
  description?: string;
  authorName: string;
  createdAt: number;
}

export interface Trip {
  id: string;
  collectionId: string;
  name: string;
  placeIds: string[];
  createdAt: number;
  updatedAt: number;
}
