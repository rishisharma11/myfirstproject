"use client";

import { useState, useEffect } from "react";
import type { Athlete, AthleteProfileSummaryInput } from "@/types";
import { athleteProfileSummary, type AthleteProfileSummaryOutput } from "@/ai/flows/athlete-profile-summary";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart3, Briefcase, CalendarClock, FileText, Info, Loader2, MapPin, Medal, ShieldCheck, Sparkles, UserCircle, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { AthleteStatsGraph } from "@/components/athletes/athlete-stats-graph";
import { Progress } from "@/components/ui/progress";
import { Label } from "@/components/ui/label";

// Mock data for a single athlete
const mockAthletes: Athlete[] = [
  { id: "1", name: "Alex Johnson", sport: "Basketball", profilePictureUrl: "https://placehold.co/400x300.png?a=1", location: "New York, USA", keyStats: [{ label: "Points/Game", value: 25.5 }, { label: "Rebounds", value: 10.2 }, { label: "Assists", value: 5.1 }], bio: "Dynamic point guard with a high basketball IQ and exceptional court vision. Proven leader on and off the court, consistently elevating team performance. Seeking opportunities at the professional level.", achievements: ["MVP Season 2023", "Championship Winner 2022", "All-Star Team 2021-2023"], recruitmentInfo: "Agent: ProSports Agency, Contact: agent@prosports.com. Open to offers from NBA and EuroLeague.", skills: ["Shooting", "Passing", "Dribbling", "Defense", "Leadership"] },
  { id: "2", name: "Maria Rodriguez", sport: "Soccer", profilePictureUrl: "https://placehold.co/400x300.png?a=2", location: "Madrid, Spain", keyStats: [{ label: "Goals", value: 18 }, { label: "Assists", value: 12 }], bio: "Prolific striker known for her speed, agility, and clinical finishing. A team player with a strong work ethic, Maria has consistently been a top scorer in her league. Aiming for a top-tier European club.", achievements: ["Golden Boot Winner 2023", "League Champion 2022, 2023"], recruitmentInfo: "Available for transfer. Contact: maria.r@example.com", skills: ["Finishing", "Speed", "Dribbling", "Off-ball movement"] },
];

