
import type { SportingEvent } from "@/types";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, CalendarIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

export function EventCard({ event }: { event: SportingEvent }) {
  return (
    <Card className="flex flex-col h-full overflow-hidden hover:shadow-xl transition-shadow duration-300 rounded-lg">
      <CardHeader className="p-0">
        <Image
          src={event.imageUrl}
          alt={event.title}
          width={400}
          height={225}
          className="object-cover w-full h-48"
          data-ai-hint={event.aiHint || "event illustration"}
        />
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <div className="flex justify-between items-start mb-2">
            <Badge variant="secondary">{event.sport}</Badge>
            <Badge variant="outline">{event.type}</Badge>
        </div>
        <CardTitle className="font-headline text-lg leading-tight hover:text-primary transition-colors">
          <Link href={event.url} target="_blank" rel="noopener noreferrer">
            {event.title}
          </Link>
        </CardTitle>
        <CardDescription className="text-sm text-muted-foreground mt-1 line-clamp-2">{event.description}</CardDescription>
      </CardContent>
      <CardFooter className="p-4 border-t flex justify-between items-center">
        <div className="text-sm text-muted-foreground flex items-center">
          <CalendarIcon className="w-4 h-4 mr-1.5" />
          <span>{format(event.date, "PPP")}</span>
        </div>
        <Button asChild variant="default" size="sm">
          <Link href={event.url} target="_blank" rel="noopener noreferrer">
            Learn More <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
