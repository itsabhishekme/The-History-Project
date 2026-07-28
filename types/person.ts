export type Gender =
  | "Male"
  | "Female"
  | "Non-Binary"
  | "Unknown";

export type PersonRole =
  | "King"
  | "Queen"
  | "Emperor"
  | "Empress"
  | "Prince"
  | "Princess"
  | "Warrior"
  | "Military Leader"
  | "Freedom Fighter"
  | "Revolutionary"
  | "Political Leader"
  | "Prime Minister"
  | "President"
  | "Scholar"
  | "Philosopher"
  | "Scientist"
  | "Mathematician"
  | "Astronomer"
  | "Doctor"
  | "Poet"
  | "Author"
  | "Artist"
  | "Musician"
  | "Architect"
  | "Explorer"
  | "Merchant"
  | "Religious Leader"
  | "Monk"
  | "Saint"
  | "Social Reformer"
  | "Historian"
  | "Archaeologist"
  | "Journalist"
  | "Documentary Filmmaker"
  | "Activist"
  | "Other";

export type Era =
  | "Prehistoric"
  | "Indus Valley Civilization"
  | "Vedic Age"
  | "Mahajanapada"
  | "Maurya Empire"
  | "Gupta Empire"
  | "Early Medieval"
  | "Delhi Sultanate"
  | "Mughal Empire"
  | "Maratha Empire"
  | "British India"
  | "Freedom Movement"
  | "Modern India"
  | "Contemporary"
  | "Unknown";

export interface BirthPlace {
  city?: string;
  state?: string;
  country: string;
  latitude?: number;
  longitude?: number;
}

export interface SocialLinks {
  website?: string;
  wikipedia?: string;
  youtube?: string;
  instagram?: string;
  x?: string;
  facebook?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  year?: number;
}

export interface TimelineEvent {
  id: string;
  title: string;
  year?: number;
  description: string;
}

export interface DocumentaryReference {
  id: string;
  title: string;
  slug: string;
}

export interface Person {
  id: string;

  slug: string;

  name: string;

  fullName?: string;

  nativeName?: string;

  title?: string;

  role: PersonRole;

  gender: Gender;

  era: Era;

  birthYear?: number;

  deathYear?: number;

  birthDate?: string;

  deathDate?: string;

  birthPlace?: BirthPlace;

  nationality?: string;

  dynasty?: string;

  reign?: string;

  image: string;

  coverImage?: string;

  gallery?: string[];

  biography: string;

  shortBiography: string;

  achievements: Achievement[];

  timeline: TimelineEvent[];

  quotes?: string[];

  notableWorks?: string[];

  relatedPeople?: string[];

  relatedDocumentaries?: DocumentaryReference[];

  tags: string[];

  sources?: string[];

  social?: SocialLinks;

  featured: boolean;

  verified: boolean;

  createdAt: string;

  updatedAt: string;
}

export type PersonCard = Pick<
  Person,
  | "id"
  | "slug"
  | "name"
  | "role"
  | "era"
  | "image"
  | "shortBiography"
  | "featured"
>;

export interface PersonSearchResult {
  total: number;
  people: PersonCard[];
}

export interface PersonFilter {
  search?: string;
  role?: PersonRole;
  era?: Era;
  featured?: boolean;
  verified?: boolean;
}

export interface PersonResponse {
  success: boolean;
  message: string;
  data: Person[];
}