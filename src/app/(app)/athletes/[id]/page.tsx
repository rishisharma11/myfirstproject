
"use client";

import { useState, useEffect } from "react";
import { useParams } from 'next/navigation';
import type { Athlete, Experience, MediaItem } from "@/types";
import { athleteProfileSummary, type AthleteProfileSummaryInput, type AthleteProfileSummaryOutput } from "@/ai/flows/athlete-profile-summary";
import Image from "next/image";
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart3, Briefcase, Building, Calendar as CalendarIcon, History, Info, Loader2, MapPin, Medal, Sparkles, Zap, GraduationCap, Ruler, Weight, Calendar, Film, PlayCircle, Download, Star, PlusCircle, UserX } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";
import { Label } from "@/components/ui/label";

// Mock data for a single athlete
const mockAthletes: Athlete[] = [
  { 
    id: "1", 
    name: "Alex Johnson", 
    sport: "Basketball", 
    position: "Point Guard",
    category: "Senior",
    age: 24,
    gender: "Male",
    profilePictureUrl: "https://placehold.co/400x300.png?a=1", 
    location: "New York, USA", 
    physicalStats: { height: "6'3\"", weight: "195 lbs" },
    dominantHandOrFoot: "Right",
    keyStats: [{ label: "Points/Game", value: 25.5 }, { label: "Rebounds", value: 10.2 }, { label: "Assists", value: 5.1 }], 
    bio: "Dynamic point guard with a high basketball IQ and exceptional court vision. Proven leader on and off the court, consistently elevating team performance. Seeking opportunities at the professional level.", 
    achievements: ["MVP Season 2023", "Championship Winner 2022", "All-Star Team 2021-2023"], 
    recruitmentInfo: "Agent: ProSports Agency, Contact: agent@prosports.com. Open to offers from NBA and EuroLeague.", 
    skills: ["Shooting", "Passing", "Dribbling", "Defense", "Leadership"], 
    endorsements: [
      { skill: "Leadership", count: 45 },
      { skill: "Shooting", count: 32 },
      { skill: "Clutch Performer", count: 28 },
    ],
    currentClub: "New York Nets", 
    previousExperience: [{ team: "Duke Blue Devils", period: "2020-2022", achievements: ["NCAA Champion 2022"] }, { team: "High School Eagles", period: "2016-2020" }],
    academicBackground: [{ institution: "Duke University", degree: "B.A. in Sports Management", period: "2018-2022" }],
    media: [
        { type: 'video', url: '#', title: 'Season Highlights 2023', thumbnailUrl: 'https://placehold.co/400x225.png?v=1' },
        { type: 'video', url: '#', title: 'Defensive Plays Compilation', thumbnailUrl: 'https://placehold.co/400x225.png?v=2' },
        { type: 'image', url: '#', title: 'Championship Winning Shot', thumbnailUrl: 'https://placehold.co/400x225.png?i=1' }
    ],
    languages: ["English", "Spanish"]
  },
  { 
    id: "2", 
    name: "Maria Rodriguez", 
    sport: "Soccer", 
    position: "Striker",
    category: "Senior",
    age: 22,
    gender: "Female",
    profilePictureUrl: "https://placehold.co/400x300.png?a=2", 
    location: "Madrid, Spain", 
    physicalStats: { height: "5'7\"", weight: "140 lbs" },
    dominantHandOrFoot: "Right",
    keyStats: [{ label: "Goals", value: 18 }, { label: "Assists", value: 12 }], 
    bio: "Prolific striker known for her speed, agility, and clinical finishing. A team player with a strong work ethic, Maria has consistently been a top scorer in her league. Aiming for a top-tier European club.", 
    achievements: ["Golden Boot Winner 2023", "League Champion 2022, 2023"], 
    recruitmentInfo: "Available for transfer. Contact: maria.r@example.com", 
    skills: ["Finishing", "Speed", "Dribbling", "Off-ball movement"], 
    endorsements: [
      { skill: "Finishing", count: 88 },
      { skill: "Speed", count: 72 },
      { skill: "Free Kick Specialist", count: 45 },
    ],
    currentClub: "Real Madrid Femenino", 
    previousExperience: [{ team: "Atletico Madrid Femenino", period: "2019-2021" }],
    academicBackground: [{ institution: "University of Madrid", degree: "B.Sc. Kinesiology", period: "2019-2023" }],
    media: [
        { type: 'video', url: '#', title: 'Top 10 Goals 2023', thumbnailUrl: 'https://placehold.co/400x225.png?v=3' },
    ],
  },
   { 
    id: "3", 
    name: "Kenji Tanaka", 
    sport: "Swimming", 
    position: "Freestyle", 
    profilePictureUrl: "https://placehold.co/400x300.png?a=3", 
    location: "Tokyo, Japan", 
    keyStats: [{ label: "100m Freestyle", value: "48.5s" }, { label: "50m Butterfly", value: "23.1s" }], 
    skills: ["Flip Turns", "Endurance", "Starts"],
    bio: "Dedicated swimmer with a focus on long-distance freestyle events. National record holder in 200m freestyle.",
    achievements: ["National Champion 200m Free (2023)", "Olympic Qualifier (2024)"],
    academicBackground: [{ institution: "Waseda University", degree: "B.Eng. Mechanical Engineering", period: "2020-2024" }],
   },
  { 
    id: "4", 
    name: "Chloe Dubois", 
    sport: "Tennis", 
    position: "Right-handed", 
    profilePictureUrl: "https://placehold.co/400x300.png?a=4", 
    location: "Paris, France", 
    keyStats: [{ label: "WTA Ranking", value: 32 }, { label: "Aces This Season", value: 154 }], 
    skills: ["Serve", "Forehand", "Volley"],
    bio: "Aggressive baseliner with a powerful serve and a competitive spirit. Reached the quarter-finals at Roland Garros.",
    achievements: ["Roland Garros Quarter-finalist (2023)"],
    previousExperience: [{ team: "French Tennis Federation", period: "2018-2021" }] 
  },
  { 
    id: "5", 
    name: "David Miller", 
    sport: "American Football", 
    position: "Quarterback", 
    profilePictureUrl: "https://placehold.co/400x300.png?a=5", 
    location: "Texas, USA", 
    keyStats: [{ label: "Passing Yards", value: 4250 }, { label: "Touchdowns", value: 35 }], 
    skills: ["Pocket Presence", "Arm Strength", "Play-action"],
    bio: "Strategic quarterback with a knack for reading defenses and delivering under pressure. Heisman Trophy candidate.",
    currentClub: "Texas Longhorns",
    academicBackground: [{ institution: "University of Texas", degree: "B.B.A. Finance", period: "2021-2025" }],
   },
  { 
    id: "6", 
    name: "Aisha Khan", 
    sport: "Cricket", 
    position: "Batsman", 
    profilePictureUrl: "https://placehold.co/400x300.png?a=6", 
    location: "Mumbai, India", 
    keyStats: [{ label: "Batting Avg", value: 48.7 }, { label: "Centuries", value: 8 }], 
    skills: ["Cover Drive", "Spin Play", "Fielding"],
    bio: "Elegant batsman known for her classic technique and calm demeanor at the crease. Captain of the national team.",
    currentClub: "Mumbai Indians (WPL)",
    achievements: ["Player of the Series (2023)", "WPL Champion (2022)"],
   },
   { id: '7', name: 'Rohan Kumar', sport: 'Sepak Takraw', position: 'Tekong', profilePictureUrl: 'https://storage.googleapis.com/aichat-user-images-prod/6ad5d8c6-a675-430c-ab22-2a738c62c2f0', location: 'New Delhi, India', keyStats: [{label: 'Service Aces', value: 45}], bio: "Passionate Sepak Takraw player, specializing in powerful serves as a Tekong. Looking to compete at the international level.", achievements: ["National Champion 2023"], skills: ["Horse Kick Serve", "Roll Spike", "Blocking"], academicBackground: [{institution: "University of Delhi", degree: "B.A. History", period: "2020-2023"}] },
   { id: '8', name: 'Elena Petrova', sport: 'Gymnastics', position: 'All-around', profilePictureUrl: 'https://placehold.co/400x300.png?a=8', location: 'Moscow, Russia', keyStats: [{label: 'Total Score', value: 58.75}], bio: "Olympic hopeful gymnast with a focus on floor exercises and the uneven bars. Known for artistic flair and precision.", achievements: ["Russian National Champion"], skills: ["Tumbling", "Flexibility", "Balance"], academicBackground: [{institution: "Moscow State University", degree: "Sports Science", period: "2022-2026"}]},
   { id: '9', name: 'Jake Sullivan', sport: 'Golf', position: 'Pro Golfer', profilePictureUrl: 'https://placehold.co/400x300.png?a=9', location: 'Augusta, USA', keyStats: [{label: 'Handicap', value: '+2'}], bio: "Professional golfer on the developmental tour. Strong short game and consistent driving accuracy.", achievements: ["State Amateur Champion 2022"], skills: ["Putting", "Driving", "Course Management"], endorsements: [{skill: "Putting", count: 40}, {skill: "Clutch Shots", count: 15}]},
   { id: '10', name: 'Mei Lin', sport: 'Table Tennis', position: 'Attacker', profilePictureUrl: 'https://placehold.co/400x300.png?a=10', location: 'Shanghai, China', keyStats: [{label: 'World Rank', value: 3}], bio: "Aggressive attacking player with a powerful forehand loop. Multiple international titles.", achievements: ["Asian Cup Winner", "World Championship Bronze"], skills: ["Topspin Forehand", "Footwork", "Serve"], currentClub: "Shanghai Dragons"},
];

