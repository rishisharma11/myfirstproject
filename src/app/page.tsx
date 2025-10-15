
"use client";

import React, { useState, useEffect, useRef } from 'react';
import type { Athlete, Post, NewPostData } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User, Compass, Sparkles, UserPlus, ImagePlus, X, Loader2 } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { athleteProfileSummary, type AthleteProfileSummaryInput, type AthleteProfileSummaryOutput } from "@/ai/flows/athlete-profile-summary";
import { PostCard } from '@/components/newsfeed/news-card';
import { mockUserAsAthlete } from '@/lib/mock-data';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { SuggestedConnections } from '@/components/home/suggested-connections';


// A much larger pool of mock posts for a dynamic, random feed
const allMockPosts: Post[] = [
  { id: "1", user: { name: "Rishi Sharma", avatarUrl: "https://placehold.co/100x100.png?a=user", handle: "rishi_sharma" }, timestamp: "2h ago", content: "So proud to have won the All India Inter-University Sepak Takraw Championship! It was an incredible season with the team. Couldn't have done it without them. #SepakTakraw #Champions", imageUrl: "https://storage.googleapis.com/aichat-user-images-prod/6ad5d8c6-a675-430c-ab22-2a738c62c2f0", aiHint: "athlete trophy", likes: 180, comments: 18 },
  { id: "2", user: { name: "Maria Rodriguez", avatarUrl: "https://placehold.co/100x100.png?a=2", handle: "maria_r" }, timestamp: "5h ago", content: "New personal best in the 100m sprint today! All the hard work is paying off. #trackandfield #sprint", imageUrl: "https://placehold.co/600x600.png?p=2", aiHint: "runner crossing finish", likes: 230, comments: 25 },
  { id: "3", user: { name: "Coach John Smith", avatarUrl: "https://placehold.co/100x100.png?c=1", handle: "coachsmith" }, timestamp: "1d ago", content: "Great training session with the team today. Everyone is looking sharp for the upcoming game.", likes: 88, comments: 5 },
  { id: "4", user: { name: "Chloe Dubois", avatarUrl: "https://placehold.co/100x100.png?a=4", handle: "chloe_d_tennis" }, timestamp: "3d ago", content: "Signed my first professional contract! A dream come true. Thank you to my family, coaches, and everyone who supported me.", imageUrl: "https://placehold.co/600x600.png?p=3", aiHint: "athlete signing contract", likes: 540, comments: 88 },
  { id: "5", user: { name: "Kenji Tanaka", avatarUrl: "https://placehold.co/100x100.png?a=3", handle: "kenji_swim" }, timestamp: "8h ago", content: "Early morning practice. The water was cold but the sunrise was worth it! #swimming #grind", imageUrl: "https://placehold.co/600x600.png?p=4", aiHint: "swimming pool sunrise", likes: 112, comments: 12 },
  { id: "6", user: { name: "Aisha Khan", avatarUrl: "https://placehold.co/100x100.png?a=6", handle: "aisha_cricket" }, timestamp: "12h ago", content: "Just hit a century in the regional tournament! What a feeling! Thanks for all the support.", imageUrl: "https://placehold.co/600x600.png?p=5", aiHint: "cricket bat ball", likes: 350, comments: 45 },
  { id: "7", user: { name: "David Miller", avatarUrl: "https://placehold.co/100x100.png?a=5", handle: "dmiller_qb" }, timestamp: "18h ago", content: "Film study session. Breaking down last week's game to find areas for improvement. The work never stops.", likes: 75, comments: 9 },
  { id: "8", user: { name: "Sophie Dubois", avatarUrl: "https://placehold.co/100x100.png?c=4", handle: "coach_sophie" }, timestamp: "2d ago", content: "Proud of my client for hitting a new PR on her deadlift! It's all about consistency and trusting the process. #coaching #strength", imageUrl: "https://placehold.co/600x600.png?p=6", aiHint: "gym weightlifting", likes: 95, comments: 15 },
  { id: "9", user: { name: 'Alex Johnson', avatarUrl: 'https://placehold.co/100x100.png?a=1', handle: 'alexj_bball' }, timestamp: "3d ago", content: "Another tough game, another win. We fought hard as a team. On to the next one!", imageUrl: "https://placehold.co/600x600.png?p=1", aiHint: "basketball game action", likes: 210, comments: 33 },
];


