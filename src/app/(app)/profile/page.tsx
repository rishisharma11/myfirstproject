
"use client";

import { useState, useEffect, useRef } from "react";
import type { Athlete, Experience } from "@/types";
import { athleteProfileSummary, type AthleteProfileSummaryInput, type AthleteProfileSummaryOutput } from "@/ai/flows/athlete-profile-summary";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart3, Briefcase, Building, Camera, History, Info, Loader2, MapPin, Medal, Sparkles, User as UserIcon, Zap, PlusCircle, X, Edit, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

// Mock data for the current user, presented as an athlete profile
const mockUserAsAthlete: Athlete = {
  id: "user-01",
  name: "SpotIn User",
  sport: "Decathlon",
  profilePictureUrl: "https://placehold.co/100x100.png",
  location: "Cyberspace",
  keyStats: [
    { label: "Profiles Viewed", value: 128 },
    { label: "Activities Logged", value: 42 },
    { label: "Matches Assessed", value: 15 },
  ],
  bio: "A dedicated user of the SpotIn platform, demonstrating versatility and a can-do attitude. Ready to take on any challenge and connect with the world of sports.",
  achievements: ["Early Adopter Award", "Top Contributor 2024", "Bug Squasher Badge"],
  recruitmentInfo: "Open to collaboration and new feature suggestions.",
  skills: ["Problem Solving", "UI/UX Feedback", "Feature Testing", "Enthusiasm"],
  currentClub: "SpotIn Core Team",
  previousExperience: [{ team: "Beta Testers United", period: "2023", achievements: ["Provided key feedback for initial launch"] }],
};


