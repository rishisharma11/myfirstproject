
import type { Sponsorship } from "@/types";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Globe, ExternalLink } from "lucide-react";

export function SponsorshipCard({ sponsorship }: { sponsorship: Sponsorship }) {
  return (
    <Card className="flex flex-col h-full hover:shadow-xl transition-shadow duration-300">
      <CardHeader className="flex flex-row items-start gap-4">
        <Image
          src={sponsorship.brandLogoUrl}
          alt={`${sponsorship.brandName} Logo`}
          width={64}
          height={64}
          className="rounded-lg border p-1"
          data-ai-hint="brand logo"
        />
        <div className="flex-1">
          <CardTitle className="font-headline text-xl">{sponsorship.title}</CardTitle>
          <CardDescription>by {sponsorship.brandName}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-2">{sponsorship.description}</p>
        <div className="space-y-2">
          <div>
            <h4 className="text-xs font-semibold uppercase text-muted-foreground">Relevant Sports</h4>
            <div className="flex flex-wrap gap-1 mt-1">
              {sponsorship.sports.map(sport => <Badge key={sport} variant="secondary">{sport}</Badge>)}
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="border-t pt-4 flex justify-between items-center">
        <Badge variant="outline" className="flex items-center gap-1.5">
          <Globe className="w-3 h-3" /> {sponsorship.region}
        </Badge>
        <Button asChild size="sm">
          <Link href={sponsorship.url} target="_blank" rel="noopener noreferrer">
            Apply Now <ExternalLink className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