function CreatePost({ user, onPost }: { user: Athlete, onPost: (data: NewPostData) => void }) {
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
        <div className="grid grid-cols-[auto,1fr] gap-4">
          <Avatar>
            <AvatarImage src={user.profilePictureUrl} alt={user.name} />
            <AvatarFallback>{user.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
          </Avatar>
          <Textarea
            placeholder={`What's on your mind, ${user.name.split(" ")[0]}?`}
            className="w-full text-base"
            rows={2}
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>
      </CardHeader>
      <CardContent>
         {imagePreview && (
          <div className="relative border rounded-lg overflow-hidden aspect-video max-h-[400px] mb-4">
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
            <Button variant="ghost" className="text-muted-foreground hover:text-primary" onClick={triggerFileSelect}>
                <ImagePlus className="mr-2 h-5 w-5" />
                Add Image
            </Button>
            <Button onClick={handleSubmit}>Post Update</Button>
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
    const [isGenerating, setIsGenerating] = useState(true);

    useEffect(() => {
        const savedAvatar = localStorage.getItem('userAvatar');
        const initialUser = { ...mockUserAsAthlete };
        if (savedAvatar) {
            initialUser.profilePictureUrl = savedAvatar;
        }
        setUser(initialUser);

        const generateInitialSummary = async (athlete: Athlete) => {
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
            } catch (error) {
                console.error("Failed to generate initial summary", error);
            } finally {
                setIsGenerating(false);
            }
        };

        const shuffleAndSetPosts = () => {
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
        };
        
        generateInitialSummary(initialUser);
        shuffleAndSetPosts();

    }, []);

    const handleCreatePost = (newPostData: NewPostData) => {
        const newPost: Post = {
            id: `post-${Date.now()}`,
            user: {
                name: user.name,
                avatarUrl: user.profilePictureUrl,
                handle: user.name.toLowerCase().replace(' ', '_'),
            },
            timestamp: 'Just now',
            content: newPostData.content,
            imageUrl: newPostData.imageUrl,
            aiHint: newPostData.aiHint,
            likes: 0,
            comments: 0,
        };
        setPosts(prev => [newPost, ...prev]);
        toast({
            title: "Update Posted!",
            description: "Your new post is now live on the newsfeed.",
        });
    };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-8">
            <CreatePost user={user} onPost={handleCreatePost} />
            {posts.map(post => (
                <PostCard key={post.id} post={post} />
            ))}
        </div>
        <div className="lg:col-span-1 space-y-8 sticky top-24">
            <Card>
                <CardContent className="p-6 flex flex-col items-center gap-4 text-center">
                    <Avatar className="w-24 h-24 border-4 border-background shadow-lg">
                        <AvatarImage src={user.profilePictureUrl} alt={user.name} />
                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                        <h2 className="font-headline text-2xl font-bold">{user.name}</h2>
                        <p className="text-muted-foreground">{user.sport}</p>
                    </div>
                     {isGenerating ? (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Generating AI Profile Score...</span>
                        </div>
                     ) : summary && (
                        <div>
                            <div className="flex items-center gap-3 justify-center">
                                <Sparkles className="w-5 h-5 text-primary" />
                                <span className="text-sm font-medium text-primary/80">AI Profile Score:</span>
                                <Progress value={summary.profileScore} className="h-2 w-24" />
                                <span className="text-lg font-bold text-primary">{summary.profileScore}</span>
                            </div>
                        </div>
                    )}
                     <Button asChild className="w-full mt-2">
                        <Link href="/profile">
                        <User className="mr-2 h-4 w-4" /> View My Profile
                        </Link>
                    </Button>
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

            <SuggestedConnections />
        </div>
    </div>
  );
}