export default function UserProfilePage() {
  const { toast } = useToast();
  const [athlete, setAthlete] = useState<Athlete | null>(null);
  const [summary, setSummary] = useState<AthleteProfileSummaryOutput | null>(null);
  const [isLoadingSummary, setIsLoadingSummary] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // State for dialogs
  const [newAchievement, setNewAchievement] = useState("");
  const [newExperience, setNewExperience] = useState({ team: "", period: "", achievements: "" });
  const [editingClub, setEditingClub] = useState("");

  useEffect(() => {
    setAthlete(mockUserAsAthlete);
  }, []);

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && athlete) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAthlete({
          ...athlete,
          profilePictureUrl: reader.result as string,
        });
        toast({
          title: "Profile Picture Updated",
          description: "Your new profile picture has been set.",
        });
      };
      reader.readAsDataURL(file);
    }
  };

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

  const handleAddAchievement = () => {
    if (newAchievement.trim() && athlete) {
      setAthlete({
        ...athlete,
        achievements: [...(athlete.achievements || []), newAchievement.trim()],
      });
      setNewAchievement("");
      toast({ title: "Achievement Added" });
    }
  };
  
  const handleRemoveAchievement = (index: number) => {
      if (athlete) {
          const updatedAchievements = [...(athlete.achievements || [])];
          updatedAchievements.splice(index, 1);
          setAthlete({...athlete, achievements: updatedAchievements});
          toast({ title: "Achievement Removed" });
      }
  };

  const handleAddExperience = () => {
    if (newExperience.team.trim() && newExperience.period.trim() && athlete) {
        const experienceToAdd: Experience = {
            team: newExperience.team,
            period: newExperience.period,
            achievements: newExperience.achievements.split(',').map(a => a.trim()).filter(Boolean)
        };
      setAthlete({
        ...athlete,
        previousExperience: [...(athlete.previousExperience || []), experienceToAdd],
      });
      setNewExperience({ team: "", period: "", achievements: "" });
      toast({ title: "Experience Added" });
    }
  };

  const handleRemoveExperience = (index: number) => {
      if (athlete) {
          const updatedExperience = [...(athlete.previousExperience || [])];
          updatedExperience.splice(index, 1);
          setAthlete({...athlete, previousExperience: updatedExperience});
          toast({ title: "Experience Removed" });
      }
  };
  
  const handleUpdateClub = () => {
      if (athlete) {
          setAthlete({...athlete, currentClub: editingClub});
          toast({ title: "Current Team Updated" });
      }
  };

  if (!athlete) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
        <p className="ml-4 text-lg">Loading your profile...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <Card className="overflow-hidden">
        <CardHeader className="p-0 relative">
          <div className="bg-gradient-to-r from-primary to-accent h-32 md:h-48" />
          <div className="absolute top-16 md:top-28 left-6 md:left-10">
            <div className="relative group">
              <Image
                src={athlete.profilePictureUrl}
                alt={`${athlete.name} profile picture`}
                width={160}
                height={160}
                className="object-cover rounded-full border-4 border-background shadow-lg aspect-square"
                data-ai-hint="user avatar"
              />
              <button
                onClick={triggerFileSelect}
                className="absolute inset-0 flex items-center justify-center bg-black/50 text-white opacity-0 group-hover:opacity-100 rounded-full transition-opacity cursor-pointer"
                aria-label="Change profile picture"
              >
                <Camera className="w-8 h-8" />
              </button>
            </div>
             <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageChange}
              className="hidden"
              accept="image/png, image/jpeg, image/gif"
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
          
          <Card className="mt-6">
            <CardHeader>
                <div className="flex justify-between items-center">
                    <CardTitle className="font-headline text-2xl flex items-center">
                        <History className="w-6 h-6 mr-2 text-primary" />
                        Career History
                    </CardTitle>
                    <Dialog>
                        <DialogTrigger asChild>
                             <Button variant="outline" size="sm"><PlusCircle className="mr-2 h-4 w-4" /> Add</Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Add Career Experience</DialogTitle>
                                <DialogDescription>Detail a past team or club experience.</DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                                <Input placeholder="Team Name" value={newExperience.team} onChange={(e) => setNewExperience({...newExperience, team: e.target.value})} />
                                <Input placeholder="Period (e.g., 2022-2024)" value={newExperience.period} onChange={(e) => setNewExperience({...newExperience, period: e.target.value})} />
                                <Textarea placeholder="Key achievements (comma-separated)" value={newExperience.achievements} onChange={(e) => setNewExperience({...newExperience, achievements: e.target.value})} />
                            </div>
                            <DialogFooter>
                                <DialogClose asChild>
                                    <Button type="button" onClick={handleAddExperience}>Add Experience</Button>
                                </DialogClose>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </div>
            </CardHeader>
            <CardContent>
              {athlete.currentClub && (
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-semibold text-lg flex items-center">
                        <Building className="w-5 h-5 mr-2 text-accent"/>
                        Current Team
                    </h3>
                    <Dialog>
                        <DialogTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setEditingClub(athlete.currentClub || "")}><Edit className="h-4 w-4"/></Button>
                        </DialogTrigger>
                         <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Edit Current Team</DialogTitle>
                            </DialogHeader>
                            <div className="py-4">
                                <Input value={editingClub} onChange={(e) => setEditingClub(e.target.value)} />
                            </div>
                            <DialogFooter>
                                <DialogClose asChild>
                                    <Button type="button" onClick={handleUpdateClub}>Save Changes</Button>
                                </DialogClose>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                  </div>
                  <p className="text-foreground/90">{athlete.currentClub}</p>
                </div>
              )}
              {athlete.previousExperience && athlete.previousExperience.length > 0 && (
                <div>
                  <h3 className="font-semibold text-lg mb-2 flex items-center">
                    <History className="w-5 h-5 mr-2 text-accent"/>
                    Previous Teams
                  </h3>
                  <ul className="space-y-4 border-l-2 border-primary/20 pl-4 ml-1">
                    {athlete.previousExperience.map((exp, index) => (
                      <li key={index} className="relative group">
                        <div className="absolute -left-[26px] top-1.5 h-3 w-3 rounded-full bg-primary" />
                        <Button variant="ghost" size="icon" className="absolute top-0 right-0 h-6 w-6 opacity-0 group-hover:opacity-100" onClick={() => handleRemoveExperience(index)}>
                            <Trash2 className="h-4 w-4 text-destructive"/>
                        </Button>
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
              {(!athlete.currentClub && (!athlete.previousExperience || athlete.previousExperience.length === 0)) && (
                <p className="text-muted-foreground">No career history available.</p>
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
          </Card>
        </TabsContent>

        <TabsContent value="achievements">
            <Card>
                <CardHeader>
                    <div className="flex justify-between items-center">
                        <CardTitle className="font-headline text-2xl">Achievements & Awards</CardTitle>
                         <Dialog>
                            <DialogTrigger asChild>
                                 <Button variant="outline" size="sm"><PlusCircle className="mr-2 h-4 w-4" /> Add</Button>
                            </DialogTrigger>
                             <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Add New Achievement</DialogTitle>
                                </DialogHeader>
                                <div className="py-4">
                                    <Input placeholder="e.g., MVP Season 2024" value={newAchievement} onChange={(e) => setNewAchievement(e.target.value)} />
                                </div>
                                <DialogFooter>
                                    <DialogClose asChild>
                                        <Button type="button" onClick={handleAddAchievement}>Add Achievement</Button>
                                    </DialogClose>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </div>
                </CardHeader>
                <CardContent>
                {athlete.achievements && athlete.achievements.length > 0 ? (
                    <ul className="space-y-2 text-foreground/90">
                    {athlete.achievements.map((achievement, index) => (
                        <li key={index} className="flex items-center justify-between group p-2 rounded-md hover:bg-muted/50">
                            <span>- {achievement}</span>
                            <Button variant="ghost" size="icon" className="h-7 w-7 opacity-0 group-hover:opacity-100" onClick={() => handleRemoveAchievement(index)}>
                                <X className="h-4 w-4 text-destructive" />
                            </Button>
                        </li>
                    ))}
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
  );
}
