
"use client";

import React, { useState, useMemo } from 'react';
import type { Trial } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { format } from 'date-fns';
import { Search, MapPin, Calendar, Shield, ExternalLink, SlidersHorizontal, ClipboardList } from 'lucide-react';

const mockTrials: Trial[] = [
  { id: 't1', title: 'U-19 National Soccer Trials', organization: 'National Soccer Association', sport: 'Soccer', location: 'New York, USA', date: new Date(2024, 8, 10), description: 'Open trials for the U-19 national team selection. Exceptional talent scouted for professional pathways.', url: '#', type: 'Association' },
  { id: 't2', title: 'FC Barcelona Youth Academy Tryouts', organization: 'FC Barcelona', sport: 'Soccer', location: 'Barcelona, Spain', date: new Date(2024, 8, 15), description: 'A chance to join the prestigious La Masia academy. Open for ages 12-16.', url: '#', type: 'Academy' },
  { id: 't3', title: 'Lakers Basketball Open Tryouts', organization: 'Los Angeles Lakers', sport: 'Basketball', location: 'Los Angeles, USA', date: new Date(2024, 8, 20), description: 'Open tryouts for a spot on the G-League affiliate team, the South Bay Lakers.', url: '#', type: 'Club' },
  { id: 't4', title: 'Paris Saint-Germain Handball Academy', organization: 'PSG Handball', sport: 'Handball', location: 'Paris, France', date: new Date(2024, 9, 5), description: 'Scouting talented young handball players for our elite youth academy program.', url: '#', type: 'Academy' },
  { id: 't5', title: 'Cricket Australia National Trials', organization: 'Cricket Australia', sport: 'Cricket', location: 'Sydney, Australia', date: new Date(2024, 9, 12), description: 'Trials for fast bowlers and batsmen for the upcoming domestic season.', url: '#', type: 'Association' },
  { id: 't6', title: 'Tokyo Giants Baseball Tryouts', organization: 'Tokyo Giants', sport: 'Baseball', location: 'Tokyo, Japan', date: new Date(2024, 9, 22), description: 'Looking for pitchers and catchers for our minor league teams.', url: '#', type: 'Club' },
];

const sports = ["All", "Soccer", "Basketball", "Handball", "Cricket", "Baseball"];
const locations = ["All", "New York, USA", "Barcelona, Spain", "Los Angeles, USA", "Paris, France", "Sydney, Australia", "Tokyo, Japan"];
const trialTypes = ["All", "Club", "Association", "Academy"];

export default function TrialsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSport, setSelectedSport] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [selectedType, setSelectedType] = useState("All");

  const filteredTrials = useMemo(() => {
    return mockTrials.filter(trial =>
      (trial.title.toLowerCase().includes(searchTerm.toLowerCase()) || trial.organization.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (selectedSport === "All" || trial.sport === selectedSport) &&
      (selectedLocation === "All" || trial.location === selectedLocation) &&
      (selectedType === "All" || trial.type === selectedType)
    );
  }, [searchTerm, selectedSport, selectedLocation, selectedType]);

  return (
    <div className="space-y-8">
      <section>
        <h1 className="font-headline text-4xl font-bold mb-2 text-primary flex items-center">
            <ClipboardList className="w-10 h-10 mr-3" />
            Trials & Academies
        </h1>
        <p className="text-muted-foreground mb-6">Discover official trials from clubs, associations, and academies around the world.</p>

        <Card className="p-6 mb-8 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="lg:col-span-1">
              <label htmlFor="search-trial" className="block text-sm font-medium text-foreground mb-1">Search by Title/Org</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="search-trial"
                  type="text"
                  placeholder="e.g., FC Barcelona"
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
             <div>
              <label htmlFor="filter-type" className="block text-sm font-medium text-foreground mb-1">Type</label>
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger id="filter-type">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  {trialTypes.map(type => <SelectItem key={type} value={type}>{type}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>
      </section>

      <section>
        {filteredTrials.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTrials.map(trial => (
              <Card key={trial.id} className="flex flex-col h-full hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <CardTitle className="font-headline text-xl">{trial.title}</CardTitle>
                  <CardDescription className="flex items-center pt-1">
                    <Shield className="w-4 h-4 mr-1.5 text-muted-foreground" />
                    {trial.organization}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow space-y-3">
                  <div className="flex justify-between items-center text-sm">
                     <Badge variant="secondary">{trial.sport}</Badge>
                     <Badge variant="outline">{trial.type}</Badge>
                  </div>
                  <div className="text-sm text-muted-foreground space-y-2">
                     <p className="flex items-center">
                       <MapPin className="w-4 h-4 mr-2" /> {trial.location}
                     </p>
                      <p className="flex items-center">
                       <Calendar className="w-4 h-4 mr-2" /> {format(trial.date, "PPP")}
                     </p>
                  </div>
                  <p className="text-sm text-foreground/80 pt-2 border-t border-muted/50 line-clamp-3">
                    {trial.description}
                  </p>
                </CardContent>
                <CardFooter>
                  <Button asChild className="w-full">
                    <Link href={trial.url} target="_blank" rel="noopener noreferrer">
                      View Details <ExternalLink className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="col-span-full">
            <CardContent className="p-10 text-center">
              <SlidersHorizontal className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-headline text-xl font-semibold mb-2">No Trials Found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filter criteria.</p>
            </CardContent>
          </Card>
        )}
      </section>
    </div>
  );
}
