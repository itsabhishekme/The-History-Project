/**
 * ============================================================================
 * The History Project
 * A Soulful Chronicles Production
 * ----------------------------------------------------------------------------
 * File: types/history.ts
 * Description: Global TypeScript types for historical content.
 * ============================================================================
 */

/* -------------------------------------------------------------------------- */
/*                                  ENUMS                                     */
/* -------------------------------------------------------------------------- */

export type Era =
  | "Prehistoric"
  | "Ancient"
  | "Classical"
  | "Early Medieval"
  | "Medieval"
  | "Late Medieval"
  | "Colonial"
  | "Modern"
  | "Contemporary";

export type Region =
  | "North India"
  | "South India"
  | "East India"
  | "West India"
  | "Central India"
  | "North-East India"
  | "Indian Subcontinent"
  | "Global";

export type ContentType =
  | "Article"
  | "Documentary"
  | "Biography"
  | "Timeline"
  | "Research"
  | "Interview"
  | "Archive"
  | "Map";

export type HistoricalCategory =
  | "Civilization"
  | "Kingdom"
  | "Empire"
  | "Dynasty"
  | "Battle"
  | "Revolution"
  | "Culture"
  | "Religion"
  | "Science"
  | "Architecture"
  | "Freedom Movement"
  | "Politics"
  | "Economy"
  | "Society";

/* -------------------------------------------------------------------------- */
/*                                MEDIA TYPES                                 */
/* -------------------------------------------------------------------------- */

export interface ImageAsset {
  id: string;
  title: string;
  src: string;
  alt: string;
  caption?: string;
  photographer?: string;
}

export interface VideoAsset {
  id: string;
  title: string;
  thumbnail: string;
  videoUrl: string;
  duration?: string;
}

export interface AudioAsset {
  id: string;
  title: string;
  src: string;
  duration?: string;
}

/* -------------------------------------------------------------------------- */
/*                                 LOCATION                                   */
/* -------------------------------------------------------------------------- */

export interface GeoLocation {
  country: string;
  state?: string;
  city?: string;
  latitude?: number;
  longitude?: number;
}

/* -------------------------------------------------------------------------- */
/*                                  PERSON                                    */
/* -------------------------------------------------------------------------- */

export interface HistoricalPerson {
  id: string;
  name: string;
  title?: string;
  born?: string;
  died?: string;
  biography?: string;
  image?: string;
}

/* -------------------------------------------------------------------------- */
/*                                   SOURCE                                   */
/* -------------------------------------------------------------------------- */

export interface ReferenceSource {
  id: string;
  title: string;
  author?: string;
  publisher?: string;
  year?: number;
  url?: string;
}

/* -------------------------------------------------------------------------- */
/*                                   TAG                                      */
/* -------------------------------------------------------------------------- */

export interface Tag {
  id: string;
  name: string;
}

/* -------------------------------------------------------------------------- */
/*                                TIMELINE                                    */
/* -------------------------------------------------------------------------- */

export interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  description: string;
}

/* -------------------------------------------------------------------------- */
/*                             RELATED CONTENT                                */
/* -------------------------------------------------------------------------- */

export interface RelatedContent {
  id: string;
  title: string;
  slug: string;
  type: ContentType;
  image: string;
}

/* -------------------------------------------------------------------------- */
/*                               MAIN HISTORY                                 */
/* -------------------------------------------------------------------------- */

export interface History {
  id: string;

  title: string;

  slug: string;

  subtitle?: string;

  summary: string;

  description: string;

  era: Era;

  region: Region;

  category: HistoricalCategory;

  type: ContentType;

  startYear?: string;

  endYear?: string;

  featured: boolean;

  published: boolean;

  readTime: string;

  author: string;

  lastUpdated: string;

  coverImage: ImageAsset;

  gallery?: ImageAsset[];

  videos?: VideoAsset[];

  audios?: AudioAsset[];

  location?: GeoLocation;

  timeline?: TimelineEvent[];

  people?: HistoricalPerson[];

  references?: ReferenceSource[];

  related?: RelatedContent[];

  tags?: Tag[];

  seo: {
    title: string;
    description: string;
    keywords: string[];
    canonical?: string;
    image?: string;
  };
}

/* -------------------------------------------------------------------------- */
/*                              SEARCH FILTERS                                */
/* -------------------------------------------------------------------------- */

export interface HistoryFilter {
  era?: Era;
  region?: Region;
  category?: HistoricalCategory;
  type?: ContentType;
  featured?: boolean;
}

/* -------------------------------------------------------------------------- */
/*                             PAGINATION TYPE                                */
/* -------------------------------------------------------------------------- */

export interface HistoryPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

/* -------------------------------------------------------------------------- */
/*                                API RESPONSE                                */
/* -------------------------------------------------------------------------- */

export interface HistoryResponse {
  success: boolean;
  message: string;
  data: History[];
  pagination?: HistoryPagination;
}

/* -------------------------------------------------------------------------- */
/*                                SINGLE ITEM                                 */
/* -------------------------------------------------------------------------- */

export interface HistoryDetailResponse {
  success: boolean;
  message: string;
  data: History;
}