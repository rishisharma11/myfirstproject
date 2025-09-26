

import type { LucideIcon } from 'lucide-react';

export type UserRole = 
  | 'Athlete'
  | 'Coach / Trainer'
  | 'Scout / Agent'
  | 'Team Manager / Recruiter'
  | 'Medical Staff / Sports Scientist'
  | 'Academy / Club'
  | 'Sponsor / Brand'
  | 'Fan'
  | 'Admin';

export interface Experience {
  team: string;
  period: string;
  achievements?: string[];
}

export interface AcademicRecord {
  institution: string;
  degree?: string;
  period: string;
}

export interface MediaItem {
    url: string;
    title: string;
    type: 'video' | 'image';
    thumbnailUrl?: string;
}

export interface Certificate {
    name: string;
    issuingBody: string;
    url?: string;
    verified: boolean;
}

export interface Endorsement {
    skill: string;
    count: number;
}

export interface Athlete {
  id: string;
  name: string;
  role?: UserRole; // Role can be optional for general athlete profiles
  sport: string;
  position?: string;
  category?: string; // e.g., Junior, Senior, Para
  age?: number;
  gender?: 'Male' | 'Female' | 'Other';
  profilePictureUrl: string;
  bannerUrl?: string;
  location: string;
  creditPoints?: number;
  keyStats: {
    label: string;
    value: string | number;
  }[];
  bio?: string;
  physicalStats?: {
    height: string; // e.g., "6'2\""
    weight: string; // e.g., "195 lbs"
  };
  dominantHandOrFoot?: 'Left' | 'Right' | 'Ambidextrous';
  achievements?: string[];
  academicBackground?: AcademicRecord[];
  media?: MediaItem[];
  certificates?: Certificate[];
  injuryHistory?: {
    injury: string;
    date: Date;
    severity: 'Minor' | 'Moderate' | 'Severe';
  }[]; // Should be private
  languages?: string[];
  availability?: string; // e.g., "Available for contracts", "Seeking trials"
  recruitmentInfo?: string;
  skills?: string[];
  endorsements?: Endorsement[];
  currentClub?: string;
  previousExperience?: Experience[];
}

export interface Post {
  id: string;
  user: {
    name: string;
    avatarUrl: string;
    handle: string;
  };
  timestamp: string;
  content: string;
  imageUrl?: string;
  aiHint?: string;
  likes: number;
  comments: number;
}

export type NewPostData = Pick<Post, 'content' | 'imageUrl' | 'aiHint'>;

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

export interface GameLog {
  id: string;
  date: Date;
  opponent: string;
  outcome: 'Win' | 'Loss' | 'Draw';
  stats: { name: string; value: number }[];
}

export interface Product {
  id: string;
  name: string;
  category: 'Apparel' | 'Equipment' | 'Accessories';
  price: number;
  originalPrice?: number;
  imageUrl: string;
  aiHint?: string;
  rating?: number;
  reviewCount?: number;
  creditPointOffer?: {
    pointsRequired: number;
    discountPercentage: number;
  };
}

export interface Order {
  id: string;
  date: Date;
  items: {
    id: string;
    name: string;
    quantity: number;
    price: number;
    imageUrl: string;
  }[];
  total: number;
  status: 'Processing' | 'Shipped' | 'Delivered';
  estimatedDelivery: Date;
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

export interface TrialRegistration {
    fullName: string;
    age: number;
    gender: string;
    sport: string;
    position?: string;
    email: string;
    phone: string;
    address: string;
    currentClub?: string;
    previousAchievements?: string;
    photo?: File | null;
}

export interface Coach {
  id: string;
  name: string;
  sport: string;
  specialization: string[];
  imageUrl: string;
  location: string;
  rating: number;
  reviewCount: number;
  bio: string;
}

export interface Sponsorship {
  id: string;
  brandName: string;
  brandLogoUrl: string;
  title: string;
  description: string;
  sports: string[];
  region: string;
  url: string;
}

export interface Scholarship {
  id: string;
  title: string;
  provider: string;
  amount: number;
  description: string;
  eligibility: string[];
  sports: string[];
  region: string;
  url: string;
  type: 'Athletic' | 'Academic' | 'Community';
}

export interface LearningResource {
  id: string;
  title: string;
  description: string;
  type: 'Webinar' | 'Article' | 'Course' | 'Tutorial';
  category: string;
  author: string;
  imageUrl: string;
  aiHint?: string;
  url: string;
  duration?: number;
}

export interface Heatmap {
  id: string;
  label: string;
  imageUrl: string;
  aiHint?: string;
}

export interface PlayerWeight {
  name: string;
  value: number;
  fill: string;
}

export interface ScoringEfficiency {
  goals: number;
  segments: number;
  goalRate: string;
}

export interface PlayerPosition {
    id: number;
    x: number;
    y: number;
}

export interface MatchReplayFrame {
    timestamp: number;
    players: PlayerPosition[];
}

export interface MatchReplayData {
    id: string;
    totalDuration: number;
    frames: MatchReplayFrame[];
}

export interface PitchData {
  players: PlayerPosition[];
  connections: { from: number; to: number }[];
}

export interface PlayerAnalyticsData {
  id: string;
  name: string;
  position: string;
  imageUrl: string;
  totalDistance: number;
  maxSpeed: number;
  sprints: number;
  passAccuracy: number;
  steps?: number;
  bpm?: number;
  kcal?: number;
  tackles?: number;
  fouls?: number;
}


export interface TacticalPattern {
  id: string;
  name: string;
  pitchData: PitchData;
  playerWeights: PlayerWeight[];
  scoringEfficiency: ScoringEfficiency;
  spatialDistributionHeatmaps: Heatmap[];
  playerAnalytics: PlayerAnalyticsData[];
  matchReplay?: MatchReplayData;
}

export interface TeamTactics {
  id: string;
  name: string;
  patterns: TacticalPattern[];
  playerAnalytics: PlayerAnalyticsData[];
}

export interface Match {
  id: string;
  title: string;
  league: string;
  date: Date;
  homeTeamTactics: TeamTactics;
  awayTeamTactics: TeamTactics;
}

export interface BrandReward {
  id: string;
  brandName: string;
  brandLogoUrl: string;
  title: string;
  description: string;
  url: string;
}
