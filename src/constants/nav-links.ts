
import type { NavLink } from '@/types';
import { LayoutDashboard, Users, User, HeartPulse, Briefcase, ClipboardList, Store, CalendarDays, Network, Handshake, Trophy, Newspaper, GraduationCap, Package, Settings, LayoutGrid, Compass, TrendingUp, Home, BookOpen, Sparkles, Library, LogIn, Shield, BarChart2 } from 'lucide-react';

export const navLinks: NavLink[] = [
  {
    href: '/',
    label: 'Home',
    icon: Home,
    isActive: (pathname) => pathname === '/',
  },
  {
    href: '/overview',
    label: 'Platform Overview',
    icon: Compass,
    isActive: (pathname) => pathname === '/overview',
  },
  {
    href: '/profile',
    label: 'My Profile',
    icon: User,
    isActive: (pathname) => pathname === '/profile',
  },
  {
    href: '/community',
    label: 'Community Hub',
    icon: Sparkles,
    isActive: (pathname) => pathname.startsWith('/community'),
  },
  {
    href: '/leaderboards',
    label: 'Leaderboards',
    icon: TrendingUp,
    isActive: (pathname) => pathname.startsWith('/leaderboards'),
  },
  {
    href: '/athletes',
    label: 'Athlete Profiles',
    icon: Users,
    isActive: (pathname) => pathname.startsWith('/athletes'),
  },
   {
    href: '/network',
    label: 'Coach & Mentor Network',
    icon: Network,
    isActive: (pathname) => pathname.startsWith('/network'),
  },
  {
    href: '/performance',
    label: 'Performance & Wellness',
    icon: HeartPulse,
    isActive: (pathname) => pathname === '/performance',
  },
  {
    href: '/institutional-dashboard',
    label: 'Institutional Dashboard',
    icon: Library,
    isActive: (pathname) => pathname === '/institutional-dashboard',
  },
  {
    href: '/recruitment',
    label: 'Opportunities',
    icon: Briefcase,
    isActive: (pathname) => pathname === '/recruitment',
  },
  {
    href: '/scholarships',
    label: 'Scholarships',
    icon: GraduationCap,
    isActive: (pathname) => pathname.startsWith('/scholarships'),
  },
  {
    href: '/learning',
    label: 'Learning Hub',
    icon: BookOpen,
    isActive: (pathname) => pathname.startsWith('/learning'),
  },
    {
    href: '/trials',
    label: 'Trials & Academies',
    icon: ClipboardList,
    isActive: (pathname) => pathname === '/trials',
  },
  {
    href: '/trials/register',
    label: 'Trials Spot Registration',
    icon: ClipboardList,
    isActive: (pathname) => pathname === '/trials/register',
  },
  {
    href: '/tactics',
    label: 'Performance Analytics',
    icon: BarChart2,
    isActive: (pathname) => pathname.startsWith('/tactics'),
  },
   {
    href: '/sponsorships',
    label: 'Sponsorships',
    icon: Handshake,
    isActive: (pathname) => pathname.startsWith('/sponsorships'),
  },
  {
    href: '/events',
    label: 'Events & Challenges',
    icon: Trophy,
    isActive: (pathname) => pathname.startsWith('/events'),
  },
  {
    href: '/store',
    label: 'Marketplace',
    icon: Store,
    isActive: (pathname) => pathname.startsWith('/store'),
  },
   {
    href: '/orders',
    label: 'Order History',
    icon: Package,
    isActive: (pathname) => pathname.startsWith('/orders'),
  },
  {
    href: '/schedule',
    label: 'My Schedule',
    icon: CalendarDays,
    isActive: (pathname) => pathname === '/schedule',
  },
  {
    href: '/settings',
    label: 'Settings',
    icon: Settings,
    isActive: (pathname) => pathname.startsWith('/settings'),
  },
  {
    href: '/admin/login',
    label: 'Admin',
    icon: Shield,
    isActive: (pathname) => pathname.startsWith('/admin'),
  }
];

export const authLinks: NavLink[] = [
    {
    href: '/login',
    label: 'Login / Sign Up',
    icon: LogIn,
    isActive: (pathname) => pathname.startsWith('/login'),
  }
];
