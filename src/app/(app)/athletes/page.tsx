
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
  { id: "3", name: "Kenji Tanaka", sport: "Swimming", position: "Freestyle", profilePictureUrl: "https://placehold.co/400x300.png?a=3", location: "Tokyo, Japan", keyStats: [{ label: "100m Freestyle", value: "48.5s" }] },
  { id: "4", name: "Chloe Dubois", sport: "Tennis", position: "Right-handed", profilePictureUrl: "https://placehold.co/400x300.png?a=4", location: "Paris, France", keyStats: [{ label: "WTA Ranking", value: 32 }] },
  { id: "5", name: "David Miller", sport: "American Football", position: "Quarterback", profilePictureUrl: "https://placehold.co/400x300.png?a=5", location: "Texas, USA", keyStats: [{ label: "Passing Yards", value: 3200 }] },
  { id: "6", name: "Aisha Khan", sport: "Cricket", position: "Batsman", profilePictureUrl: "https://placehold.co/400x300.png?a=6", location: "Mumbai, India", keyStats: [{ label: "Batting Avg", value: 45.7 }] },
  { id: '7', name: 'Rohan Kumar', sport: 'Sepak Takraw', position: 'Tekong', profilePictureUrl: 'https://storage.googleapis.com/aichat-user-images-prod/6ad5d8c6-a675-430c-ab22-2a738c62c2f0', location: 'New Delhi, India', keyStats: [{label: 'Service Aces', value: 45}] },
  { id: '8', name: 'Elena Petrova', sport: 'Gymnastics', position: 'All-around', profilePictureUrl: 'https://placehold.co/400x300.png?a=8', location: 'Moscow, Russia', keyStats: [{label: 'Total Score', value: 58.75}]},
  { id: '9', name: 'Jake Sullivan', sport: 'Golf', position: 'Pro Golfer', profilePictureUrl: 'https://placehold.co/400x300.png?a=9', location: 'Augusta, USA', keyStats: [{label: 'Handicap', value: '+2'}]},
  { id: '10', name: 'Mei Lin', sport: 'Table Tennis', position: 'Attacker', profilePictureUrl: 'https://placehold.co/400x300.png?a=10', location: 'Shanghai, China', keyStats: [{label: 'World Rank', value: 3}]},
];

const sports = ["All", "Basketball", "Soccer", "Swimming", "Tennis", "American Football", "Cricket", "Sepak Takraw", "Gymnastics", "Golf", "Table Tennis"];
const locations = ["All", "New York, USA", "Madrid, Spain", "Tokyo, Japan", "Paris, France", "Texas, USA", "Mumbai, India", "New Delhi, India", "Moscow, Russia", "Augusta, USA", "Shanghai, China"];
const positionsBySport: Record<string, string[]> = {
  All: [],
  Basketball: ["All", "Point Guard", "Shooting Guard", "Center"],
  Soccer: ["All", "Striker", "Midfielder", "Defender", "Goalkeeper"],
  "American Football": ["All", "Quarterback", "Wide Receiver", "Running Back"],
  Cricket: ["All", "Batsman", "Bowler", "All-rounder"],
  Tennis: ["All", "Right-handed", "Left-handed"],
  Swimming: ["All", "Freestyle", "Breaststroke", "Butterfly"],
  "Sepak Takraw": ["All", "Tekong", "Killer", "Feeder"],
  Gymnastics: ["All", "All-around", "Floor", "Vault"],
  Golf: ["All", "Pro Golfer", "Amateur"],
  "Table Tennis": ["All", "Attacker", "Defender"],
};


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
              <Select value={selectedPosition} onValueChange={setSelectedPosition} disabled={availablePositions.length === 0}>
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

    
