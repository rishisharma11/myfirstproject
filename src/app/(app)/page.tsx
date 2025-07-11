
"use client";

import React, { useState, useEffect } from 'react';
import type { Athlete, Post, CalendarEvent } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ArrowRight, BarChart3, Bell, Calendar, Compass, ListChecks, Newspaper, Sparkles, User, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import { athleteProfileSummary, type AthleteProfileSummaryInput, type AthleteProfileSummaryOutput } from "@/ai/flows/athlete-profile-summary";


// Mock data for the current user, presented as an athlete profile
const mockUserAsAthlete: Athlete = {
  id: "user-01",
  name: "SpotIn User",
  sport: "Decathlon",
  profilePictureUrl: "https://placehold.co/100x100.png",
  location: "Cyberspace",
  keyStats: [ { label: "Profiles Viewed", value: 128 }, { label: "Activities Logged", value: 42 }, { label: "Matches Assessed", value: 15 }, ],
  bio: "A dedicated user of the SpotIn platform, demonstrating versatility and a can-do attitude. Ready to take on any challenge and connect with the world of sports.",
  achievements: ["Early Adopter Award", "Top Contributor 2024", "Bug Squasher Badge"],
  recruitmentInfo: "Open to collaboration and new feature suggestions.",
  skills: ["Problem Solving", "UI/UX Feedback", "Feature Testing", "Enthusiasm"],
  currentClub: "SpotIn Core Team",
  previousExperience: [{ team: "Beta Testers United", period: "2023", achievements: ["Provided key feedback for initial launch"] }],
};

const mockRecentPosts: Post[] = [
    { id: "1", user: { name: "Rohan Kumar", avatarUrl: "https://placehold.co/100x100.png?a=7", handle: "rohan_k" }, timestamp: "2h ago", content: "So proud to have won the All India Inter-University Sepak Takraw Championship!", imageUrl: "https://storage.googleapis.com/aichat-user-images-prod/6ad5d8c6-a675-430c-ab22-2a738c62c2f0", aiHint: "athlete trophy", likes: 180, comments: 18 },
    { id: "2", user: { name: "Maria Rodriguez", avatarUrl: "https://placehold.co/100x100.png?a=2", handle: "maria_r" }, timestamp: "5h ago", content: "New personal best in the 100m sprint today! #trackandfield", likes: 230, comments: 25 },
];

const mockRecentConnections = [
    { name: 'Kenji Tanaka', avatarUrl: 'https://placehold.co/100x100.png?a=3', handle: 'kenji_swim', sport: 'Swimming' },
    { name: 'Aisha Khan', avatarUrl: 'https://placehold.co/100x100.png?a=6', handle: 'aisha_cricket', sport: 'Cricket' },
];

const mockUpcomingEvents: CalendarEvent[] = [
  { id: "1", title: "Morning Practice Session", date: new Date(2024, 7, 15, 9, 0, 0), description: "Focus on drills and team strategy.", type: "practice" },
  { id: "2", title: "Game vs. Rivals", date: new Date(2024, 7, 17, 15, 0, 0), description: "Championship qualifying match.", type: "game" },
];


