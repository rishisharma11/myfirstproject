
"use client";

import React, { useState, useEffect, useRef } from 'react';
import type { Athlete, Post, CalendarEvent } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User, BarChart3, Calendar, Compass, Sparkles, Newspaper, UserPlus, Briefcase, Network as NetworkIcon } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { format } from 'date-fns';
import { athleteProfileSummary, type AthleteProfileSummaryInput, type AthleteProfileSummaryOutput } from "@/ai/flows/athlete-profile-summary";
import { PostCard } from '@/components/newsfeed/news-card';


// Mock data for the current user, presented as an athlete profile
const mockUserAsAthlete: Athlete = {
  id: "user-01",
  name: "SpotIn User",
  role: "Athlete",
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

// A much larger pool of mock posts for a dynamic, random feed
const allMockPosts: Post[] = [
  { id: "1", user: { name: "Rohan Kumar", avatarUrl: "https://placehold.co/100x100.png?a=7", handle: "rohan_k" }, timestamp: "2h ago", content: "So proud to have won the All India Inter-University Sepak Takraw Championship! It was an incredible season with the team. Couldn't have done it without them. #SepakTakraw #Champions", imageUrl: "https://storage.googleapis.com/aichat-user-images-prod/6ad5d8c6-a675-430c-ab22-2a738c62c2f0", aiHint: "athlete trophy", likes: 180, comments: 18 },
  { id: "2", user: { name: "Maria Rodriguez", avatarUrl: "https://placehold.co/100x100.png?a=2", handle: "maria_r" }, timestamp: "5h ago", content: "New personal best in the 100m sprint today! All the hard work is paying off. #trackandfield #sprint", imageUrl: "https://placehold.co/600x600.png?p=2", aiHint: "runner crossing finish", likes: 230, comments: 25 },
  { id: "3", user: { name: "Coach John Smith", avatarUrl: "https://placehold.co/100x100.png?c=1", handle: "coachsmith" }, timestamp: "1d ago", content: "Great training session with the team today. Everyone is looking sharp for the upcoming game.", likes: 88, comments: 5 },
  { id: "4", user: { name: "Chloe Dubois", avatarUrl: "https://placehold.co/100x100.png?a=4", handle: "chloe_d_tennis" }, timestamp: "3d ago", content: "Signed my first professional contract! A dream come true. Thank you to my family, coaches, and everyone who supported me.", imageUrl: "https://placehold.co/600x600.png?p=3", aiHint: "athlete signing contract", likes: 540, comments: 88 },
  { id: "5", user: { name: "Kenji Tanaka", avatarUrl: "https://placehold.co/100x100.png?a=3", handle: "kenji_swim" }, timestamp: "8h ago", content: "Early morning practice. The water was cold but the sunrise was worth it! #swimming #grind", imageUrl: "https://placehold.co/600x600.png?p=4", aiHint: "swimming pool sunrise", likes: 112, comments: 12 },
  { id: "6", user: { name: "Aisha Khan", avatarUrl: "https://placehold.co/100x100.png?a=6", handle: "aisha_cricket" }, timestamp: "12h ago", content: "Just hit a century in the regional tournament! What a feeling! Thanks for all the support.", imageUrl: "https://placehold.co/600x600.png?p=5", aiHint: "cricket bat ball", likes: 350, comments: 45 },
  { id: "7", user: { name: "David Miller", avatarUrl: "https://placehold.co/100x100.png?a=5", handle: "dmiller_qb" }, timestamp: "18h ago", content: "Film study session. Breaking down last week's game to find areas for improvement. The work never stops.", likes: 75, comments: 9 },
  { id: "8", user: { name: "Sophie Dubois", avatarUrl: "https://placehold.co/100x100.png?c=4", handle: "coach_sophie" }, timestamp: "2d ago", content: "Proud of my client for hitting a new PR on her deadlift! It's all about consistency and trusting the process. #coaching #strength", imageUrl: "https://placehold.co/600x600.png?p=6", aiHint: "gym weightlifting", likes: 95, comments: 15 },
  { id: "9", user: { name: 'Alex Johnson', avatarUrl: 'https://placehold.co/100x100.png?a=1', handle: 'alexj_bball' }, timestamp: "3d ago", content: "Another tough game, another win. We fought hard as a team. On to the next one!", imageUrl: "https://placehold.co/600x600.png?p=1", aiHint: "basketball game action", likes: 210, comments: 33 },
];


const mockUpcomingEvents: CalendarEvent[] = [
  { id: "1", title: "Morning Practice Session", date: new Date(2024, 7, 15, 9, 0, 0), description: "Focus on drills and team strategy.", type: "practice" },
  { id: "2", title: "Game vs. Rivals", date: new Date(2024, 7, 17, 15, 0, 0), description: "Championship qualifying match.", type: "game" },
];

const mockRecommendations = [
  { type: 'athlete', name: 'Maria Rodriguez', description: 'Top-ranked striker in your region.', href: '/athletes/2', icon: UserPlus },
  { type: 'coach', name: 'Coach Ava Johnson', description: 'Specializes in strength & conditioning for your sport.', href: '/network', icon: NetworkIcon },
  { type: 'opportunity', name: 'Pro Basketball Player', description: 'New York Nets are hiring for your position.', href: '/recruitment', icon: Briefcase },
];


export default function DashboardPage() {
    const [user, setUser] = useState<Athlete>(mockUserAsAthlete);
    const [summary, setSummary] = useState<AthleteProfileSummaryOutput | null>(null);
    const [posts, setPosts] = useState<Post[]>([]);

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

    // Shuffle and set posts on initial client render for a dynamic feed
    useEffect(() => {
        // Simple shuffle function
        const shuffle = (array: Post[]) => {
            let currentIndex = array.length, randomIndex;
            while (currentIndex !== 0) {
                randomIndex = Math.floor(Math.random() * currentIndex);
                currentIndex--;
                [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
            }
            return array;
        }
        setPosts(shuffle([...allMockPosts]));
    }, []);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-8">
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

            <section className="space-y-6">
                 <CardHeader className="px-0">
                    <CardTitle className="font-headline text-2xl flex items-center">
                        <Newspaper className="w-7 h-7 mr-3 text-primary" />
                        Community Newsfeed
                    </CardTitle>
                </CardHeader>
                {posts.map(post => (
                    <PostCard key={post.id} post={post} />
                ))}
            </section>
        </div>
        <div className="lg:col-span-1 space-y-8 sticky top-24">
            {/* Recommendations */}
            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-xl flex items-center gap-2">
                  <Sparkles className="text-primary"/>Recommended For You
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {mockRecommendations.map(rec => (
                    <li key={rec.name} className="flex items-start gap-4">
                      <div className="bg-accent/20 p-2 rounded-full">
                         <rec.icon className="w-5 h-5 text-accent" />
                      </div>
                      <div className="flex-1">
                          <p className="font-semibold">{rec.name}</p>
                          <p className="text-sm text-muted-foreground">{rec.description}</p>
                      </div>
                      <Button asChild size="sm" variant="outline">
                        <Link href={rec.href}>View</Link>
                      </Button>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Key Stats */}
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
        </div>
      </div>
    </div>
  );
}