const MediaCard = ({ mediaItem }: { mediaItem: MediaItem }) => (
    <a href={mediaItem.url} target="_blank" rel="noopener noreferrer" className="block group">
        <Card className="overflow-hidden h-full">
            <CardContent className="p-0">
                <div className="relative aspect-video">
                    <Image
                        src={mediaItem.thumbnailUrl || mediaItem.url}
                        alt={mediaItem.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        data-ai-hint={mediaItem.type === 'video' ? 'video thumbnail' : 'action shot'}
                    />
                    {mediaItem.type === 'video' && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                            <PlayCircle className="w-12 h-12 text-white/80 group-hover:text-white transition-colors" />
                        </div>
                    )}
                </div>
                <div className="p-3">
                    <p className="font-medium text-sm truncate group-hover:text-primary transition-colors">{mediaItem.title}</p>
                </div>
            </CardContent>
        </Card>
    </a>
);


export default function AthleteProfilePage() {
  const { toast } = useToast();
  const params = useParams();
  const [athlete, setAthlete] = useState<Athlete | null | undefined>(undefined);
  const [summary, setSummary] = useState<AthleteProfileSummaryOutput | null>(null);
  const [isLoadingSummary, setIsLoadingSummary] = useState(false);
  
  useEffect(() => {
    const athleteId = params.id as string;
    if (athleteId) {
        const foundAthlete = mockAthletes.find(a => a.id === athleteId);
        setAthlete(foundAthlete || null);
    }
  }, [params]);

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
        currentClub: athlete.currentClub || 'N/A',
        previousExperience: athlete.previousExperience
          ?.map(exp => `${exp.team} (${exp.period})`)
          .join('; ') || 'N/A',
      };
      const result = await athleteProfileSummary(input);
      setSummary(result);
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

  const handleEndorse = (skill: string) => {
    toast({
      title: "Endorsed!",
      description: `You have endorsed ${athlete?.name} for ${skill}.`,
    });
    // In a real app, you would also update the state and make a backend call here.
  };
  
  if (athlete === undefined) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
        <p className="ml-4 text-lg">Loading athlete profile...</p>
      </div>
    );
  }

  if (athlete === null) {
      return (
        <Card className="w-full max-w-md mx-auto mt-10">
            <CardContent className="p-10 text-center">
              <UserX className="w-16 h-16 text-destructive mx-auto mb-4" />
              <h3 className="font-headline text-xl font-semibold mb-2">Athlete Not Found</h3>
              <p className="text-muted-foreground mb-6">The profile you are looking for does not exist or has been moved.</p>
              <Button asChild>
                <Link href="/athletes">Discover Other Athletes</Link>
              </Button>
            </CardContent>
          </Card>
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
              <div className="flex flex-wrap items-center gap-2 mt-1">
                 <Badge variant="default" className="text-sm bg-accent text-accent-foreground">{athlete.sport}</Badge>
                 {athlete.position && <Badge variant="secondary">{athlete.position}</Badge>}
                 {athlete.category && <Badge variant="outline">{athlete.category}</Badge>}
              </div>
              <p className="text-muted-foreground flex items-center mt-2">
                <MapPin className="w-4 h-4 mr-1.5" /> {athlete.location}
              </p>
            </div>
            <div className="mt-4 md:mt-0 flex flex-col sm:flex-row gap-2">
               <Button asChild variant="outline">
                <Link href={`/athletes/${athlete.id}/resume`}>
                  <Download className="mr-2 h-4 w-4" />
                  Download Resume
                </Link>
              </Button>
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-6">
              <TabsTrigger value="overview"><Info className="w-4 h-4 mr-2" />Overview</TabsTrigger>
              <TabsTrigger value="stats"><BarChart3 className="w-4 h-4 mr-2" />Stats</TabsTrigger>
              <TabsTrigger value="achievements"><Medal className="w-4 h-4 mr-2" />Achievements</TabsTrigger>
              <TabsTrigger value="recruitment"><Briefcase className="w-4 h-4 mr-2" />Recruitment</TabsTrigger>
            </TabsList>

            <TabsContent value="overview">
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                        <CardTitle className="font-headline text-2xl">Biography</CardTitle>
                        </CardHeader>
                        <CardContent className="text-foreground/90 space-y-4">
                        <p>{athlete.bio || "No biography available."}</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                        <CardTitle className="font-headline text-2xl">Physical Attributes</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                                {athlete.physicalStats?.height && (
                                    <div>
                                        <Ruler className="w-8 h-8 mx-auto text-primary mb-2" />
                                        <p className="font-semibold text-lg">{athlete.physicalStats.height}</p>
                                        <p className="text-sm text-muted-foreground">Height</p>
                                    </div>
                                )}
                                {athlete.physicalStats?.weight && (
                                    <div>
                                        <Weight className="w-8 h-8 mx-auto text-primary mb-2" />
                                        <p className="font-semibold text-lg">{athlete.physicalStats.weight}</p>
                                        <p className="text-sm text-muted-foreground">Weight</p>
                                    </div>
                                )}
                                {athlete.dominantHandOrFoot && (
                                    <div>
                                    <Zap className="w-8 h-8 mx-auto text-primary mb-2" />
                                    <p className="font-semibold text-lg">{athlete.dominantHandOrFoot}</p>
                                    <p className="text-sm text-muted-foreground">Dominant</p>
                                    </div>
                                )}
                                {athlete.age && (
                                    <div>
                                    <Calendar className="w-8 h-8 mx-auto text-primary mb-2" />
                                    <p className="font-semibold text-lg">{athlete.age}</p>
                                    <p className="text-sm text-muted-foreground">Years Old</p>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                    
                    <Card>
                        <CardHeader>
                        <CardTitle className="font-headline text-2xl flex items-center">
                            <History className="w-6 h-6 mr-2 text-primary" />
                            Career & Education
                        </CardTitle>
                        </CardHeader>
                        <CardContent>
                        {athlete.currentClub && (
                            <div className="mb-6">
                            <h3 className="font-semibold text-lg mb-2 flex items-center">
                                <Building className="w-5 h-5 mr-2 text-accent"/>
                                Current Club
                            </h3>
                            <p className="text-foreground/90">{athlete.currentClub}</p>
                            </div>
                        )}
                        {athlete.previousExperience && athlete.previousExperience.length > 0 && (
                            <div className="mb-6">
                            <h3 className="font-semibold text-lg mb-2 flex items-center">
                                <History className="w-5 h-5 mr-2 text-accent"/>
                                Previous Teams
                            </h3>
                            <ul className="space-y-4 border-l-2 border-primary/20 pl-4 ml-1">
                                {athlete.previousExperience.map((exp, index) => (
                                <li key={index} className="relative">
                                    <div className="absolute -left-[26px] top-1.5 h-3 w-3 rounded-full bg-primary" />
                                    <p className="font-medium text-foreground">{exp.team}</p>
                                    <p className="text-sm text-muted-foreground">{exp.period}</p>
                                    {exp.achievements && exp.achievements.length > 0 && (
                                        <ul className="list-disc list-inside text-sm text-muted-foreground mt-1 pl-1">
                                            {exp.achievements.map((ach, i) => <li key={i}>{ach}</li>)}
                                        </ul>
                                    )}
                                </li>
                                ))}
                            </ul>
                            </div>
                        )}
                        {athlete.academicBackground && athlete.academicBackground.length > 0 && (
                            <div>
                            <h3 className="font-semibold text-lg mb-2 flex items-center">
                                <GraduationCap className="w-5 h-5 mr-2 text-accent"/>
                                Academic Background
                            </h3>
                            <ul className="space-y-4 border-l-2 border-primary/20 pl-4 ml-1">
                                {athlete.academicBackground.map((edu, index) => (
                                <li key={index} className="relative">
                                    <div className="absolute -left-[26px] top-1.5 h-3 w-3 rounded-full bg-primary" />
                                    <p className="font-medium text-foreground">{edu.institution}</p>
                                    <p className="text-sm text-muted-foreground">{edu.degree}</p>
                                    <p className="text-xs text-muted-foreground">{edu.period}</p>
                                </li>
                                ))}
                            </ul>
                            </div>
                        )}
                        </CardContent>
                    </Card>

                    {athlete.media && athlete.media.length > 0 && (
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl flex items-center">
                                    <Film className="w-6 h-6 mr-2 text-primary" />
                                    Media & Highlights
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {athlete.media.map((item) => (
                                        <MediaCard key={item.title} mediaItem={item} />
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    )}
                </div>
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
                </CardHeader>
                <CardContent className="text-foreground/90">
                  <p>{athlete.recruitmentInfo || "No recruitment information available."}</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
        <div className="md:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-xl flex items-center">
                <Zap className="w-5 h-5 mr-2 text-primary"/>
                Key Skills
              </CardTitle>
            </CardHeader>
            <CardContent>
                {athlete.skills && athlete.skills.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                      {athlete.skills.map(skill => <Badge key={skill} variant="secondary" className="text-base py-1 px-3">{skill}</Badge>)}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-sm">No skills listed.</p>
                )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-xl flex items-center">
                <Star className="w-5 h-5 mr-2 text-yellow-500 fill-yellow-400"/>
                Endorsements
              </CardTitle>
            </CardHeader>
            <CardContent>
                {athlete.endorsements && athlete.endorsements.length > 0 ? (
                    <ul className="space-y-3">
                        {athlete.endorsements.map(endorsement => (
                            <li key={endorsement.skill} className="flex items-center justify-between group">
                                <div className="flex items-center">
                                    <Badge variant="outline" className="font-semibold mr-3">{endorsement.count}</Badge>
                                    <span className="font-medium text-foreground/90">{endorsement.skill}</span>
                                </div>
                                <Button size="sm" variant="outline" className="opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => handleEndorse(endorsement.skill)}>
                                    <PlusCircle className="mr-2 h-4 w-4"/>
                                    Endorse
                                </Button>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-muted-foreground text-sm">No endorsements yet.</p>
                )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
