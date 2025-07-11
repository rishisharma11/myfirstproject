
"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Users, Briefcase, HeartPulse, Store, ClipboardList, Network, Handshake, Trophy, CalendarDays, Newspaper, GraduationCap, LayoutGrid, ArrowRight, Activity, PlusCircle, Compass, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import type { CalendarEvent } from "@/types";

// Mock data for user and events
const mockUser = {
  name: "Alex Johnson",
  avatarUrl: "https://placehold.co/100x100.png?a=1",
};

const quickStats = [
    {
        icon: Activity,
        label: "Activities Logged",
        value: "42",
        change: "+5 this week",
    },
    {
        icon: Users,
        label: "Profiles Viewed",
        value: "128",
        change: "+12 this week",
    },
    {
        icon: Briefcase,
        label: "Opportunities Matched",
        value: "15",
        change: "+2 this week",
    }
];

const primaryActions = [
    {
      icon: PlusCircle,
      title: "Log an Activity",
      description: "Record a new workout or session.",
      href: "/fitness-tracking",
    },
    {
      icon: Users,
      title: "Discover Athletes",
      description: "Explore profiles of other athletes.",
      href: "/athletes",
    },
     {
      icon: Briefcase,
      title: "Find Opportunities",
      description: "Search for recruitment openings.",
      href: "/recruitment",
    },
    {
      icon: Compass,
      title: "Platform Overview",
      description: "Get a tour of all features.",
      href: "/overview",
    },
]

const coreFeatures = [
    {
      icon: Network,
      title: "Coach & Mentor Network",
      href: "/network",
    },
    {
      icon: GraduationCap,
      title: "Scholarships",
      href: "/scholarships",
    },
    {
      icon: ClipboardList,
      title: "Trials & Academies",
      href: "/trials",
    },
    {
       icon: LayoutGrid,
      title: "Tactical Analysis",
      href: "/tactics",
    },
    {
      icon: Handshake,
      title: "Sponsorships",
      href: "/sponsorships",
    },
     {
      icon: Trophy,
      title: "Events & Challenges",
      href: "/events",
    },
    {
      icon: Newspaper,
      title: "Community Newsfeed",
      href: "/newsfeed",
    },
    {
      icon: Store,
      title: "Marketplace",
      href: "/store",
    },
     {
      icon: CalendarDays,
      title: "My Schedule",
      href: "/schedule",
    },
];

const getEventTypeStyles = (type: CalendarEvent['type']) => {
    switch (type) {
      case 'practice': return "bg-blue-100 text-blue-700 border-blue-300";
      case 'game': return "bg-green-100 text-green-700 border-green-300";
      case 'meeting': return "bg-yellow-100 text-yellow-700 border-yellow-300";
      case 'reminder': return "bg-purple-100 text-purple-700 border-purple-300";
      default: return "bg-gray-100 text-gray-700 border-gray-300";
    }
};

export default function DashboardPage() {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    const today = new Date();
    const mockEventsData: CalendarEvent[] = [
      { id: "1", title: "Morning Practice Session", date: new Date(new Date(2024, 6, 29).setHours(9,0,0)), description: "Focus on drills and team strategy.", type: "practice" },
      { id: "2", title: "Game vs. Rivals", date: new Date(new Date(2024, 6, 31).setHours(15,0,0)), description: "Championship qualifying match.", type: "game" },
      { id: "3", title: "Team Meeting", date: new Date(new Date(2024, 7, 2).setHours(11,0,0)), description: "Discuss upcoming tournament.", type: "meeting" },
    ];
    setEvents(mockEventsData);
    setIsClient(true);
  }, []);

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <section>
        <div>
            <h1 className="font-headline text-3xl md:text-4xl font-bold text-foreground">
                Welcome back, {mockUser.name.split(' ')[0]}!
            </h1>
            <p className="text-muted-foreground mt-1">Here's your summary for today. Let's make it a great one.</p>
        </div>
      </section>

      {/* Quick Stats */}
      <section>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {quickStats.map(stat => (
                <Card key={stat.label}>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
                        <stat.icon className="w-5 h-5 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-primary">{stat.value}</div>
                        <p className="text-xs text-muted-foreground">{stat.change}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
      </section>

      {/* Main Grid: Schedule and Features */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-8">
          <Card>
              <CardHeader>
                  <CardTitle className="font-headline text-2xl">Upcoming Schedule</CardTitle>
                  <CardDescription>What's next on your agenda.</CardDescription>
              </CardHeader>
              <CardContent>
                  {!isClient ? (
                     <div className="flex items-center justify-center h-24">
                        <Loader2 className="w-6 h-6 animate-spin text-primary" />
                     </div>
                  ) : events.length > 0 ? (
                      <ul className="space-y-4">
                          {events.map(event => (
                              <li key={event.id} className="flex items-start gap-4">
                                  <div className="flex flex-col items-center pt-1">
                                      <div className="font-bold text-lg text-primary">{format(event.date, 'dd')}</div>
                                      <div className="text-xs text-muted-foreground uppercase">{format(event.date, 'MMM')}</div>
                                  </div>
                                  <div className="flex-1 border-l-2 border-primary/20 pl-4">
                                      <p className="font-semibold">{event.title}</p>
                                      <p className="text-sm text-muted-foreground">{format(event.date, 'p')}</p>
                                      <Badge variant="outline" className={`mt-1 capitalize text-xs ${getEventTypeStyles(event.type)}`}>{event.type}</Badge>
                                  </div>
                              </li>
                          ))}
                      </ul>
                  ) : (
                      <p className="text-muted-foreground text-sm text-center py-4">No upcoming events. Time to plan!</p>
                  )}
              </CardContent>
          </Card>
          <Card>
             <CardHeader>
                  <CardTitle className="font-headline text-2xl">Quick Actions</CardTitle>
                  <CardDescription>Your most common tasks, one click away.</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {primaryActions.map((action) => (
                  <Link href={action.href} key={action.title} className="group">
                    <div className="p-4 rounded-lg border bg-card hover:bg-muted/50 hover:shadow-md transition-all h-full flex flex-col justify-center">
                        <action.icon className="w-8 h-8 text-accent mb-2" />
                        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{action.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{action.description}</p>
                    </div>
                  </Link>
                ))}
              </CardContent>
          </Card>
        </div>

        <div>
           <Card>
                <CardHeader>
                     <CardTitle className="font-headline text-2xl">Explore The Ecosystem</CardTitle>
                    <CardDescription>All your tools and resources in one place.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-2">
                    {coreFeatures.map((feature) => (
                        <Link href={feature.href} key={feature.title} className="group">
                             <div className="p-3 rounded-lg border bg-card hover:bg-muted/50 transition-all h-full flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                  <div className="p-2 bg-primary/10 rounded-md">
                                    <feature.icon className="w-6 h-6 text-primary" />
                                  </div>
                                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{feature.title}</h3>
                                </div>
                                <ArrowRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all"/>
                            </div>
                        </Link>
                    ))}
                    </div>
                </CardContent>
           </Card>
        </div>
      </div>
    </div>
  );
}
