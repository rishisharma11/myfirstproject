import type { LucideIcon } from 'lucide-react';

export type UserRole = 
  | 'Athlete'
  | 'Coach / Trainer'
  | 'Scout / Agent'
  | 'Team Manager / Recruiter'
  | 'Medical Staff / Sports Scientist'
  | 'Academy / Club'
  | 'Sponsor / Brand'
  | 'Fan';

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

export type CartItem = Product & { quantity: number };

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

export interface SportingEvent {
  id: string;
  title: string;
  description: string;
  sport: string;
  date: Date;
  location: string;
  type: 'Challenge' | 'Tournament' | 'Webinar';
  imageUrl: string;
  url: string;
  aiHint?: string;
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

export interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  imageUrl: string;
}

export interface Order {
  id: string;
  date: Date;
  items: OrderItem[];
  total: number;
  status: 'Processing' | 'Shipped' | 'Delivered';
  estimatedDelivery: Date;
}

export interface RecruitmentOpportunity {
  id: string;
  title: string;
  organization: string;
  sport: string;
  location: string;
  description: string;
  requirements: string[];
  type: 'Full-time' | 'Part-time' | 'Contract';
  url: string;
}

export interface PlayerPosition {
  id: number;
  x: number; // percentage
  y: number; // percentage
}

export interface PlayerConnection {
  from: number;
  to: number;
}

export interface PitchData {
  players: PlayerPosition[];
  connections: PlayerConnection[];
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

export interface Heatmap {
  id: string;
  label: string;
  imageUrl: string;
  aiHint: string;
}

export interface PlayerAnalyticsData {
  id: string;
  name: string;
  position: string;
  imageUrl: string;
  totalDistance: number; // in km
  maxSpeed: number; // in km/h
  sprints: number;
  passAccuracy: number; // percentage
  tackles?: number;
  fouls?: number;
  steps?: number;
  bpm?: number;
  kcal?: number;
}

export interface MatchFrame {
  timestamp: number;
  players: PlayerPosition[];
}

export interface MatchReplayData {
  id: string;
  frames: MatchFrame[];
  totalDuration: number;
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
}

export interface Match {
  id: string;
  title: string;
  league: string;
  date: Date;
  homeTeamTactics: TeamTactics;
  awayTeamTactics: TeamTactics;
}

export interface LearningResource {
  id: string;
  title: string;
  description: string;
  type: 'Webinar' | 'Tutorial' | 'Article' | 'Course';
  category: 'Performance' | 'Branding' | 'Fitness' | 'Career' | 'Mental Wellness';
  author: string;
  imageUrl: string;
  url: string;
  aiHint?: string;
  duration?: number; // in minutes
}
