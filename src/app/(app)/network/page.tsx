
"use client";

import React, { useState, useMemo } from 'react';
import type { Coach } from '@/types';
import { CoachCard } from '@/components/network/coach-card';
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from '@/components/ui/button';
import { Search, SlidersHorizontal, XIcon, Network } from "lucide-react";
import { Card, CardContent } from '@/components/ui/card';

const mockCoaches: Coach[] = [
  { id: 'c1', name: 'John Smith', sport: 'Basketball', specialization: ['Shooting', 'Defense'], imageUrl: 'https://placehold.co/400x400.png?c=1', location: 'New York, USA', rating: 4.9, reviewCount: 152, bio: 'Former professional player with 10+ years of coaching experience at all levels.' },
  { id: 'c2', name: 'Maria Garcia', sport: 'Soccer', specialization: ['Goalkeeping', 'Strategy'], imageUrl: 'https://placehold.co/400x400.png?c=2', location: 'Madrid, Spain', rating: 4.8, reviewCount: 125, bio: 'UEFA A-Licensed coach specializing in developing elite goalkeepers.' },
  { id: 'c3', name: 'David Chen', sport: 'Swimming', specialization: ['Freestyle', 'Butterfly'], imageUrl: 'https://placehold.co/400x400.png?c=3', location: 'Sydney, Australia', rating: 4.9, reviewCount: 201, bio: 'Olympic-level coach with a focus on technique and race strategy.' },
  { id: 'c4', name: 'Sophie Dubois', sport: 'Tennis', specialization: ['Serve', 'Mental Toughness'], imageUrl: 'https://placehold.co/400x400.png?c=4', location: 'Paris, France', rating: 4.7, reviewCount: 93, bio: 'Helps players build a powerful serve and a resilient mindset.' },
  { id: 'c5', name: 'Liam O\'Connell', sport: 'Soccer', specialization: ['Youth Development', 'Tactical Analysis'], imageUrl: 'https://placehold.co/400x400.png?c=5', location: 'Dublin, Ireland', rating: 4.8, reviewCount: 76, bio: 'Focuses on nurturing young talent and building strong team dynamics.' },
  { id: 'c6', name: 'Ava Johnson', sport: 'Basketball', specialization: ['Agility', 'Strength & Conditioning'], imageUrl: 'https://placehold.co/400x400.png?c=6', location: 'Chicago, USA', rating: 4.9, reviewCount: 188, bio: 'Certified strength coach helping basketball players reach peak physical condition.' },

];

const sports = ["All", "Basketball", "Soccer", "Swimming", "Tennis"];
const locations = ["All", "New York, USA", "Madrid, Spain", "Sydney, Australia", "Paris, France", "Dublin, Ireland", "Chicago, USA"];

export default function CoachNetworkPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSport, setSelectedSport] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All");

  const filteredCoaches = useMemo(() => {
    return mockCoaches.filter(coach =>
      (coach.name.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (selectedSport === "All" || coach.sport === selectedSport) &&
      (selectedLocation === "All" || coach.location === selectedLocation)
    );
  }, [searchTerm, selectedSport, selectedLocation]);
  
  const resetFilters = () => {
    setSearchTerm("");
    setSelectedSport("All");
    setSelectedLocation("All");
  };

  return (
    <div className="space-y-8">
      <section>
        <h1 className="font-headline text-4xl font-bold mb-2 text-primary flex items-center">
            <Network className="w-10 h-10 mr-3" />
            Coach & Mentor Network
        </h1>
        <p className="text-muted-foreground mb-6">Find experienced professionals and mentors to elevate your game.</p>
        
        <Card className="p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            <div className="lg:col-span-2">
              <label htmlFor="search-coach" className="block text-sm font-medium text-foreground mb-1">Search by Name</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="search-coach"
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
              <Select value={selectedSport} onValueChange={setSelectedSport}>
                <SelectTrigger id="filter-sport">
                  <SelectValue placeholder="Select sport" />
                </SelectTrigger>
                <SelectContent>
                  {sports.map(sport => <SelectItem key={sport} value={sport}>{sport}</SelectItem>)}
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
             {(searchTerm || selectedSport !== "All" || selectedLocation !== "All") && (
                <Button onClick={resetFilters} variant="outline" className="w-full lg:col-start-4">
                  <XIcon className="mr-2 h-4 w-4" /> Reset
                </Button>
              )}
          </div>
        </Card>
      </section>
      
      <section>
        {filteredCoaches.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCoaches.map(coach => (
              <CoachCard key={coach.id} coach={coach} />
            ))}
          </div>
        ) : (
          <Card className="col-span-full">
            <CardContent className="p-10 text-center">
              <SlidersHorizontal className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-headline text-xl font-semibold mb-2">No Coaches Found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filter criteria.</p>
            </CardContent>
          </Card>
        )}
      </section>
    </div>
  );
}