export default function AthleteProfilePage({ params }: { params: { id: string } }) {
  const { toast } = useToast();
  const [athlete, setAthlete] = useState<Athlete | null>(null);
  const [summary, setSummary] = useState<AthleteProfileSummaryOutput | null>(null);
  const [isLoadingSummary, setIsLoadingSummary] = useState(false);

  useEffect(() => {
    const foundAthlete = mockAthletes.find(a => a.id === params.id) || mockAthletes[0]; // Fallback to first athlete if ID not found
    setAthlete(foundAthlete);
  }, [params.id]);

  const handleGenerateSummary = async () => {
    if (!athlete) return;
    setIsLoadingSummary(true);
    setSummary(null);
    try {
      const input: AthleteProfileSummaryInput = {
        name: athlete.name,
        sport: athlete.sport,
        achievements: athlete.achievements?.join(', ') || 'N/A',
        skills: athlete.skills?.join(', ') || 'N/A',
        recruitmentInformation: athlete.recruitmentInfo || 'N/A',
      };
      const result = await athleteProfileSummary(input);
      setSummary(result);
      toast({
        title: "AI Summary Generated",
        description: "Athlete profile summary and score created successfully.",
      });
    } catch (error) {
      console.error("Error generating summary:", error);
      toast({
        variant: "destructive",
        title: "Error Generating Summary",
        description: "Could not generate AI summary. Please try again.",
      });
    } finally {
      setIsLoadingSummary(false);
    }
  };

  if (!athlete) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
        <p className="ml-4 text-lg">Loading athlete profile...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <Card className="overflow-hidden">
        <CardHeader className="p-0 relative">
          <div className="bg-gradient-to-r from-primary to-accent h-32 md:h-48" />
          <div className="absolute top-16 md:top-28 left-6 md:left-10">
            <Image
              src={athlete.profilePictureUrl}
              alt={`${athlete.name} profile picture`}
              width={160}
              height={160}
              className="object-cover rounded-full border-4 border-background shadow-lg aspect-square"
              data-ai-hint="athlete portrait large"
            />
          </div>
        </CardHeader>
        <CardContent className="pt-24 md:pt-16 px-6 pb-6">
          <div className="md:flex justify-between items-start">
            <div>
              <h1 className="font-headline text-3xl md:text-4xl font-bold text-foreground">{athlete.name}</h1>
              <Badge variant="default" className="mt-1 text-sm bg-accent text-accent-foreground">{athlete.sport}</Badge>
              <p className="text-muted-foreground flex items-center mt-2">
                <MapPin className="w-4 h-4 mr-1.5" /> {athlete.location}
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <Button onClick={handleGenerateSummary} disabled={isLoadingSummary}>
                {isLoadingSummary ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Generate AI Summary
              </Button>
            </div>
          </div>
           {summary && (
            <Card className="mt-6 bg-primary/10 border-primary/30">
              <CardHeader>
                <CardTitle className="font-headline text-xl flex items-center text-primary">
                  <Sparkles className="w-5 h-5 mr-2" />
                  AI Generated Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground/90 whitespace-pre-wrap">{summary.summary}</p>
                {typeof summary.profileScore === 'number' && (
                  <div className="mt-4 pt-4 border-t border-primary/20">
                    <Label className="text-sm font-medium text-primary/80">AI Profile Score</Label>
                    <div className="flex items-center gap-3 mt-1">
                      <Progress value={summary.profileScore} className="h-2.5" />
                      <span className="text-xl font-bold text-primary">{summary.profileScore}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Based on achievements, skills, and overall profile strength.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-6">
          <TabsTrigger value="overview"><Info className="w-4 h-4 mr-2" />Overview</TabsTrigger>
          <TabsTrigger value="stats"><BarChart3 className="w-4 h-4 mr-2" />Stats</TabsTrigger>
          <TabsTrigger value="achievements"><Medal className="w-4 h-4 mr-2" />Achievements</TabsTrigger>
          <TabsTrigger value="recruitment"><Briefcase className="w-4 h-4 mr-2" />Recruitment</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Biography</CardTitle>
            </CardHeader>
            <CardContent className="text-foreground/90 space-y-4">
              <p>{athlete.bio || "No biography available."}</p>
              {athlete.skills && athlete.skills.length > 0 && (
                <div>
                  <h3 className="font-semibold text-lg mb-2 flex items-center"><Zap className="w-5 h-5 mr-2 text-primary"/>Key Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {athlete.skills.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="stats">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Key Statistics</CardTitle>
              <CardDescription>Performance metrics and highlights.</CardDescription>
            </CardHeader>
            <CardContent>
              {athlete.keyStats && athlete.keyStats.length > 0 ? (
                <ul className="space-y-3">
                  {athlete.keyStats.map(stat => (
                    <li key={stat.label} className="flex justify-between items-center p-3 bg-muted/50 rounded-md">
                      <span className="font-medium text-foreground">{stat.label}</span>
                      <span className="text-primary font-semibold text-lg">{stat.value}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted-foreground">No key statistics available.</p>
              )}
            </CardContent>
            <CardFooter className="pt-6">
              <h3 className="font-headline text-xl mb-4">Performance Graph (Mock Data)</h3>
              <AthleteStatsGraph data={athlete.keyStats} />
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="achievements">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Achievements & Awards</CardTitle>
            </CardHeader>
            <CardContent>
              {athlete.achievements && athlete.achievements.length > 0 ? (
                <ul className="space-y-2 list-disc list-inside text-foreground/90">
                  {athlete.achievements.map(achievement => <li key={achievement}>{achievement}</li>)}
                </ul>
              ) : (
                <p className="text-muted-foreground">No achievements listed.</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recruitment">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Recruitment Information</CardTitle>
            </Header>
            <CardContent className="text-foreground/90">
              <p>{athlete.recruitmentInfo || "No recruitment information available."}</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
