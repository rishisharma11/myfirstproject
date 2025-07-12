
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
   { 
    id: "3", 
    name: "Kenji Tanaka", 
    sport: "Swimming", 
    position: "Freestyle", 
    profilePictureUrl: "https://placehold.co/400x300.png?a=3", 
    location: "Tokyo, Japan", 
    keyStats: [{ label: "100m Freestyle", value: "48.5s" }, { label: "50m Butterfly", value: "23.1s" }], 
    skills: ["Flip Turns", "Endurance", "Starts"],
    bio: "Dedicated swimmer with a focus on long-distance freestyle events. National record holder in 200m freestyle.",
    achievements: ["National Champion 200m Free (2023)", "Olympic Qualifier (2024)"],
    academicBackground: [{ institution: "Waseda University", degree: "B.Eng. Mechanical Engineering", period: "2020-2024" }],
   },
  { 
    id: "4", 
    name: "Chloe Dubois", 
    sport: "Tennis", 
    position: "Right-handed", 
    profilePictureUrl: "https://placehold.co/400x300.png?a=4", 
    location: "Paris, France", 
    keyStats: [{ label: "WTA Ranking", value: 32 }, { label: "Aces This Season", value: 154 }], 
    skills: ["Serve", "Forehand", "Volley"],
    bio: "Aggressive baseliner with a powerful serve and a competitive spirit. Reached the quarter-finals at Roland Garros.",
    achievements: ["Roland Garros Quarter-finalist (2023)"],
    previousExperience: [{ team: "French Tennis Federation", period: "2018-2021" }] 
  },
  { 
    id: "5", 
    name: "David Miller", 
    sport: "American Football", 
    position: "Quarterback", 
    profilePictureUrl: "https://placehold.co/400x300.png?a=5", 
    location: "Texas, USA", 
    keyStats: [{ label: "Passing Yards", value: 4250 }, { label: "Touchdowns", value: 35 }], 
    skills: ["Pocket Presence", "Arm Strength", "Play-action"],
    bio: "Strategic quarterback with a knack for reading defenses and delivering under pressure. Heisman Trophy candidate.",
    currentClub: "Texas Longhorns",
    academicBackground: [{ institution: "University of Texas", degree: "B.B.A. Finance", period: "2021-2025" }],
   },
  { 
    id: "6", 
    name: "Aisha Khan", 
    sport: "Cricket", 
    position: "Batsman", 
    profilePictureUrl: "https://placehold.co/400x300.png?a=6", 
    location: "Mumbai, India", 
    keyStats: [{ label: "Batting Avg", value: 48.7 }, { label: "Centuries", value: 8 }], 
    skills: ["Cover Drive", "Spin Play", "Fielding"],
    bio: "Elegant batsman known for her classic technique and calm demeanor at the crease. Captain of the national team.",
    currentClub: "Mumbai Indians (WPL)",
    achievements: ["Player of the Series (2023)", "WPL Champion (2022)"],
   },
];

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
      setAthlete(foundAthlete || null);
      if (foundAthlete) {
        // Construct the full URL for the QR code
        setFullUrl(`${window.location.origin}/athletes/${athleteId}`);
      }
    }
  }, [params]);

  const handlePrint = () => {
    if (isClient) {
      window.print();
    }
  };

  if (athlete === undefined) {
    return (
      <div className="flex items-center justify-center h-screen bg-muted">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
      </div>
    );
  }
  
  if (athlete === null) {
    return (
       <div className="flex flex-col items-center justify-center h-screen bg-muted text-center p-4">
        <h2 className="text-2xl font-bold font-headline mb-2">Athlete Not Found</h2>
        <p className="text-muted-foreground mb-4">The resume you are looking for does not exist.</p>
        <Button asChild>
          <a href="/athletes">Discover Other Athletes</a>
        </Button>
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
