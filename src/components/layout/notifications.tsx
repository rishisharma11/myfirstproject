"use client";

import { Bell, CalendarIcon, PartyPopper } from "lucide-react";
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
import type { SportingEvent } from "@/types";
import { format } from "date-fns";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

// Mock data for events - In a real app, this would be fetched
const mockEvents: SportingEvent[] = [
  { id: 'e1', title: 'Global Soccer Challenge', description: 'An online tournament for amateur soccer teams worldwide.', sport: 'Soccer', date: new Date(2024, 9, 5), location: 'Online', type: 'Tournament', imageUrl: 'https://placehold.co/400x225.png?e=1', url: '#', aiHint: 'soccer game' },
  { id: 'e2', title: '30-Day Running Challenge', description: 'Track your runs for 30 days and compete on a global leaderboard.', sport: 'Running', date: new Date(2024, 8, 1), location: 'Online', type: 'Challenge', imageUrl: 'https://placehold.co/400x225.png?e=2', url: '#', aiHint: 'runner silhouette' },
  { id: 'e3', title: 'The Art of the Serve: Tennis Webinar', description: 'Join tennis legend Andre Agassi for a live webinar on mastering your serve.', sport: 'Tennis', date: new Date(2024, 8, 25), location: 'Online', type: 'Webinar', imageUrl: 'https://placehold.co/400x225.png?e=3', url: '#', aiHint: 'tennis racket' },
];

export function Notifications() {
  const upcomingEvents = mockEvents.filter(event => event.date > new Date()).sort((a, b) => a.date.getTime() - b.date.getTime());

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-10 w-10 rounded-full">
          <Bell className="h-5 w-5" />
          {upcomingEvents.length > 0 && (
            <Badge variant="destructive" className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full p-0 text-xs">
              {upcomingEvents.length}
            </Badge>
          )}
          <span className="sr-only">View notifications</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-80" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium leading-none">Upcoming Events</p>
            <Badge variant="secondary">{upcomingEvents.length} new</Badge>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          {upcomingEvents.length > 0 ? (
            upcomingEvents.map((event) => (
              <Link href="/events" key={event.id} passHref>
                <DropdownMenuItem className="flex flex-col items-start gap-1 cursor-pointer">
                  <p className="font-semibold">{event.title}</p>
                  <p className="text-xs text-muted-foreground flex items-center">
                    <CalendarIcon className="w-3 h-3 mr-1.5" />
                    {format(event.date, "PPP")} - {event.sport}
                  </p>
                </DropdownMenuItem>
              </Link>
            ))
          ) : (
            <div className="p-4 text-center text-sm text-muted-foreground">
              <PartyPopper className="w-8 h-8 mx-auto mb-2 text-primary" />
              All caught up!
              <p className="text-xs">No upcoming events.</p>
            </div>
          )}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
