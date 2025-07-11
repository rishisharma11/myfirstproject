
"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { PostCard } from "@/components/newsfeed/news-card";
import type { Post } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ImagePlus, Newspaper, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Mock data for initial posts, used as a fallback if no saved data exists
const initialPosts: Post[] = [
  { id: "1", user: { name: "Rohan Kumar", avatarUrl: "https://placehold.co/100x100.png?a=7", handle: "rohan_k" }, timestamp: "2h ago", content: "So proud to have won the All India Inter-University Sepak Takraw Championship! It was an incredible season with the team. Couldn't have done it without them. #SepakTakraw #Champions", imageUrl: "https://storage.googleapis.com/aichat-user-images-prod/6ad5d8c6-a675-430c-ab22-2a738c62c2f0", aiHint: "athlete trophy", likes: 180, comments: 18 },
  { id: "2", user: { name: "Maria Rodriguez", avatarUrl: "https://placehold.co/100x100.png?a=2", handle: "maria_r" }, timestamp: "5h ago", content: "New personal best in the 100m sprint today! All the hard work is paying off. #trackandfield #sprint", imageUrl: "https://placehold.co/600x600.png?p=2", aiHint: "runner crossing finish", likes: 230, comments: 25 },
  { id: "3", user: { name: "Coach John Smith", avatarUrl: "https://placehold.co/100x100.png?c=1", handle: "coachsmith" }, timestamp: "1d ago", content: "Great training session with the team today. Everyone is looking sharp for the upcoming game.", likes: 88, comments: 5 },
  { id: "4", user: { name: "Chloe Dubois", avatarUrl: "https://placehold.co/100x100.png?a=4", handle: "chloe_d_tennis" }, timestamp: "3d ago", content: "Signed my first professional contract! A dream come true. Thank you to my family, coaches, and everyone who supported me.", imageUrl: "https://placehold.co/600x600.png?p=3", aiHint: "athlete signing contract", likes: 540, comments: 88 },
];

type NewPostData = Pick<Post, 'content' | 'imageUrl' | 'aiHint'>;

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

export default function NewsfeedPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const hasMounted = useRef(false);
  const { toast } = useToast();

  // Load from local storage on initial client render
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

  // Save to local storage on subsequent updates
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
    <div className="space-y-8 max-w-2xl mx-auto">
      <section>
        <h1 className="font-headline text-4xl font-bold mb-2 text-primary flex items-center">
            <Newspaper className="w-10 h-10 mr-3"/>
            Community Newsfeed
        </h1>
        <p className="text-muted-foreground mb-6">Celebrate milestones and share your journey with the SpotIn community.</p>
      </section>
      
      <CreatePost onPost={handleCreatePost} />

      <section className="space-y-6">
        {posts.map(post => (
            <PostCard key={post.id} post={post} />
        ))}
      </section>
    </div>
  );
}
