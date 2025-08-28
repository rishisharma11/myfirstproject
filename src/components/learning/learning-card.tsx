
import type { LearningResource } from "@/types";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, UserCircle, Clock, Youtube } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function LearningCard({ resource }: { resource: LearningResource }) {
  const isYouTubeVideo = resource.url.includes("youtube.com");

  return (
    <Card className="flex flex-col h-full overflow-hidden hover:shadow-xl transition-shadow duration-300 rounded-lg">
      <CardHeader className="p-0">
        <Image
          src={resource.imageUrl}
          alt={resource.title}
          width={400}
          height={225}
          className="object-cover w-full h-48"
          data-ai-hint={resource.aiHint || "learning resource"}
        />
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <div className="flex justify-between items-start mb-2">
            <Badge variant="secondary">{resource.category}</Badge>
            <Badge variant="outline">{resource.type}</Badge>
        </div>
        <CardTitle className="font-headline text-lg leading-tight hover:text-primary transition-colors">
          <Link href={resource.url} target="_blank" rel="noopener noreferrer">
            {resource.title}
          </Link>
        </CardTitle>
        <CardDescription className="text-sm text-muted-foreground mt-2 line-clamp-2">{resource.description}</CardDescription>
        
        <div className="text-sm text-muted-foreground mt-4 pt-4 border-t flex justify-between">
            <p className="flex items-center">
                <UserCircle className="w-4 h-4 mr-1.5" />
                {resource.author}
            </p>
            {resource.duration && (
                 <p className="flex items-center">
                    <Clock className="w-4 h-4 mr-1.5" />
                    {resource.duration} min
                </p>
            )}
        </div>
      </CardContent>
      <CardFooter className="p-4 border-t">
        <Button asChild variant="default" size="sm" className="w-full">
          <Link href={resource.url} target="_blank" rel="noopener noreferrer">
             {isYouTubeVideo ? (
              <>
                <Youtube className="w-4 h-4 mr-2" /> Watch on YouTube
              </>
            ) : (
              <>
                View Resource <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
              </>
            )}
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
