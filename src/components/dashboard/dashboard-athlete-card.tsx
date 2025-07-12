
import type { Athlete } from "@/types";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

interface DashboardAthleteCardProps {
  athlete: Athlete;
}

export function DashboardAthleteCard({ athlete }: DashboardAthleteCardProps) {
  const degreeInfo = athlete.academicBackground?.[0];

  return (
    <Card className="hover:bg-muted/50 transition-colors">
      <CardContent className="p-3 flex items-center gap-4">
        <Avatar className="h-14 w-14">
            <AvatarImage src={athlete.profilePictureUrl} alt={athlete.name} data-ai-hint="athlete avatar" />
            <AvatarFallback>{athlete.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <p className="font-semibold">{athlete.name}</p>
          <div className="flex items-center gap-2">
            <Badge variant="secondary">{athlete.sport}</Badge>
            {athlete.position && <Badge variant="outline">{athlete.position}</Badge>}
          </div>
          {degreeInfo && (
            <p className="text-xs text-muted-foreground mt-1 flex items-center">
              <GraduationCap className="w-3 h-3 mr-1.5" />
              {degreeInfo.degree} ({degreeInfo.period})
            </p>
          )}
        </div>
        <Button asChild size="sm" variant="ghost">
          <Link href={`/athletes/${athlete.id}`}>
            View Profile <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
