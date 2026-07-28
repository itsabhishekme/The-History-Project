import {
  Home,
  Info,
  Clapperboard,
  Landmark,
  Users,
  Crown,
  Clock3,
  Archive,
  Map,
  Newspaper,
  Mic2,
  Image,
  Podcast,
  Search,
  BookOpen,
  PlayCircle,
  Mail,
  Shield,
  FileText,
  LucideIcon,
} from "lucide-react";

export interface NavigationItem {
  title: string;
  href: string;
  icon: LucideIcon;
  description: string;
  external?: boolean;
}

export const MAIN_NAVIGATION: NavigationItem[] = [
  {
    title: "Home",
    href: "/",
    icon: Home,
    description: "Welcome to The History Project",
  },
  {
    title: "About",
    href: "/about",
    icon: Info,
    description: "Learn about our mission",
  },
  {
    title: "Documentaries",
    href: "/documentaries",
    icon: Clapperboard,
    description: "Watch documentary films",
  },
  {
    title: "History",
    href: "/history",
    icon: Landmark,
    description: "Explore historical events",
  },
  {
    title: "People",
    href: "/people",
    icon: Users,
    description: "Remarkable people throughout history",
  },
  {
    title: "Kingdoms",
    href: "/kingdoms",
    icon: Crown,
    description: "Ancient and modern kingdoms",
  },
  {
    title: "Timeline",
    href: "/timeline",
    icon: Clock3,
    description: "Historical timeline",
  },
  {
    title: "Archive",
    href: "/archive",
    icon: Archive,
    description: "Digital historical archive",
  },
  {
    title: "Maps",
    href: "/maps",
    icon: Map,
    description: "Interactive historical maps",
  },
  {
    title: "Articles",
    href: "/articles",
    icon: Newspaper,
    description: "Research articles and stories",
  },
  {
    title: "Interviews",
    href: "/interviews",
    icon: Mic2,
    description: "Conversations with historians",
  },
  {
    title: "Gallery",
    href: "/gallery",
    icon: Image,
    description: "Historic images and collections",
  },
  {
    title: "Podcast",
    href: "/podcast",
    icon: Podcast,
    description: "Listen to history",
  },
  {
    title: "Research",
    href: "/research",
    icon: Search,
    description: "Research papers and publications",
  },
  {
    title: "Resources",
    href: "/resources",
    icon: BookOpen,
    description: "Educational resources",
  },
  {
    title: "Watch",
    href: "/watch",
    icon: PlayCircle,
    description: "Stream documentaries",
  },
  {
    title: "Contact",
    href: "/contact",
    icon: Mail,
    description: "Get in touch",
  },
];

export const FOOTER_NAVIGATION: NavigationItem[] = [
  {
    title: "Privacy Policy",
    href: "/privacy-policy",
    icon: Shield,
    description: "Read our privacy policy",
  },
  {
    title: "Terms & Conditions",
    href: "/terms",
    icon: FileText,
    description: "Read our terms of use",
  },
];

export const SOCIAL_LINKS = [
  {
    title: "YouTube",
    href: "https://youtube.com",
    external: true,
  },
  {
    title: "Instagram",
    href: "https://instagram.com",
    external: true,
  },
  {
    title: "Facebook",
    href: "https://facebook.com",
    external: true,
  },
  {
    title: "LinkedIn",
    href: "https://linkedin.com",
    external: true,
  },
];

export const WEBSITE = {
  name: "The History Project",
  tagline: "Documenting Humanity. Preserving Truth.",
  company: "Soulful Chronicles Production",
  description:
    "The History Project is a documentary platform dedicated to preserving history, culture, archaeology, heritage, and untold stories through cinematic storytelling and research.",
  url: "https://thehistoryproject.com",
};

export const HERO_BUTTONS = [
  {
    title: "Watch Documentaries",
    href: "/watch",
  },
  {
    title: "Explore History",
    href: "/history",
  },
];

export const FEATURED_SECTIONS = [
  "Ancient Civilizations",
  "Indian Kingdoms",
  "Freedom Movement",
  "World History",
  "Culture & Heritage",
  "Historical Maps",
  "Research Archive",
  "Documentary Films",
];