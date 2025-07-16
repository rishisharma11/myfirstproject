
"use client";

import type { Post } from "@/types";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Loader2, Heart, MessageCircle, UserPlus, MoreHorizontal, ExternalLink } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { generateConnectionRequest } from "@/ai/flows/generate-connection-request";
import { Textarea } from "@/components/ui/textarea";

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isLoadingMessage, setIsLoadingMessage] = useState(false);
  const [connectionMessage, setConnectionMessage] = useState("");
  
  // State for likes and comments
  const [likes, setLikes] = useState(post.likes);
  const [hasLiked, setHasLiked] = useState(false);
  const [comments, setComments] = useState(post.comments);

  const handleLike = () => {
    if (hasLiked) {
      setLikes(l => l - 1);
      setHasLiked(false);
    } else {
      setLikes(l => l + 1);
      setHasLiked(true);
    }
  };

  const handleGenerateMessage = async () => {
    if (connectionMessage && !isLoadingMessage) return;
    setIsLoadingMessage(true);
    try {
      const result = await generateConnectionRequest({ userName: post.user.name.split(' ')[0] });
      setConnectionMessage(result.message);
    } catch (error) {
      console.error("Error generating connection message:", error);
      toast({
        variant: "destructive",
        title: "AI Error",
        description: "Could not generate connection message. Using a default.",
      });
      setConnectionMessage(`Hi ${post.user.name}, I saw your post on SpotIn and was really impressed. Would love to connect!`);
    } finally {
      setIsLoadingMessage(false);
    }
  };

  const handleSendRequest = () => {
    toast({
      title: "Connection Request Sent!",
      description: `Your request to connect with ${post.user.name} has been sent.`,
    });
    setIsDialogOpen(false);
    // Reset message for next time
    setConnectionMessage("");
  };

  const handleOpenChange = (open: boolean) => {
    setIsDialogOpen(open);
    if (open) {
      handleGenerateMessage();
    } else {
      // Clear message when dialog is closed
      setConnectionMessage("");
    }
  }

  return (
    <Dialog open={isDialogOpen} onOpenChange={handleOpenChange}>
      <Card className="rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
        <CardHeader className="flex flex-row items-center gap-4 p-4">
          <Avatar>
            <AvatarImage src={post.user.avatarUrl} alt={post.user.name} data-ai-hint="user avatar" />
            <AvatarFallback>{post.user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="font-semibold">{post.user.name}</p>
            <p className="text-sm text-muted-foreground">@{post.user.handle} &middot; {post.timestamp}</p>
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <MoreHorizontal className="h-5 w-5" />
            <span className="sr-only">More options</span>
          </Button>
        </CardHeader>
        
        <CardContent className="p-4 pt-0">
          <p className="whitespace-pre-wrap mb-4">{post.content}</p>
          {post.imageUrl && (
            <a href={post.imageUrl} target="_blank" rel="noopener noreferrer" className="block relative aspect-video rounded-lg overflow-hidden border bg-black/10 dark:bg-black/20 group">
              <Image
                src={post.imageUrl}
                alt="Post image"
                fill
                className="object-contain group-hover:opacity-90 transition-opacity"
                data-ai-hint={post.aiHint || "achievement photo"}
              />
               <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ExternalLink className="w-8 h-8 text-white" />
              </div>
            </a>
          )}
        </CardContent>

        <CardFooter className="p-4 border-t flex justify-between items-center">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Button variant="ghost" size="sm" className="flex items-center gap-1.5 text-muted-foreground hover:text-destructive" onClick={handleLike}>
              <Heart className={`h-5 w-5 ${hasLiked ? 'fill-current text-destructive' : ''}`} />
              <span>{likes}</span>
            </Button>
            <Button variant="ghost" size="sm" className="flex items-center gap-1.5 text-muted-foreground hover:text-primary" onClick={() => toast({ title: "Coming Soon!", description: "Commenting functionality will be added in a future update." })}>
              <MessageCircle className="h-5 w-5" />
              <span>{comments}</span>
            </Button>
          </div>
          <DialogTrigger asChild>
            <Button size="sm">
              <UserPlus className="h-4 w-4 mr-2" />
              Connect
            </Button>
          </DialogTrigger>
        </CardFooter>
      </Card>

      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Connect with {post.user.name}</DialogTitle>
          <DialogDescription>
            A personalized message has been generated for you. Feel free to edit it before sending.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          {isLoadingMessage ? (
            <div className="flex items-center justify-center h-24">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
              <p className="ml-4 text-muted-foreground">Generating message...</p>
            </div>
          ) : (
            <Textarea
              value={connectionMessage}
              onChange={(e) => setConnectionMessage(e.target.value)}
              rows={5}
              placeholder="Write your connection request..."
            />
          )}
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="secondary">
              Cancel
            </Button>
          </DialogClose>
          <Button type="button" onClick={handleSendRequest} disabled={isLoadingMessage || !connectionMessage}>
            Send Request
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
