
"use client";

import React, { useState, useMemo } from 'react';
import { AthleteCard } from "@/components/athletes/athlete-card";
import type { Athlete } from "@/types";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from '@/components/ui/button';
import { Search, SlidersHorizontal, XIcon } from "lucide-react";
import { Card, CardContent } from '@/components/ui/card';

// Mock data for athletes
const mockAthletes: Athlete[] = [
  { id: "1", name: "Alex Johnson", sport: "Basketball", position: "Point Guard", profilePictureUrl: "https://placehold.co/400x300.png?a=1", location: "New York, USA", keyStats: [{ label: "Points/Game", value: 25.5 }] },
  { id: "2", name: "Maria Rodriguez", sport: "Soccer", position: "Striker", profilePictureUrl: "https://placehold.co/400x300.png?a=2", location: "Madrid, Spain", keyStats: [{ label: "Goals", value: 18 }] },
  { id: "3", name: "Virat Kohli", sport: "Cricket", position: "Batsman", profilePictureUrl: "https://placehold.co/400x300.png?a=11", location: "Delhi, India", keyStats: [{ label: "Batting Avg", value: 59.3 }] },
  { id: "4", name: "Serena Williams", sport: "Tennis", position: "Right-handed", profilePictureUrl: "https://placehold.co/400x300.png?a=12", location: "Florida, USA", keyStats: [{ label: "Grand Slams", value: 23 }] },
  { id: "5", name: "Usain Bolt", sport: "Athletics", position: "Sprinter", profilePictureUrl: "https://placehold.co/400x300.png?a=13", location: "Kingston, Jamaica", keyStats: [{ label: "100m Record", value: "9.58s" }] },
  { id: "6", name: "Saina Nehwal", sport: "Badminton", position: "Right-handed", profilePictureUrl: "https://placehold.co/400x300.png?a=14", location: "Hyderabad, India", keyStats: [{ label: "Career Titles", value: 24 }] },
  { id: "7", name: "Zhu Ting", sport: "Volleyball", position: "Outside Hitter", profilePictureUrl: "https://placehold.co/400x300.png?a=15", location: "Henan, China", keyStats: [{ label: "Spike Height", value: "3.30m" }] },
  { id: "8", name: "Michael Phelps", sport: "Swimming", position: "All-rounder", profilePictureUrl: "https://placehold.co/400x300.png?a=16", location: "Baltimore, USA", keyStats: [{ label: "Olympic Medals", value: 28 }] },
  { id: "9", name: "Bajrang Punia", sport: "Wrestling", position: "65kg Freestyle", profilePictureUrl: "https://placehold.co/400x300.png?a=17", location: "Haryana, India", keyStats: [{ label: "World Rank", value: 1 }] },
  { id: "10", name: "Conor McGregor", sport: "MMA", position: "Lightweight", profilePictureUrl: "https://placehold.co/400x300.png?a=18", location: "Dublin, Ireland", keyStats: [{ label: "Knockouts", value: 19 }] },
  { id: "11", name: "Ma Long", sport: "Table Tennis", position: "Right-handed", profilePictureUrl: "https://placehold.co/400x300.png?a=19", location: "Anshan, China", keyStats: [{ label: "Olympic Golds", value: 5 }] },
  { id: "12", name: "Faker", sport: "Esports", position: "Mid Laner", profilePictureUrl: "https://placehold.co/400x300.png?a=20", location: "Seoul, South Korea", keyStats: [{ label: "World Titles", value: 4 }] },
  { id: "13", name: "Tiger Woods", sport: "Golf", position: "Pro Golfer", profilePictureUrl: "https://placehold.co/400x300.png?a=21", location: "Florida, USA", keyStats: [{ label: "Major Wins", value: 15 }] },
  { id: "14", name: "Simone Biles", sport: "Gymnastics", position: "All-around", profilePictureUrl: "https://placehold.co/400x300.png?a=22", location: "Texas, USA", keyStats: [{ label: "Olympic Medals", value: 7 }] },
  { id: "15", name: "Tadej Pogačar", sport: "Cycling", position: "Road Racer", profilePictureUrl: "https://placehold.co/400x300.png?a=23", location: "Klanec, Slovenia", keyStats: [{ label: "Tour de France Wins", value: 2 }] },
  { id: "16", name: "Ryutaro Araga", sport: "Karate", position: "Kumite", profilePictureUrl: "https://placehold.co/400x300.png?a=24", location: "Kyoto, Japan", keyStats: [{ label: "World Titles", value: 2 }] },
];

