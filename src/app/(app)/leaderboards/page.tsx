
"use client";

import React, { useMemo } from 'react';
import type { Athlete } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Crown, Flame, Star, TrendingUp } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

// Using existing mock athletes and adding some leaderboard-specific scores
const mockLeaderboardAthletes: (Athlete & { fitnessScore: number, activitiesLogged: number, endorsementCount: number })[] = [
  { id: "1", name: "Alex Johnson", sport: "Basketball", position: "Point Guard", profilePictureUrl: "https://placehold.co/100x100.png?a=1", location: "New York, USA", keyStats: [{ label: "Points/Game", value: 25.5 }], fitnessScore: 98, activitiesLogged: 55, endorsementCount: 95 },
  { id: "2", name: "Maria Rodriguez", sport: "Soccer", position: "Striker", profilePictureUrl: "https://placehold.co/100x100.png?a=2", location: "Madrid, Spain", keyStats: [{ label: "Goals", value: 18 }], fitnessScore: 95, activitiesLogged: 62, endorsementCount: 205 },
  { id: "3", name: "Kenji Tanaka", sport: "Swimming", position: "Freestyle", profilePictureUrl: "https://placehold.co/100x100.png?a=3", location: "Tokyo, Japan", keyStats: [{ label: "100m Freestyle", value: "48.5s" }], fitnessScore: 92, activitiesLogged: 78, endorsementCount: 50 },
  { id: "4", name: "Chloe Dubois", sport: "Tennis", position: "Right-handed", profilePictureUrl: "https://placehold.co/100x100.png?a=4", location: "Paris, France", keyStats: [{ label: "WTA Ranking", value: 32 }], fitnessScore: 96, activitiesLogged: 45, endorsementCount: 88 },
  { id: "5", name: "David Miller", sport: "American Football", position: "Quarterback", profilePictureUrl: "https://placehold.co/100x100.png?a=5", location: "Texas, USA", keyStats: [{ label: "Passing Yards", value: 3200 }], fitnessScore: 89, activitiesLogged: 38, endorsementCount: 150 },
  { id: "6", name: "Aisha Khan", sport: "Cricket", position: "Batsman", profilePictureUrl: "https://placehold.co/100x100.png?a=6", location: "Mumbai, India", keyStats: [{ label: "Batting Avg", value: 45.7 }], fitnessScore: 91, activitiesLogged: 51, endorsementCount: 180 },
];

const athleteOfTheMonth = mockLeaderboardAthletes[1]; // Maria Rodriguez

const LeaderboardRow = ({ athlete, rank, score, scoreLabel }: { athlete: any, rank: number, score: number, scoreLabel: string }) => {
  const rankColors = ["text-yellow-500", "text-gray-400", "text-amber-700"];
  
  return (
    <div className="flex items-center gap-4 p-2 rounded-lg hover:bg-muted/50 transition-colors">
      <div className={`w-8 text-center font-bold text-lg ${rankColors[rank-1] || 'text-muted-foreground'}`}>{rank}</div>
      <Avatar>
        <AvatarImage src={athlete.profilePictureUrl} alt={athlete.name} data-ai-hint="athlete avatar" />
        <AvatarFallback>{athlete.name.charAt(0)}</AvatarFallback>
      </Avatar>
      <div className="flex-1">
        <Link href={`/athletes/${athlete.id}`} className="font-semibold hover:underline">{athlete.name}</Link>
        <p className="text-sm text-muted-foreground">{athlete.sport}</p>
      </div>
      <div className="text-right">
        <p className="font-bold text-primary">{score.toLocaleString()}</p>
        <p className="text-xs text-muted-foreground">{scoreLabel}</p>
      </div>
    </div>
  );
};


export default function LeaderboardsPage() {

  const leaderboards = useMemo(() => ({
    endorsements: [...mockLeaderboardAthletes].sort((a, b) => b.endorsementCount - a.endorsementCount),
    activity: [...mockLeaderboardAthletes].sort((a, b) => b.activitiesLogged - a.activitiesLogged),
    performance: [...mockLeaderboardAthletes].sort((a, b) => b.fitnessScore - a.fitnessScore),
  }), []);


  return (
    <div className="space-y-8">
      <section>
        <h1 className="font-headline text-4xl font-bold mb-2 text-primary flex items-center">
          <TrendingUp className="w-10 h-10 mr-3" />
          Leaderboards & Spotlights
        </h1>
        <p className="text-muted-foreground mb-6">Recognizing top performers and community leaders.</p>
      </section>

      <section>
        <Card className="relative overflow-hidden bg-gradient-to-r from-primary via-primary/80 to-accent">
            <CardContent className="p-0">
                <div className="grid grid-cols-1 md:grid-cols-2">
                    <div className="p-8 text-white flex flex-col justify-center">
                        <h2 className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                            <Crown className="w-5 h-5"/> Athlete of the Month
                        </h2>
                        <h3 className="font-headline text-4xl md:text-5xl font-bold mt-2">{athleteOfTheMonth.name}</h3>
                        <p className="mt-4 text-lg text-primary-foreground/90">
                           For her exceptional performance, dedication, and community spirit, Maria has earned this month's top spot!
                        </p>
                        <Button asChild variant="secondary" className="mt-6 w-fit">
                            <Link href={`/athletes/${athleteOfTheMonth.id}`}>View Profile</Link>
                        </Button>
                    </div>
                    <div className="relative h-64 md:h-auto">
                         <Image
                            src={athleteOfTheMonth.profilePictureUrl}
                            alt={athleteOfTheMonth.name}
                            fill
                            className="object-cover"
                            data-ai-hint="athlete of the month portrait"
                         />
                         <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent md:bg-gradient-to-r md:from-black/40 md:to-transparent"></div>
                    </div>
                </div>
            </CardContent>
        </Card>
      </section>

      <section>
         <Tabs defaultValue="endorsements" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="endorsements"><Star className="w-4 h-4 mr-2"/> Most Endorsed</TabsTrigger>
              <TabsTrigger value="activity"><Flame className="w-4 h-4 mr-2"/> Most Active</TabsTrigger>
              <TabsTrigger value="performance"><TrendingUp className="w-4 h-4 mr-2"/> Top Performers</TabsTrigger>
            </TabsList>

            <TabsContent value="endorsements" className="mt-4">
              <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Most Endorsed Athletes</CardTitle>
                    <CardDescription>Athletes with the most skill endorsements from the community.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                    {leaderboards.endorsements.map((athlete, index) => (
                        <LeaderboardRow key={athlete.id} athlete={athlete} rank={index + 1} score={athlete.endorsementCount} scoreLabel="Endorsements" />
                    ))}
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="activity" className="mt-4">
              <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Most Active Athletes</CardTitle>
                    <CardDescription>Athletes who have logged the most activities this month.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                    {leaderboards.activity.map((athlete, index) => (
                        <LeaderboardRow key={athlete.id} athlete={athlete} rank={index + 1} score={athlete.activitiesLogged} scoreLabel="Activities Logged" />
                    ))}
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="performance" className="mt-4">
              <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Top Performers</CardTitle>
                    <CardDescription>Athletes with the highest overall fitness and performance scores.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                     {leaderboards.performance.map((athlete, index) => (
                        <LeaderboardRow key={athlete.id} athlete={athlete} rank={index + 1} score={athlete.fitnessScore} scoreLabel="Fitness Score" />
                    ))}
                </CardContent>
              </Card>
            </TabsContent>

          </Tabs>
      </section>
    </div>
  );
}
