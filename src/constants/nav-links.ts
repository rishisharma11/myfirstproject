
import type { NavLink } from '@/types';
import { LayoutDashboard, Users, Newspaper, CalendarDays, Briefcase, HeartPulse, Store, ClipboardList, User } from 'lucide-react';

export const navLinks: NavLink[] = [
  {
    href: '/',
    label: 'Dashboard',
    icon: LayoutDashboard,
    isActive: (pathname) => pathname === '/',
  },
  {
    href: '/profile',
    label: 'My Profile',
    icon: User,
    isActive: (pathname) => pathname === '/profile',
  },
  {
    href: '/athletes',
    label: 'Athletes',
    icon: Users,
    isActive: (pathname) => pathname.startsWith('/athletes'),
  },
  {
    href: '/newsfeed',
    label: 'Newsfeed',
    icon: Newspaper,
    isActive: (pathname) => pathname === '/newsfeed',
  },
  {
    href: '/schedule',
    label: 'Schedule',
    icon: CalendarDays,
    isActive: (pathname) => pathname === '/schedule',
  },
  {
    href: '/recruitment',
    label: 'Recruitment',
    icon: Briefcase, 
    isActive: (pathname) => pathname === '/recruitment',
  },
    {
    href: '/trials',
    label: 'Trials',
    icon: ClipboardList,
    isActive: (pathname) => pathname === '/trials',
  },
  {
    href: '/store',
    label: 'Store',
    icon: Store,
    isActive: (pathname) => pathname.startsWith('/store'),
  },
  {
    href: '/fitness-tracking',
    label: 'Fitness Tracking',
    icon: HeartPulse,
    isActive: (pathname) => pathname === '/fitness-tracking',
  },
];
