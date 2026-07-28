/**
 * ============================================================
 * The History Project
 * Timeline Types
 * A Soulful Chronicles Production
 * ============================================================
 */

export type TimelineCategory =
  | "Ancient Civilization"
  | "Kingdom"
  | "Empire"
  | "Dynasty"
  | "War"
  | "Battle"
  | "Religion"
  | "Culture"
  | "Science"
  | "Literature"
  | "Architecture"
  | "Freedom Movement"
  | "Independence"
  | "Modern India"
  | "Documentary"
  | "Archaeology"
  | "Discovery"
  | "Other";

export type TimelineEra =
  | "Prehistoric"
  | "Indus Valley"
  | "Vedic"
  | "Mahajanapadas"
  | "Maurya"
  | "Gupta"
  | "Early Medieval"
  | "Delhi Sultanate"
  | "Mughal"
  | "Maratha"
  | "British Raj"
  | "Independent India"
  | "Contemporary";

export interface TimelineLocation {
  city?: string;
  state?: string;
  country: string;
  latitude?: number;
  longitude?: number;
}

export interface TimelineMedia {
  image?: string;
  thumbnail?: string;
  video?: string;
  audio?: string;
  gallery?: string[];
}

export interface TimelineReference {
  id: string;
  title: string;
  author?: string;
  publisher?: string;
  year?: number;
  url?: string;
}

export interface TimelinePerson {
  id: string;
  name: string;
  role?: string;
  image?: string;
}

export interface TimelineTag {
  id: string;
  name: string;
}

export interface TimelineEvent {
  id: string;

  title: string;

  slug: string;

  shortDescription: string;

  description: string;

  category: TimelineCategory;

  era: TimelineEra;

  startYear: number;

  endYear?: number;

  isBC?: boolean;

  isFeatured?: boolean;

  isPublished?: boolean;

  importance?: number;

  location?: TimelineLocation;

  people?: TimelinePerson[];

  media?: TimelineMedia;

  references?: TimelineReference[];

  tags?: TimelineTag[];

  createdAt: string;

  updatedAt: string;
}

export interface TimelineSection {
  id: string;

  title: string;

  description: string;

  era: TimelineEra;

  events: TimelineEvent[];
}

export interface TimelineFilter {
  search?: string;

  category?: TimelineCategory;

  era?: TimelineEra;

  featuredOnly?: boolean;
}

export interface TimelineResponse {
  success: boolean;

  total: number;

  events: TimelineEvent[];
}

export interface TimelineState {
  loading: boolean;

  error: string | null;

  events: TimelineEvent[];

  filteredEvents: TimelineEvent[];
}