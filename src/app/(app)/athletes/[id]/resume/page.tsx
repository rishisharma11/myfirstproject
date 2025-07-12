
"use client";

import { useState, useEffect } from "react";
import { useParams, notFound } from 'next/navigation';
import type { Athlete } from "@/types";
import { Loader2, Printer } from "lucide-react";
import { AthleteResume } from "@/components/athletes/athlete-resume";
import { Button } from "@/components/ui/button";

// Reusing mock data from athlete profile page for consistency
const mockAthletes: Athlete[] = [
  { 
    id: "1", 
    name: "Alex Johnson", 
    sport: "Basketball", 
    position: "Point Guard",
    category: "Senior",
    age: 24,
    gender: "Male",
    profilePictureUrl: "https://placehold.co/400x300.png?a=1", 
    location: "New York, USA", 
    physicalStats: { height: "6'3\"", weight: "195 lbs" },
    dominantHandOrFoot: "Right",
    keyStats: [{ label: "Points/Game", value: 25.5 }, { label: "Rebounds", value: 10.2 }, { label: "Assists", value: 5.1 }], 
    bio: "Dynamic point guard with a high basketball IQ and exceptional court vision. Proven leader on and off the court, consistently elevating team performance. Seeking opportunities at the professional level.", 
    achievements: ["MVP Season 2023", "Championship Winner 2022", "All-Star Team 2021-2023"], 
    recruitmentInfo: "Agent: ProSports Agency, Contact: agent@prosports.com. Open to offers from NBA and EuroLeague.", 
    skills: ["Shooting", "Passing", "Dribbling", "Defense", "Leadership"], 
    currentClub: "New York Nets", 
    previousExperience: [{ team: "Duke Blue Devils", period: "2020-2022", achievements: ["NCAA Champion 2022"] }, { team: "High School Eagles", period: "2016-2020" }],
    academicBackground: [{ institution: "Duke University", degree: "B.A. in Sports Management", period: "2018-2022" }],
    media: [
        { type: 'video', url: '#', title: 'Season Highlights 2023', thumbnailUrl: 'https://placehold.co/400x225.png?v=1' },
        { type: 'video', url: '#', title: 'Defensive Plays Compilation', thumbnailUrl: 'https://placehold.co/400x225.png?v=2' },
        { type: 'image', url: '#', title: 'Championship Winning Shot', thumbnailUrl: 'https://placehold.co/400x225.png?i=1' }
    ],
    languages: ["English", "Spanish"]
  },
  { 
    id: "2", 
    name: "Maria Rodriguez", 
    sport: "Soccer", 
    position: "Striker",
    category: "Senior",
    age: 22,
    gender: "Female",
    profilePictureUrl: "https://placehold.co/400x300.png?a=2", 
    location: "Madrid, Spain", 
    physicalStats: { height: "5'7\"", weight: "140 lbs" },
    dominantHandOrFoot: "Right",
    keyStats: [{ label: "Goals", value: 18 }, { label: "Assists", value: 12 }], 
    bio: "Prolific striker known for her speed, agility, and clinical finishing. A team player with a strong work ethic, Maria has consistently been a top scorer in her league. Aiming for a top-tier European club.", 
    achievements: ["Golden Boot Winner 2023", "League Champion 2022, 2023"], 
    recruitmentInfo: "Available for transfer. Contact: maria.r@example.com", 
    skills: ["Finishing", "Speed", "Dribbling", "Off-ball movement"], 
    currentClub: "Real Madrid Femenino", 
    previousExperience: [{ team: "Atletico Madrid Femenino", period: "2019-2021" }],
    academicBackground: [{ institution: "University of Madrid", degree: "B.Sc. Kinesiology", period: "2019-2023" }],
  },
];

export default function ResumePage() {
  const params = useParams();
  const [athlete, setAthlete] = useState<Athlete | null>(null);
  const [isClient, setIsClient] = useState(false);
  const [fullUrl, setFullUrl] = useState('');

  useEffect(() => {
    setIsClient(true);
    const athleteId = params.id as string;
    if (athleteId) {
      const foundAthlete = mockAthletes.find(a => a.id === athleteId);
      if (foundAthlete) {
        setAthlete(foundAthlete);
        // Construct the full URL for the QR code
        setFullUrl(`${window.location.origin}/athletes/${athleteId}`);
      } else {
        // In a real app you might redirect to a 404 page
        // For this mock, we'll just show nothing or you could redirect
        console.warn("Athlete not found");
      }
    }
  }, [params]);

  const handlePrint = () => {
    if (isClient) {
      window.print();
    }
  };

  if (!isClient) {
    return (
      <div className="flex items-center justify-center h-screen bg-muted">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
      </div>
    );
  }
  
  if (!athlete) {
    return (
       <div className="flex items-center justify-center h-screen bg-muted">
        <p className="ml-4 text-lg">Athlete not found.</p>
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
