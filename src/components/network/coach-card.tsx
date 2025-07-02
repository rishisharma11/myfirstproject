
import type { Coach } from "@/types";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin } from "lucide-react";

function CoachRating({ rating, reviewCount }: { rating: number; reviewCount: number }) {
  return (
    <div className="flex items-center gap-1">
      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
      <span className="font-semibold text-foreground">{rating.toFixed(1)}</span>
      <span className="text-sm text-muted-foreground">({reviewCount} reviews)</span>
    </div>
  );
}

export function CoachCard({ coach }: { coach: Coach }) {
  return (
    <Card className="flex flex-col h-full overflow-hidden hover:shadow-lg transition-shadow duration-200 rounded-lg">
      <CardHeader className="p-4 flex-row gap-4 items-center">
        <Image
          src={coach.imageUrl}
          alt={`${coach.name} profile picture`}
          width={80}
          height={80}
          className="object-cover rounded-full aspect-square"
          data-ai-hint="coach portrait"
        />
        <div className="flex-1">
          <CardTitle className="font-headline text-xl mb-1 truncate">{coach.name}</CardTitle>
          <Badge variant="secondary">{coach.sport}</Badge>
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-0 flex-grow text-sm">
        <p className="text-muted-foreground mb-3 line-clamp-3">{coach.bio}</p>
        <div className="flex flex-wrap gap-1 mb-3">
          {coach.specialization.map(spec => (
            <Badge key={spec} variant="outline">{spec}</Badge>
          ))}
        </div>
        <p className="flex items-center text-muted-foreground">
          <MapPin className="w-4 h-4 mr-1.5" />
          {coach.location}
        </p>
      </CardContent>
      <CardFooter className="p-4 border-t flex justify-between items-center">
        <CoachRating rating={coach.rating} reviewCount={coach.reviewCount} />
        <Button size="sm">Contact</Button>
      </CardFooter>
    </Card>
  );
}
