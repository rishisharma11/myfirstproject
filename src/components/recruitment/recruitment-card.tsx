import type { RecruitmentOpportunity } from "@/types";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, MapPin, Building } from "lucide-react";

export function RecruitmentCard({ opportunity }: { opportunity: RecruitmentOpportunity }) {
  return (
    <Card className="flex flex-col h-full hover:shadow-xl transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="font-headline text-xl">{opportunity.title}</CardTitle>
        <CardDescription className="flex items-center pt-1">
          <Building className="w-4 h-4 mr-1.5 text-muted-foreground" />
          {opportunity.organization}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        <div className="flex justify-between items-center text-sm">
           <Badge variant="secondary">{opportunity.sport}</Badge>
           <Badge variant="outline">{opportunity.type}</Badge>
        </div>
        <p className="flex items-center text-sm text-muted-foreground">
          <MapPin className="w-4 h-4 mr-2" /> {opportunity.location}
        </p>
        <p className="text-sm text-foreground/80 pt-3 border-t border-muted/50 line-clamp-3">
          {opportunity.description}
        </p>
        <div>
          <h4 className="text-xs font-semibold uppercase text-muted-foreground mb-1">Key Requirements</h4>
          <div className="flex flex-wrap gap-1">
            {opportunity.requirements.map((req) => (
              <Badge key={req} variant="outline" className="font-normal">{req}</Badge>
            ))}
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
          <Link href={opportunity.url} target="_blank" rel="noopener noreferrer">
            Apply Now <ExternalLink className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
