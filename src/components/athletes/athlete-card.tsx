import type { Athlete } from "@/types";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface AthleteCardProps {
  athlete: Athlete;
}

export function AthleteCard({ athlete }: AthleteCardProps) {
  return (
    <Card className="flex flex-col h-full overflow-hidden hover:shadow-xl transition-shadow duration-300 rounded-lg">
      <CardHeader className="p-0 relative">
        <Image
          src={athlete.profilePictureUrl}
          alt={`${athlete.name} profile picture`}
          width={400}
          height={300}
          className="object-cover w-full h-48"
          data-ai-hint="athlete portrait"
        />
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="font-headline text-xl mb-1 truncate">{athlete.name}</CardTitle>
        <Badge variant="secondary" className="mb-2">{athlete.sport}</Badge>
        <div className="text-sm text-muted-foreground space-y-1">
          <p className="flex items-center">
            <MapPin className="w-4 h-4 mr-1.5 text-gray-400" />
            {athlete.location}
          </p>
          {athlete.keyStats.slice(0, 1).map((stat) => (
            <p key={stat.label} className="flex items-center">
              <TrendingUp className="w-4 h-4 mr-1.5 text-gray-400" />
              {stat.label}: {stat.value}
            </p>
          ))}
        </div>
      </CardContent>
      <CardFooter className="p-4 border-t">
        <Button asChild size="sm" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
          <Link href={`/athletes/${athlete.id}`}>View Profile</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
