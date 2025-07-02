
"use client";

import React, { useState, useMemo } from 'react';
import type { SportingEvent } from '@/types';
import { EventCard } from '@/components/events/event-card';
import { Input } from "@/components/ui/input";
import { Card, CardContent } from '@/components/ui/card';
import { Search, SlidersHorizontal, Trophy } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from '@/components/ui/button';

const mockEvents: SportingEvent[] = [
  { id: 'e1', title: 'Global Soccer Challenge', description: 'An online tournament for amateur soccer teams worldwide. Compete for cash prizes and glory.', sport: 'Soccer', date: new Date(2024, 9, 5), location: 'Online', type: 'Tournament', imageUrl: 'https://placehold.co/400x225.png?e=1', url: '#', aiHint: 'soccer game' },
  { id: 'e2', title: '30-Day Running Challenge', description: 'Track your runs for 30 days and compete on a global leaderboard. All levels welcome.', sport: 'Running', date: new Date(2024, 8, 1), location: 'Online', type: 'Challenge', imageUrl: 'https://placehold.co/400x225.png?e=2', url: '#', aiHint: 'runner silhouette' },
  { id: 'e3', title: 'The Art of the Serve: Tennis Webinar', description: 'Join tennis legend Andre Agassi for a live webinar on mastering your serve.', sport: 'Tennis', date: new Date(2024, 8, 25), location: 'Online', type: 'Webinar', imageUrl: 'https://placehold.co/400x225.png?e=3', url: '#', aiHint: 'tennis racket' },
  { id: 'e4', title: 'Hoops AI: Basketball Analytics Tournament', description: 'A competition for data scientists and basketball enthusiasts to build the best predictive models.', sport: 'Basketball', date: new Date(2024, 9, 20), location: 'Online', type: 'Challenge', imageUrl: 'https://placehold.co/400x225.png?e=4', url: '#', aiHint: 'basketball court' },
];

const sports = ["All", "Soccer", "Running", "Tennis", "Basketball"];
const eventTypes = ["All", "Challenge", "Tournament", "Webinar"];

export default function EventsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSport, setSelectedSport] = useState("All");
  const [selectedType, setSelectedType] = useState("All");

  const filteredEvents = useMemo(() => {
    return mockEvents.filter(e =>
      (e.title.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (selectedSport === "All" || e.sport === selectedSport) &&
      (selectedType === "All" || e.type === selectedType)
    );
  }, [searchTerm, selectedSport, selectedType]);

  return (
    <div className="space-y-8">
      <section>
        <h1 className="font-headline text-4xl font-bold mb-2 text-primary flex items-center">
          <Trophy className="w-10 h-10 mr-3" />
          Events & Challenges
        </h1>
        <p className="text-muted-foreground mb-6">Compete, learn, and grow with our online events.</p>

        <Card className="p-6 mb-8 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label htmlFor="search-event" className="block text-sm font-medium text-foreground mb-1">Search by Title</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input id="search-event" type="text" placeholder="e.g., Global Challenge" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10" />
              </div>
            </div>
            <div>
              <label htmlFor="filter-sport" className="block text-sm font-medium text-foreground mb-1">Sport</label>
              <Select value={selectedSport} onValueChange={setSelectedSport}>
                <SelectTrigger id="filter-sport"><SelectValue placeholder="Select sport" /></SelectTrigger>
                <SelectContent>{sports.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div>
              <label htmlFor="filter-type" className="block text-sm font-medium text-foreground mb-1">Event Type</label>
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger id="filter-type"><SelectValue placeholder="Select type" /></SelectTrigger>
                <SelectContent>{eventTypes.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
              </Select>
            </div>
          </div>
        </Card>
      </section>

      <section>
        {filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <Card className="col-span-full">
            <CardContent className="p-10 text-center">
              <SlidersHorizontal className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-headline text-xl font-semibold mb-2">No Events Found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filter criteria. Stay tuned for new events!</p>
            </CardContent>
          </Card>
        )}
      </section>
    </div>
  );
}
