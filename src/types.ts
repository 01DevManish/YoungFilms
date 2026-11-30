export interface StudioConfig {
  brandName: string;
  studioNameShort: string;
  tagline: string;
  subheading: string;
  heroHighlight: string;
  description: string;
  directorQuote: {
    quote: string;
    author: string;
    role: string;
  };
  contact: {
    phoneDisplay: string;
    phoneRaw: string;
    whatsappDisplay: string;
    whatsappNumber: string;
    whatsappDefaultMessage: string;
    email: string;
    secondaryEmail?: string;
    studioAddress: string;
    cityState: string;
    operatingHours: string;
  };
  social: {
    instagramHandle: string;
    instagramUrl: string;
    youtubeUrl: string;
    vimeoUrl: string;
    pinterestUrl: string;
  };
  stats: {
    value: string;
    label: string;
    sublabel: string;
  }[];
}

export type PortfolioCategory =
  | 'All'
  | 'Weddings'
  | 'Pre-Weddings'
  | 'Couple Portraits'
  | 'Events'
  | 'Cinematic Films';

export interface PortfolioItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<PortfolioCategory, 'All'>;
  location: string;
  imageUrl: string;
  aspectRatio?: 'tall' | 'wide' | 'square';
  featured?: boolean;
  photographerNotes?: string;
  tags: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  imageUrl: string;
  deliverables: string[];
  equipmentHighlight: string;
  idealFor: string;
}

export interface FilmItem {
  id: string;
  title: string;
  couple: string;
  location: string;
  duration: string;
  thumbnailUrl: string;
  videoUrl?: string; // Direct mp4 or embed
  youtubeId?: string;
  summary: string;
  highlights: string[];
  year: string;
}

export interface TestimonialItem {
  id: string;
  clientNames: string;
  eventType: string;
  eventDate: string;
  location: string;
  rating: number;
  quote: string;
  highlightText: string;
  avatarUrl?: string;
  coverImage?: string;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  headline: string;
  description: string;
  deliverable: string;
  iconName: string;
}

export interface WhyChoosePillar {
  id: string;
  title: string;
  description: string;
  iconName: string;
  tag: string;
}

export interface InstagramPost {
  id: string;
  imageUrl: string;
  caption: string;
  likes: string;
  comments: string;
  link: string;
}

export interface EnquiryFormData {
  name: string;
  phone: string;
  email: string;
  eventType: string;
  eventDate: string;
  location: string;
  message: string;
  budgetRange?: string;
  guestCount?: string;
}
