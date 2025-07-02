
import type { Scholarship } from "@/types";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, School } from "lucide-react";

export function ScholarshipCard({ scholarship }: { scholarship: Scholarship }) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <Card className="flex flex-col h-full hover:shadow-xl transition-shadow duration-300">
      <CardHeader>
        <div className="flex justify-between items-start">
            <CardTitle className="font-headline text-xl line-clamp-2">{scholarship.title}</CardTitle>
            <Badge variant="default" className="text-lg shrink-0 ml-4">
                {formatCurrency(scholarship.amount)}
            </Badge>
        </div>
        <CardDescription className="flex items-center pt-1">
          <School className="w-4 h-4 mr-1.5 text-muted-foreground" />
          {scholarship.provider}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
         <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="capitalize">{scholarship.type}</Badge>
            {scholarship.sports.map(sport => <Badge key={sport} variant="outline">{sport}</Badge>)}
        </div>
        <p className="text-sm text-foreground/80 pt-2 border-t border-muted/50 line-clamp-3">
          {scholarship.description}
        </p>
         <div>
            <h4 className="text-xs font-semibold uppercase text-muted-foreground mb-1">Eligibility</h4>
            <div className="flex flex-wrap gap-1">
                {scholarship.eligibility.map((item) => (
                    <Badge key={item} variant="outline" className="font-normal">{item}</Badge>
                ))}
            </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
          <Link href={scholarship.url} target="_blank" rel="noopener noreferrer">
            Apply Now <ExternalLink className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
