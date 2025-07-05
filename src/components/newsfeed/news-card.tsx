import type { Post } from "@/types";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, MessageCircle, UserPlus, MoreHorizontal } from "lucide-react";

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  return (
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
          <div className="relative aspect-video rounded-lg overflow-hidden border bg-black/10 dark:bg-black/20">
             <Image
              src={post.imageUrl}
              alt="Post image"
              fill
              className="object-contain"
              data-ai-hint={post.aiHint || "achievement photo"}
            />
          </div>
        )}
      </CardContent>

      <CardFooter className="p-4 border-t flex justify-between items-center">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Button variant="ghost" size="sm" className="flex items-center gap-1.5 text-muted-foreground hover:text-primary">
            <Heart className="h-5 w-5" />
            <span>{post.likes}</span>
          </Button>
          <Button variant="ghost" size="sm" className="flex items-center gap-1.5 text-muted-foreground hover:text-primary">
            <MessageCircle className="h-5 w-5" />
            <span>{post.comments}</span>
          </Button>
        </div>
        <Button size="sm">
          <UserPlus className="h-4 w-4 mr-2" />
          Connect
        </Button>
      </CardFooter>
    </Card>
  );
}
