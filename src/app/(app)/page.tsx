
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

const coreFeatures = [
    {
      icon: Users,
      title: "Athlete Profiles",
      description: "Explore detailed athlete portfolios.",
      href: "/athletes",
      linkText: "Discover Athletes",
    },
    {
      icon: Network,
      title: "Coach & Mentor Network",
      description: "Connect with professional coaches.",
      href: "/network",
      linkText: "Find a Coach",
    },
    {
      icon: HeartPulse,
      title: "Fitness & Health",
      description: "Log and monitor your daily activities.",
      href: "/fitness-tracking",
      linkText: "Track Fitness",
    },
    {
      icon: Briefcase,
      title: "Recruitment Opportunities",
      description: "Find and apply to recruitment opportunities.",
      href: "/recruitment",
      linkText: "View Opportunities",
    },
    {
      icon: GraduationCap,
      title: "Scholarships",
      description: "Find athletic and academic scholarships.",
      href: "/scholarships",
      linkText: "Find Scholarships",
    },
     {
      icon: ClipboardList,
      title: "Trials & Academies",
      description: "Find and apply for sports trials and academy entries.",
      href: "/trials",
      linkText: "View Opportunities",
    },
    {
       icon: LayoutGrid,
      title: "Tactical Analysis",
      description: "Visualize and analyze team tactics.",
      href: "/tactics",
      linkText: "Analyze Tactics",
    },
    {
      icon: Handshake,
      title: "Sponsorships",
      description: "Connect with brands for deals.",
      href: "/sponsorships",
      linkText: "Find Sponsors",
    },
     {
      icon: Trophy,
      title: "Events & Challenges",
      description: "Compete in online events.",
      href: "/events",
      linkText: "Join Events",
    },
    {
      icon: Newspaper,
      title: "Community Newsfeed",
      description: "Share achievements and connect.",
      href: "/newsfeed",
      linkText: "Go to Feed",
    },
    {
      icon: Store,
      title: "Marketplace",
      description: "Shop for apparel and equipment.",
      href: "/store",
      linkText: "Go to Store",
    },
     {
      icon: CalendarDays,
      title: "My Schedule",
      description: "Manage your personal events.",
      href: "/schedule",
      linkText: "View Schedule",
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
      { id: "1", title: "Morning Practice Session", date: new Date(new Date().setDate(today.getDate() + 1)), description: "Focus on drills and team strategy.", type: "practice" },
      { id: "2", title: "Game vs. Rivals", date: new Date(new Date().setDate(today.getDate() + 3)), description: "Championship qualifying match.", type: "game" },
      { id: "3", title: "Team Meeting", date: new Date(new Date().setDate(today.getDate() + 5)), description: "Discuss upcoming tournament.", type: "meeting" },
    ];
    setEvents(mockEventsData);
    setIsClient(true);
  }, []);

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
            <h1 className="font-headline text-3xl md:text-4xl font-bold text-foreground">
                Welcome back, {mockUser.name.split(' ')[0]}!
            </h1>
            <p className="text-muted-foreground mt-1">Here's your summary for today. Let's make it a great one.</p>
        </div>
        <div className="flex items-center gap-2">
            <Button asChild variant="outline">
              <Link href="/overview">
                  <Compass className="mr-2 h-5 w-5"/>
                  Platform Overview
              </Link>
            </Button>
            <Button asChild>
                <Link href="/fitness-tracking">
                    <PlusCircle className="mr-2 h-5 w-5"/>
                    Log an Activity
                </Link>
            </Button>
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
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Upcoming Schedule */}
        <div className="lg:col-span-1 space-y-8">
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
                                    <div className="flex flex-col items-center">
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
                        <p className="text-muted-foreground text-sm">No upcoming events. Time to plan!</p>
                    )}
                </CardContent>
            </Card>
        </div>

        {/* Right Column: Explore Ecosystem */}
        <div className="lg:col-span-2">
           <Card>
                <CardHeader>
                     <CardTitle className="font-headline text-2xl">Explore The Ecosystem</CardTitle>
                    <CardDescription>All your tools and resources in one place.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                    {coreFeatures.map((feature) => (
                        <Link href={feature.href} key={feature.title} className="group">
                             <div className="p-4 rounded-lg border bg-card hover:bg-muted/50 hover:shadow-md transition-all h-full flex flex-col">
                                <feature.icon className="w-8 h-8 text-accent mb-3" />
                                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{feature.title}</h3>
                                <p className="text-sm text-muted-foreground mt-1 flex-grow">{feature.description}</p>
                                <div className="text-sm font-medium text-primary mt-3 flex items-center">
                                    {feature.linkText} <ArrowRight className="w-4 h-4 ml-1 opacity-0 group-hover:opacity-100 transition-opacity"/>
                                </div>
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