const sports = ["All", ...new Set(mockAthletes.map(a => a.sport))];
const locations = ["All", ...new Set(mockAthletes.map(a => a.location))];

const positionsBySport: Record<string, string[]> = mockAthletes.reduce((acc, athlete) => {
  if (athlete.sport && athlete.position) {
    if (!acc[athlete.sport]) {
      acc[athlete.sport] = ['All'];
    }
    if (!acc[athlete.sport].includes(athlete.position)) {
      acc[athlete.sport].push(athlete.position);
    }
  }
  return acc;
}, {} as Record<string, string[]>);


export default function AthleteDiscoveryPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSport, setSelectedSport] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [selectedPosition, setSelectedPosition] = useState("All");

  const handleSportChange = (sport: string) => {
    setSelectedSport(sport);
    setSelectedPosition("All"); // Reset position when sport changes
  };

  const filteredAthletes = useMemo(() => {
    return mockAthletes.filter(athlete =>
      athlete.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (selectedSport === "All" || athlete.sport === selectedSport) &&
      (selectedLocation === "All" || athlete.location === selectedLocation) &&
      (selectedPosition === "All" || athlete.position === selectedPosition)
    );
  }, [searchTerm, selectedSport, selectedLocation, selectedPosition]);

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedSport("All");
    setSelectedLocation("All");
    setSelectedPosition("All");
  };

  const availablePositions = positionsBySport[selectedSport] || [];

  return (
    <div className="space-y-8">
      <section>
        <h1 className="font-headline text-4xl font-bold mb-2 text-primary">Discover Athletes</h1>
        <p className="text-muted-foreground mb-6">Find talented athletes based on your criteria.</p>
        
        <Card className="p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            <div className="lg:col-span-4">
              <label htmlFor="search-athlete" className="block text-sm font-medium text-foreground mb-1">Search by Name</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="search-athlete"
                  type="text"
                  placeholder="Search by name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <label htmlFor="filter-sport" className="block text-sm font-medium text-foreground mb-1">Sport</label>
              <Select value={selectedSport} onValueChange={handleSportChange}>
                <SelectTrigger id="filter-sport">
                  <SelectValue placeholder="Select sport" />
                </SelectTrigger>
                <SelectContent>
                  {sports.map(sport => <SelectItem key={sport} value={sport}>{sport}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
             <div>
              <label htmlFor="filter-position" className="block text-sm font-medium text-foreground mb-1">Position</label>
              <Select value={selectedPosition} onValueChange={setSelectedPosition} disabled={availablePositions.length <= 1}>
                <SelectTrigger id="filter-position">
                  <SelectValue placeholder="Select position" />
                </SelectTrigger>
                <SelectContent>
                  {availablePositions.map(position => <SelectItem key={position} value={position}>{position}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label htmlFor="filter-location" className="block text-sm font-medium text-foreground mb-1">Location</label>
              <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                <SelectTrigger id="filter-location">
                  <SelectValue placeholder="Select location" />
                </SelectTrigger>
                <SelectContent>
                  {locations.map(location => <SelectItem key={location} value={location}>{location}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
             {(searchTerm || selectedSport !== "All" || selectedLocation !== "All" || selectedPosition !== "All") && (
                <Button onClick={resetFilters} variant="outline" className="w-full">
                  <XIcon className="mr-2 h-4 w-4" /> Reset Filters
                </Button>
              )}
          </div>
        </Card>
      </section>

      <section>
        {filteredAthletes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredAthletes.map(athlete => (
              <AthleteCard key={athlete.id} athlete={athlete} />
            ))}
          </div>
        ) : (
          <Card className="col-span-full">
            <CardContent className="p-10 text-center">
              <SlidersHorizontal className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-headline text-xl font-semibold mb-2">No Athletes Found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filter criteria.</p>
            </CardContent>
          </Card>
        )}
      </section>
    </div>
  );
}

    