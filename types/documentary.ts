/**
 * ============================================================
 * The History Project
 * Documentary Types
 * ============================================================
 */

export type DocumentaryStatus =
  | "Upcoming"
  | "In Production"
  | "Filming"
  | "Post Production"
  | "Released";

export type DocumentaryCategory =
  | "History"
  | "Ancient Civilizations"
  | "Kings & Queens"
  | "Empires"
  | "Freedom Movement"
  | "Culture"
  | "Heritage"
  | "Archaeology"
  | "Biography"
  | "War"
  | "Religion"
  | "Mythology"
  | "Science"
  | "Architecture"
  | "Environment"
  | "Society"
  | "Politics"
  | "World History"
  | "Other";

export type DocumentaryLanguage =
  | "English"
  | "Hindi"
  | "Tamil"
  | "Telugu"
  | "Kannada"
  | "Malayalam"
  | "Bengali"
  | "Marathi"
  | "Gujarati"
  | "Punjabi"
  | "Odia"
  | "Urdu"
  | "Sanskrit"
  | "Other";

export type DocumentaryRating =
  | "U"
  | "UA 7+"
  | "UA 13+"
  | "UA 16+"
  | "A";

export interface DocumentaryCrew {
  director: string;
  producer: string;
  executiveProducer?: string;
  writer: string;
  cinematographer?: string;
  editor?: string;
  composer?: string;
  narrator?: string;
}

export interface DocumentaryCast {
  id: string;
  name: string;
  role: string;
  image?: string;
}

export interface DocumentaryLocation {
  id: string;
  name: string;
  state?: string;
  country: string;
  latitude?: number;
  longitude?: number;
}

export interface DocumentaryTimeline {
  year: number;
  title: string;
  description: string;
}

export interface DocumentaryMedia {
  poster: string;
  banner: string;
  thumbnail: string;
  trailer?: string;
  teaser?: string;
  gallery: string[];
}

export interface DocumentarySEO {
  title: string;
  description: string;
  keywords: string[];
  canonical?: string;
  ogImage?: string;
}

export interface DocumentaryStatistics {
  duration: number; // minutes
  views: number;
  likes: number;
  shares: number;
  comments: number;
}

export interface Documentary {
  id: string;
  slug: string;

  title: string;
  subtitle?: string;

  synopsis: string;
  description: string;

  category: DocumentaryCategory;

  language: DocumentaryLanguage;

  rating: DocumentaryRating;

  status: DocumentaryStatus;

  releaseDate?: string;

  filmingStart?: string;

  filmingEnd?: string;

  featured: boolean;

  trending: boolean;

  verified: boolean;

  runtime: number;

  productionCompany: string;

  website?: string;

  crew: DocumentaryCrew;

  cast: DocumentaryCast[];

  locations: DocumentaryLocation[];

  timeline: DocumentaryTimeline[];

  media: DocumentaryMedia;

  statistics: DocumentaryStatistics;

  seo: DocumentarySEO;

  tags: string[];

  references: string[];

  awards?: string[];

  createdAt: string;

  updatedAt: string;
}

export interface DocumentaryCardProps {
  documentary: Documentary;
}

export interface DocumentaryGridProps {
  documentaries: Documentary[];
}

export interface DocumentaryFilter {
  search: string;
  category: DocumentaryCategory | "";
  language: DocumentaryLanguage | "";
  status: DocumentaryStatus | "";
  featured?: boolean;
}

export interface DocumentaryResponse {
  success: boolean;
  message: string;
  total: number;
  data: Documentary[];
}

export interface SingleDocumentaryResponse {
  success: boolean;
  message: string;
  data: Documentary;
}