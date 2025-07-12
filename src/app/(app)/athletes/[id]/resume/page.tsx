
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
    endorsements: [
      { skill: "Leadership", count: 45 },
      { skill: "Shooting", count: 32 },
      { skill: "Clutch Performer", count: 28 },
    ],
    currentClub: "New York Nets", 
    previousExperience: [{ team: "Duke Blue Devils", period: "2020-2022", achievements: ["NCAA Champion 2022"] }, { team: "High School Eagles", period: "2016-2020" }],
    academicBackground: [{ institution: "Duke University", degree: "B.A. in Sports Management", period: "2018-2022" }],
    certificates: [
        { name: "Certified Strength and Conditioning Specialist", issuingBody: "NSCA", verified: true },
        { name: "First Aid & CPR", issuingBody: "Red Cross", verified: true },
    ],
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
    endorsements: [
      { skill: "Finishing", count: 88 },
      { skill: "Speed", count: 72 },
      { skill: "Free Kick Specialist", count: 45 },
    ],
    currentClub: "Real Madrid Femenino", 
    previousExperience: [{ team: "Atletico Madrid Femenino", period: "2019-2021" }],
    academicBackground: [{ institution: "University of Madrid", degree: "B.Sc. Kinesiology", period: "2019-2023" }],
    media: [
        { type: 'video', url: '#', title: 'Top 10 Goals 2023', thumbnailUrl: 'https://placehold.co/400x225.png?v=3' },
    ],
  },
  {
    id: '3',
    name: 'Virat Kohli',
    sport: 'Cricket',
    position: 'Batsman',
    profilePictureUrl: 'https://placehold.co/400x300.png?a=11',
    location: 'Delhi, India',
    physicalStats: { height: "5'9\"", weight: "150 lbs" },
    keyStats: [{ label: 'Batting Avg', value: 59.3 }, { label: 'Centuries', value: 70 }],
    bio: 'One of the best batsmen in the world, known for his aggressive style and consistency.',
    achievements: ['ICC Cricketer of the Year', 'Arjuna Award'],
    skills: ['Cover Drive', 'Flick Shot', 'Captaincy'],
    currentClub: 'Royal Challengers Bangalore',
    previousExperience: [{ team: "India National Team", period: "2008-Present" }],
    academicBackground: [{ institution: 'Vishal Bharti Public School', degree: 'High School', period: '2006' }],
    recruitmentInfo: 'Contact: virat.k@example.com',
  },
  {
    id: '4',
    name: 'Serena Williams',
    sport: 'Tennis',
    position: 'Right-handed',
    profilePictureUrl: 'https://placehold.co/400x300.png?a=12',
    location: 'Florida, USA',
    physicalStats: { height: "5'9\"", weight: "155 lbs" },
    keyStats: [{ label: 'Grand Slams', value: 23 }, { label: 'Career Titles', value: 73 }],
    bio: 'A legendary figure in tennis, known for her powerful serve and dominant play.',
    achievements: ['23 Grand Slam Singles Titles', '4 Olympic Gold Medals'],
    skills: ['Serve', 'Forehand', 'Mental Toughness'],
    recruitmentInfo: "Retired from professional tennis.",
  },
  {
    id: '5',
    name: 'Usain Bolt',
    sport: 'Athletics',
    position: 'Sprinter',
    profilePictureUrl: 'https://placehold.co/400x300.png?a=13',
    location: 'Kingston, Jamaica',
    physicalStats: { height: "6'5\"", weight: "207 lbs" },
    keyStats: [{ label: '100m Record', value: '9.58s' }, { label: '200m Record', value: '19.19s' }],
    bio: 'The fastest man in history, holding world records in the 100m, 200m, and 4x100m relay.',
    achievements: ['8 Olympic Gold Medals', '11 World Championship Golds'],
    skills: ['Acceleration', 'Top Speed', 'Showmanship'],
    recruitmentInfo: "Retired from professional athletics.",
  },
  {
    id: '6',
    name: 'Saina Nehwal',
    sport: 'Badminton',
    position: 'Right-handed',
    profilePictureUrl: 'https://placehold.co/400x300.png?a=14',
    location: 'Hyderabad, India',
    physicalStats: { height: "5'5\"", weight: "132 lbs" },
    keyStats: [{ label: 'Career Titles', value: 24 }, { label: 'Highest Rank', value: 1 }],
    bio: 'A trailblazer for Indian badminton, she is a former world number 1 and Olympic medalist.',
    achievements: ['Olympic Bronze Medal', 'Commonwealth Games Gold'],
    skills: ['Net Play', 'Smash', 'Court Coverage'],
    currentClub: 'Pullela Gopichand Badminton Academy',
    recruitmentInfo: "Contact: saina.n@example.com",
  },
  {
    id: '7',
    name: 'Zhu Ting',
    sport: 'Volleyball',
    position: 'Outside Hitter',
    profilePictureUrl: 'https://placehold.co/400x300.png?a=15',
    location: 'Henan, China',
    physicalStats: { height: "6'6\"", weight: "170 lbs" },
    keyStats: [{ label: 'Spike Height', value: '3.30m' }, { label: 'Block Height', value: '3.15m' }],
    bio: 'One of the most dominant volleyball players in the world, known for her powerful spikes.',
    achievements: ['Olympic Gold Medal & MVP', 'World Cup Gold & MVP'],
    skills: ['Spiking', 'Blocking', 'Serving'],
    currentClub: 'Tianjin Bohai Bank',
    recruitmentInfo: "Contact: zhu.t@example.com",
  },
  {
    id: '8',
    name: 'Michael Phelps',
    sport: 'Swimming',
    position: 'All-rounder',
    profilePictureUrl: 'https://placehold.co/400x300.png?a=16',
    location: 'Baltimore, USA',
    physicalStats: { height: "6'4\"", weight: "194 lbs" },
    keyStats: [{ label: 'Olympic Medals', value: 28 }, { label: 'Olympic Golds', value: 23 }],
    bio: 'The most decorated Olympian of all time, with a total of 28 medals.',
    achievements: ['23 Olympic Gold Medals', '26 World Championship Golds'],
    skills: ['Butterfly', 'Freestyle', 'Endurance'],
    recruitmentInfo: "Retired from professional swimming.",
  },
  {
    id: '9',
    name: 'Bajrang Punia',
    sport: 'Wrestling',
    position: '65kg Freestyle',
    profilePictureUrl: 'https://placehold.co/400x300.png?a=17',
    location: 'Haryana, India',
    physicalStats: { height: "5'5\"", weight: "143 lbs" },
    keyStats: [{ label: 'World Rank', value: 1 }, { label: 'Medals', value: 'Numerous' }],
    bio: 'An Indian freestyle wrestler who competes in the 65-kg weight category. He is a multiple world championship medalist.',
    achievements: ['Olympic Bronze Medal', 'World Championship Silver'],
    skills: ['Leg Attacks', 'Defense', 'Stamina'],
    recruitmentInfo: "Contact: bajrang.p@example.com",
  },
  {
    id: '10',
    name: 'Conor McGregor',
    sport: 'MMA',
    position: 'Lightweight',
    profilePictureUrl: 'https://placehold.co/400x300.png?a=18',
    location: 'Dublin, Ireland',
    physicalStats: { height: "5'9\"", weight: "155 lbs" },
    keyStats: [{ label: 'Knockouts', value: 19 }, { label: 'Divisions', value: 2 }],
    bio: 'A former UFC featherweight and lightweight double-champion.',
    achievements: ['UFC Featherweight Champion', 'UFC Lightweight Champion'],
    skills: ['Boxing', 'Taekwondo', 'Trash Talk'],
    recruitmentInfo: "Contact: conor.m@example.com",
  },
  {
    id: '11',
    name: 'Ma Long',
    sport: 'Table Tennis',
    position: 'Right-handed',
    profilePictureUrl: 'https://placehold.co/400x300.png?a=19',
    location: 'Anshan, China',
    physicalStats: { height: "5'9\"", weight: "154 lbs" },
    keyStats: [{ label: 'Olympic Golds', value: 5 }, { label: 'World Cups', value: 3 }],
    bio: 'Widely regarded as the greatest table tennis player of all time.',
    achievements: ['Double Grand Slam winner', '5 Olympic Gold Medals'],
    skills: ['Forehand Loop', 'Footwork', 'Serve'],
    recruitmentInfo: "Contact: ma.l@example.com",
  },
  {
    id: '12',
    name: 'Faker',
    sport: 'Esports',
    position: 'Mid Laner',
    profilePictureUrl: 'https://placehold.co/400x300.png?a=20',
    location: 'Seoul, South Korea',
    physicalStats: { height: "5'9\"", weight: "140 lbs" },
    keyStats: [{ label: 'World Titles', value: 4 }, { label: 'Game', value: 'League of Legends' }],
    bio: 'A legendary figure in esports, widely considered the best League of Legends player ever.',
    achievements: ['4x World Champion', '2x Mid-Season Invitational Champion'],
    skills: ['Mechanical Skill', 'Game Knowledge', 'Team Leadership'],
    currentClub: 'T1',
    recruitmentInfo: "Contact: faker@example.com",
  },
  {
    id: '13',
    name: 'Tiger Woods',
    sport: 'Golf',
    position: 'Pro Golfer',
    profilePictureUrl: 'https://placehold.co/400x300.png?a=21',
    location: 'Florida, USA',
    physicalStats: { height: "6'1\"", weight: "185 lbs" },
    keyStats: [{ label: 'Major Wins', value: 15 }, { label: 'PGA Tour Wins', value: 82 }],
    bio: 'One of the greatest golfers of all time, revolutionizing the sport.',
    achievements: ['15 Major Championships', '82 PGA Tour Wins'],
    skills: ['Driving', 'Iron Play', 'Putting'],
    recruitmentInfo: "Contact: tiger.w@example.com",
  },
  {
    id: '14',
    name: 'Simone Biles',
    sport: 'Gymnastics',
    position: 'All-around',
    profilePictureUrl: 'https://placehold.co/400x300.png?a=22',
    location: 'Texas, USA',
    physicalStats: { height: "4'8\"", weight: "104 lbs" },
    keyStats: [{ label: 'Olympic Medals', value: 7 }, { label: 'World Medals', value: 25 }],
    bio: 'The most decorated American gymnast, known for performing incredibly difficult skills.',
    achievements: ['7 Olympic Medals (4 gold)', 'Most World Championship medals (25)'],
    skills: ['Vault', 'Floor Exercise', 'Balance Beam'],
    recruitmentInfo: "Contact: simone.b@example.com",
  },
  {
    id: '15',
    name: 'Tadej Pogačar',
    sport: 'Cycling',
    position: 'Road Racer',
    profilePictureUrl: 'https://placehold.co/400x300.png?a=23',
    location: 'Klanec, Slovenia',
    physicalStats: { height: "5'9\"", weight: "146 lbs" },
    keyStats: [{ label: 'Tour de France Wins', value: 2 }, { label: 'Monuments', value: 3 }],
    bio: 'A Slovenian cyclist who is one of the top riders in the world, known for his versatility.',
    achievements: ['2x Tour de France Winner', 'Liège–Bastogne–Liège Winner'],
    skills: ['Climbing', 'Time Trialing', 'Grand Tour Racing'],
    currentClub: 'UAE Team Emirates',
    recruitmentInfo: "Contact: tadej.p@example.com",
  },
  {
    id: '16',
    name: 'Ryutaro Araga',
    sport: 'Karate',
    position: 'Kumite',
    profilePictureUrl: 'https://placehold.co/400x300.png?a=24',
    location: 'Kyoto, Japan',
    physicalStats: { height: "6'0\"", weight: "185 lbs" },
    keyStats: [{ label: 'World Titles', value: 2 }, { label: 'Category', value: '+84kg' }],
    bio: 'A Japanese karateka who competes in the kumite category. He is a two-time world champion.',
    achievements: ['2x World Champion', 'Asian Games Gold Medal'],
    skills: ['Speed', 'Timing', 'Gyaku-zuki'],
    recruitmentInfo: "Contact: ryutaro.a@example.com",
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
