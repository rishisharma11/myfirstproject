
"use client";

import { Bell, CalendarIcon, PartyPopper, UserCheck, Briefcase, Heart, Handshake, ClipboardList, Trophy, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { useState, useEffect } from "react";
import type { LucideIcon } from 'lucide-react';

// Define a more generic notification type right here
interface Notification {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
}

// A larger pool of potential notifications
const allNotifications: Notification[] = [
    { id: 'n1', icon: CalendarIcon, title: 'Global Soccer Challenge', description: 'Event starts tomorrow!', href: '/events' },
    { id: 'n2', icon: UserCheck, title: 'Connection Accepted', description: 'Kenji Tanaka is now a connection.', href: '/network' },
    { id: 'n3', icon: Briefcase, title: 'New Opportunity Match', description: 'Scout from NY Nets viewed your profile.', href: '/recruitment' },
    { id: 'n4', icon: Heart, title: 'Post Liked', description: 'Maria Rodriguez liked your achievement.', href: '/newsfeed' },
    { id: 'n5', icon: CalendarIcon, title: '30-Day Running Challenge', description: 'Your challenge ends in 3 days!', href: '/events' },
    { id: 'n7', icon: Briefcase, title: 'New Scholarship Added', description: 'NCAA Division I Scholarship matches your sport.', href: '/scholarships' },
    { id: 'n8', icon: Heart, title: 'New Comment', description: 'Coach Smith commented on your post.', href: '/newsfeed' },
    { id: 'n9', icon: CalendarIcon, title: 'Event Update', description: 'The time for "Hoops AI" has changed to 3 PM.', href: '/events' },
    { id: 'n10', icon: Handshake, title: 'Sponsorship Update', description: 'Nike has updated their Elite Athlete Program requirements.', href: '/sponsorships' },
    { id: 'n11', icon: ClipboardList, title: 'New Trial Added', description: 'FC Barcelona just posted new youth academy tryouts.', href: '/trials' },
    { id: 'n12', icon: Trophy, title: 'New Achievement Unlocked', description: 'You unlocked the "Serial Networker" badge!', href: '/profile' },
    { id: 'n13', icon: Award, title: 'New Brand Reward', description: 'Under Armour just added a new offer for athletes!', href: '/store' },
    { id: 'n14', icon: Award, title: 'Claim Your Reward', description: 'Check out the new rewards from New Balance in the store.', href: '/store' }
];

// Function to shuffle an array
const shuffleArray = (array: any[]) => {
    let currentIndex = array.length, randomIndex;
    while (currentIndex !== 0) {
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
        [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }
    return array;
}

export function Notifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    // On component mount, shuffle the notifications and pick a few to display
    const shuffled = shuffleArray([...allNotifications]);
    setNotifications(shuffled.slice(0, 4)); // Show up to 4 random notifications
  }, []);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-10 w-10 rounded-full">
          <Bell className="h-5 w-5" />
          {notifications.length > 0 && (
            <Badge variant="destructive" className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full p-0 text-xs">
              {notifications.length}
            </Badge>
          )}
          <span className="sr-only">View notifications</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-80" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium leading-none">Notifications</p>
            {notifications.length > 0 && <Badge variant="secondary">{notifications.length} new</Badge>}
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          {notifications.length > 0 ? (
            notifications.map((notification) => (
              <Link href={notification.href} key={notification.id} passHref>
                <DropdownMenuItem className="flex items-start gap-3 cursor-pointer p-2">
                   <notification.icon className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                   <div className="flex-1">
                     <p className="font-semibold text-sm">{notification.title}</p>
                     <p className="text-xs text-muted-foreground">
                       {notification.description}
                     </p>
                   </div>
                </DropdownMenuItem>
              </Link>
            ))
          ) : (
            <div className="p-4 text-center text-sm text-muted-foreground">
              <PartyPopper className="w-8 h-8 mx-auto mb-2 text-primary" />
              All caught up!
              <p className="text-xs">No new notifications.</p>
            </div>
          )}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

    