export default function DashboardPage() {
    const { toast } = useToast();
    const [user, setUser] = useState<Athlete>(mockUserAsAthlete);
    const [summary, setSummary] = useState<AthleteProfileSummaryOutput | null>(null);

    useEffect(() => {
        const generateInitialSummary = async () => {
             try {
                const input: AthleteProfileSummaryInput = {
                    name: user.name,
                    sport: user.sport,
                    achievements: user.achievements?.join(', ') || 'N/A',
                    skills: user.skills?.join(', ') || 'N/A',
                    recruitmentInformation: user.recruitmentInfo || 'N/A',
                };
                const result = await athleteProfileSummary(input);
                setSummary(result);
            } catch (error) {
                console.error("Failed to generate initial summary", error);
                // Don't show a toast for initial load failure
            }
        };
        generateInitialSummary();
    }, [user]);

  return (
    <div className="space-y-8">
      {/* Welcome and Profile Summary Card */}
      <Card className="bg-gradient-to-r from-primary/10 to-accent/10">
        <CardContent className="p-6 flex flex-col md:flex-row items-center gap-6">
          <Avatar className="w-24 h-24 border-4 border-background shadow-lg">
            <AvatarImage src={user.profilePictureUrl} alt={user.name} />
            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1 text-center md:text-left">
            <h1 className="font-headline text-3xl font-bold">Welcome back, {user.name.split(' ')[0]}!</h1>
            <p className="text-muted-foreground mt-1">Here's a snapshot of your athletic journey today.</p>
            {summary && (
                 <div className="mt-4">
                    <div className="flex items-center gap-3 justify-center md:justify-start">
                         <Sparkles className="w-5 h-5 text-primary" />
                         <span className="text-sm font-medium text-primary/80">AI Profile Score:</span>
                         <Progress value={summary.profileScore} className="h-2.5 w-32" />
                         <span className="text-lg font-bold text-primary">{summary.profileScore}</span>
                    </div>
                 </div>
            )}
          </div>
          <Button asChild className="shrink-0">
            <Link href="/profile">
              <User className="mr-2 h-4 w-4" /> View My Profile
            </Link>
          </Button>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Quick Stats */}
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-xl flex items-center gap-2"><BarChart3 className="text-primary"/>Key Stats</CardTitle>
          </CardHeader>
          <CardContent>
             <ul className="space-y-3">
              {user.keyStats.map(stat => (
                <li key={stat.label} className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">{stat.label}</span>
                  <span className="font-semibold text-foreground">{stat.value}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Upcoming Events */}
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-xl flex items-center gap-2"><Calendar className="text-primary"/>Upcoming Events</CardTitle>
          </CardHeader>
          <CardContent>
            {mockUpcomingEvents.length > 0 ? (
                <ul className="space-y-3">
                    {mockUpcomingEvents.map(event => (
                        <li key={event.id} className="text-sm">
                            <p className="font-semibold">{event.title}</p>
                            <p className="text-muted-foreground">{format(event.date, 'MMM d, p')}</p>
                        </li>
                    ))}
                </ul>
            ) : <p className="text-sm text-muted-foreground">No upcoming events.</p>}
          </CardContent>
        </Card>

        {/* Quick Actions */}
         <Card>
          <CardHeader>
            <CardTitle className="font-headline text-xl flex items-center gap-2"><Compass className="text-primary"/>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <Button asChild variant="outline"><Link href="/performance">Log Activity</Link></Button>
            <Button asChild variant="outline"><Link href="/athletes">Discover Athletes</Link></Button>
             <Button asChild variant="outline"><Link href="/recruitment">Find Opportunities</Link></Button>
          </CardContent>
        </Card>

        {/* Recent Newsfeed */}
        <Card className="lg:col-span-2">
           <CardHeader className="flex flex-row justify-between items-center">
            <CardTitle className="font-headline text-xl flex items-center gap-2"><Newspaper className="text-primary"/>Recent News</CardTitle>
            <Button asChild variant="ghost" size="sm">
                <Link href="/newsfeed">View All <ArrowRight className="ml-1.5 h-4 w-4"/></Link>
            </Button>
          </CardHeader>
           <CardContent>
             <ul className="divide-y">
                {mockRecentPosts.map(post => (
                    <li key={post.id} className="py-3 flex items-center gap-4">
                        <Avatar>
                            <AvatarImage src={post.user.avatarUrl} alt={post.user.name} />
                            <AvatarFallback>{post.user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                            <p className="text-sm"><span className="font-semibold">{post.user.name}</span> posted an achievement.</p>
                            <p className="text-xs text-muted-foreground">{post.timestamp}</p>
                        </div>
                         <Button asChild variant="secondary" size="sm">
                            <Link href="/newsfeed">View</Link>
                        </Button>
                    </li>
                ))}
             </ul>
           </CardContent>
        </Card>

        {/* Recent Connections */}
        <Card>
             <CardHeader className="flex flex-row justify-between items-center">
                <CardTitle className="font-headline text-xl flex items-center gap-2"><Users className="text-primary"/>New Connections</CardTitle>
                <Button asChild variant="ghost" size="sm">
                    <Link href="/network">View All <ArrowRight className="ml-1.5 h-4 w-4"/></Link>
                </Button>
             </CardHeader>
             <CardContent>
                <ul className="divide-y">
                    {mockRecentConnections.map(conn => (
                        <li key={conn.handle} className="py-3 flex items-center gap-4">
                            <Avatar>
                                <AvatarImage src={conn.avatarUrl} alt={conn.name} />
                                <AvatarFallback>{conn.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold text-sm">{conn.name}</p>
                                <p className="text-xs text-muted-foreground">{conn.sport}</p>
                            </div>
                        </li>
                    ))}
                </ul>
             </CardContent>
        </Card>
      </div>
    </div>
  );
}
