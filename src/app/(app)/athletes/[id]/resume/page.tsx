
"use client";

import { useState, useEffect } from "react";
import { useParams } from 'next/navigation';
import type { Athlete } from "@/types";
import { Loader2, Printer, UserX } from "lucide-react";
import { AthleteResume } from "@/components/athletes/athlete-resume";
import { Button } from "@/components/ui/button";
import { mockAthletes } from "@/lib/mock-data";
import Link from 'next/link';
import { Card, CardContent } from "@/components/ui/card";


export default function ResumePage() {
  const params = useParams();
  const [athlete, setAthlete] = useState<Athlete | null | undefined>(undefined);
  const [isClient, setIsClient] = useState(false);
  const [fullUrl, setFullUrl] = useState('');

  useEffect(() => {
    setIsClient(true);
    const athleteId = params.id as string;
    if (athleteId) {
      const foundAthlete = mockAthletes.find(a => a.id === athleteId);
      
      if (foundAthlete) {
        // If it's the main user, check for a custom avatar in localStorage
        if (foundAthlete.id === 'user-01') {
          const savedAvatar = localStorage.getItem('userAvatar');
          if (savedAvatar) {
            foundAthlete.profilePictureUrl = savedAvatar;
          }
        }
        setAthlete(foundAthlete);
        // Construct the full URL for the QR code
        setFullUrl(`${window.location.origin}/athletes/${athleteId}`);
      } else {
        setAthlete(null);
      }
    }
  }, [params]);

  const handlePrint = () => {
    if (isClient) {
      window.print();
    }
  };

  if (athlete === undefined || !isClient) {
    return (
      <div className="flex items-center justify-center h-screen bg-muted">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
      </div>
    );
  }
  
  if (athlete === null) {
    return (
       <div className="flex flex-col items-center justify-center h-screen bg-muted text-center p-4">
        <Card className="w-full max-w-md">
            <CardContent className="p-10 text-center">
              <UserX className="w-16 h-16 text-destructive mx-auto mb-4" />
              <h3 className="font-headline text-xl font-semibold mb-2">Athlete Not Found</h3>
              <p className="text-muted-foreground mb-6">The resume you are looking for does not exist.</p>
              <Button asChild>
                <Link href="/athletes">Discover Other Athletes</Link>
              </Button>
            </CardContent>
          </Card>
      </div>
    );
  }

  return (
    <div className="bg-muted p-4 sm:p-8 print:p-0 print:bg-white">
        <div className="max-w-4xl mx-auto">
            <div className="mb-4 flex justify-end print:hidden">
                <Button onClick={handlePrint}>
                    <Printer className="mr-2 h-4 w-4" />
                    Print / Save as PDF
                </Button>
            </div>
            <AthleteResume athlete={athlete} fullUrl={fullUrl} />
        </div>
    </div>
  );
}
