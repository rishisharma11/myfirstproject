
import type { LucideIcon } from 'lucide-react';

export interface Experience {
  team: string;
  period: string;
  achievements?: string[];
}

export interface Athlete {
  id: string;
  name: string;
  sport: string;
  profilePictureUrl: string;
  location: string;
  keyStats: {
    label: string;
    value: string | number;
  }[];
  bio?: string;
  achievements?: string[];
  recruitmentInfo?: string;
  skills?: string[];
  currentClub?: string;
  previousExperience?: Experience[];
}

export interface NewsItem {
  id: string;
  title: string;
  imageUrl: string;
  snippet: string;
  source: string;
  date: string;
  url: string;
  aiHint?: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: Date;
  description?: string;
  type: 'practice' | 'game' | 'meeting' | 'reminder';
}

export interface NavLink {
  href: string;
  label: string;
  icon: LucideIcon;
  isActive?: (pathname: string) => boolean;
}

export interface FitnessActivity {
  id: string;
  date: Date;
  type: string;
  duration: number; // in minutes
  calories: number;
  notes?: string;
}

export interface Product {
  id: string;
  name: string;
  category: 'Apparel' | 'Equipment' | 'Accessories';
  price: number;
  imageUrl: string;
  aiHint?: string;
  rating?: number;
  reviewCount?: number;
}

export interface Trial {
  id: string;
  title: string;
  organization: string;
  sport: string;
  location: string;
  date: Date;
  description: string;
  url: string;
  type: 'Club' | 'Association' | 'Academy';
}
