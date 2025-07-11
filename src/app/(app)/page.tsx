
"use client";

import React, { useState, useEffect, useRef } from 'react';
import type { Athlete, Post, CalendarEvent, NewPostData } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ArrowRight, BarChart3, Bell, Calendar, Compass, ListChecks, Newspaper, Sparkles, User, Users, ImagePlus, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import { athleteProfileSummary, type AthleteProfileSummaryInput, type AthleteProfileSummaryOutput } from "@/ai/flows/athlete-profile-summary";
import { Textarea } from '@/components/ui/textarea';
import { PostCard } from '@/components/newsfeed/news-card';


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

// Mock data for initial posts, used as a fallback if no saved data exists
const initialPosts: Post[] = [
  { id: "1", user: { name: "Rohan Kumar", avatarUrl: "https://placehold.co/100x100.png?a=7", handle: "rohan_k" }, timestamp: "2h ago", content: "So proud to have won the All India Inter-University Sepak Takraw Championship! It was an incredible season with the team. Couldn't have done it without them. #SepakTakraw #Champions", imageUrl: "https://storage.googleapis.com/aichat-user-images-prod/6ad5d8c6-a675-430c-ab22-2a738c62c2f0", aiHint: "athlete trophy", likes: 180, comments: 18 },
  { id: "2", user: { name: "Maria Rodriguez", avatarUrl: "https://placehold.co/100x100.png?a=2", handle: "maria_r" }, timestamp: "5h ago", content: "New personal best in the 100m sprint today! All the hard work is paying off. #trackandfield #sprint", imageUrl: "https://placehold.co/600x600.png?p=2", aiHint: "runner crossing finish", likes: 230, comments: 25 },
  { id: "3", user: { name: "Coach John Smith", avatarUrl: "https://placehold.co/100x100.png?c=1", handle: "coachsmith" }, timestamp: "1d ago", content: "Great training session with the team today. Everyone is looking sharp for the upcoming game.", likes: 88, comments: 5 },
  { id: "4", user: { name: "Chloe Dubois", avatarUrl: "https://placehold.co/100x100.png?a=4", handle: "chloe_d_tennis" }, timestamp: "3d ago", content: "Signed my first professional contract! A dream come true. Thank you to my family, coaches, and everyone who supported me.", imageUrl: "https://placehold.co/600x600.png?p=3", aiHint: "athlete signing contract", likes: 540, comments: 88 },
];

const mockUpcomingEvents: CalendarEvent[] = [
  { id: "1", title: "Morning Practice Session", date: new Date(2024, 7, 15, 9, 0, 0), description: "Focus on drills and team strategy.", type: "practice" },
  { id: "2", title: "Game vs. Rivals", date: new Date(2024, 7, 17, 15, 0, 0), description: "Championship qualifying match.", type: "game" },
];


function CreatePost({ onPost }: { onPost: (data: NewPostData) => void }) {
  const { toast } = useToast();
  const [content, setContent] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 4 * 1024 * 1024) { // 4MB limit
        toast({
          variant: "destructive",
          title: "Image Too Large",
          description: "Please select an image smaller than 4MB.",
        });
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const removeImage = () => {
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = () => {
    if (!content.trim() && !imagePreview) {
      toast({
        variant: "destructive",
        title: "Empty Post",
        description: "Please write something or add an image.",
      });
      return;
    }
    onPost({
      content,
      imageUrl: imagePreview || undefined,
      aiHint: imagePreview ? "user uploaded photo" : undefined,
    });
    setContent("");
    removeImage();
  };

  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Share an Achievement</CardTitle>
        <CardDescription>Let the community know what you've been up to.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-[auto,1fr] gap-4">
          <Avatar>
            <AvatarImage src="https://placehold.co/100x100.png" alt="User Avatar" />
            <AvatarFallback>SI</AvatarFallback>
          </Avatar>
          <div className="space-y-4">
            <Textarea
              placeholder="What's new?"
              className="w-full text-base"
              rows={3}
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />

            {imagePreview && (
              <div className="relative border rounded-lg overflow-hidden aspect-video max-h-[400px]">
                <Image
                  src={imagePreview}
                  alt="Image preview"
                  fill
                  className="object-contain"
                />
                <Button
                  variant="destructive"
                  size="icon"
                  className="absolute top-2 right-2 h-7 w-7 rounded-full opacity-70 hover:opacity-100 z-10"
                  onClick={removeImage}
                >
                  <X className="h-4 w-4" />
                  <span className="sr-only">Remove image</span>
                </Button>
              </div>
            )}

            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageSelect}
              className="hidden"
              accept="image/png, image/jpeg, image/gif"
            />
            
            <div className="flex justify-between items-center">
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary" onClick={triggerFileSelect}>
                <ImagePlus className="h-6 w-6" />
                <span className="sr-only">Add image</span>
              </Button>
              <Button onClick={handleSubmit}>Post Achievement</Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}


export default function DashboardPage() {
    const { toast } = useToast();
    const [user, setUser] = useState<Athlete>(mockUserAsAthlete);
    const [summary, setSummary] = useState<AthleteProfileSummaryOutput | null>(null);
    const [posts, setPosts] = useState<Post[]>([]);
    const hasMounted = useRef(false);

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

    // Load posts from local storage on initial client render
    useEffect(() => {
        try {
        const storedPostsJson = localStorage.getItem('newsfeedPosts');
        if (storedPostsJson) {
            const storedPosts = JSON.parse(storedPostsJson);
            if (Array.isArray(storedPosts) && storedPosts.length > 0) {
                setPosts(storedPosts);
            } else {
                setPosts(initialPosts);
            }
        } else {
            setPosts(initialPosts);
        }
        } catch (error) {
        console.error("Failed to load or parse posts from localStorage", error);
        setPosts(initialPosts);
        }
    }, []);

    // Save posts to local storage on subsequent updates
    useEffect(() => {
        if (hasMounted.current) {
            localStorage.setItem('newsfeedPosts', JSON.stringify(posts));
        } else {
            // On first render, set the mounted flag to true
            // This prevents overwriting localStorage with initialPosts on first load
            hasMounted.current = true;
        }
    }, [posts]);

    const handleCreatePost = (newPostData: NewPostData) => {
        const newPost: Post = {
        id: `post-${Date.now()}`,
        user: {
            name: "SpotIn User",
            avatarUrl: "https://placehold.co/100x100.png",
            handle: "spotin_user",
        },
        timestamp: "Just now",
        content: newPostData.content,
        imageUrl: newPostData.imageUrl,
        aiHint: newPostData.aiHint,
        likes: 0,
        comments: 0,
        };

        setPosts(prevPosts => [newPost, ...prevPosts]);
        toast({
        title: "Achievement Posted!",
        description: "Your new post is now live on the newsfeed.",
        });
    };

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

            <CreatePost onPost={handleCreatePost} />

            <section className="space-y-6">
                {posts.map(post => (
                    <PostCard key={post.id} post={post} />
                ))}
            </section>
        </div>
        <div className="lg:col-span-1 space-y-8 sticky top-24">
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
        </div>
      </div>
    </div>
  );
}
