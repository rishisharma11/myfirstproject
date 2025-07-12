
import type { Trial } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { format } from 'date-fns';
import { Shield, MapPin, Calendar, ExternalLink } from 'lucide-react';

export function TrialCard({ trial }: { trial: Trial }) {
  return (
    <Card className="flex flex-col h-full hover:shadow-xl transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="font-headline text-xl">{trial.title}</CardTitle>
        <CardDescription className="flex items-center pt-1">
          <Shield className="w-4 h-4 mr-1.5 text-muted-foreground" />
          {trial.organization}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-3">
        <div className="flex justify-between items-center text-sm">
           <Badge variant="secondary">{trial.sport}</Badge>
           <Badge variant="outline">{trial.type}</Badge>
        </div>
        <div className="text-sm text-muted-foreground space-y-2">
           <p className="flex items-center">
             <MapPin className="w-4 h-4 mr-2" /> {trial.location}
           </p>
            <p className="flex items-center">
             <Calendar className="w-4 h-4 mr-2" /> {format(trial.date, "PPP")}
           </p>
        </div>
        <p className="text-sm text-foreground/80 pt-2 border-t border-muted/50 line-clamp-3">
          {trial.description}
        </p>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
          <Link href={trial.url} target="_blank" rel="noopener noreferrer">
            View Details <ExternalLink className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
