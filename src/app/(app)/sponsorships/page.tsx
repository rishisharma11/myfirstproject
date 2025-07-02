
"use client";

import React, { useState, useMemo } from 'react';
import type { Sponsorship } from '@/types';
import { SponsorshipCard } from '@/components/sponsorships/sponsorship-card';
import { Input } from "@/components/ui/input";
import { Card, CardContent } from '@/components/ui/card';
import { Search, SlidersHorizontal, Handshake } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const mockSponsorships: Sponsorship[] = [
  { id: 's1', brandName: 'Nike', brandLogoUrl: 'https://placehold.co/100x100.png?b=1', title: 'Elite Athlete Program', description: 'Seeking top-tier athletes in Track & Field and Basketball for full equipment and travel sponsorship.', sports: ['Track & Field', 'Basketball'], region: 'Global', url: '#' },
  { id: 's2', brandName: 'Red Bull', brandLogoUrl: 'https://placehold.co/100x100.png?b=2', title: 'Action Sports Partnership', description: 'Partnering with athletes in extreme sports like Skateboarding, Surfing, and BMX.', sports: ['Skateboarding', 'Surfing', 'BMX'], region: 'North America', url: '#' },
  { id: 's3', brandName: 'Gatorade', brandLogoUrl: 'https://placehold.co/100x100.png?b=3', title: 'Fuel Tomorrow Initiative', description: 'Supporting young, up-and-coming athletes in any sport with nutritional and financial aid.', sports: ['Any'], region: 'USA', url: '#' },
  { id: 's4', brandName: 'Adidas', brandLogoUrl: 'https://placehold.co/100x100.png?b=4', title: 'Next-Gen Soccer Stars', description: 'Looking for promising soccer talent (ages 16-20) for our development program.', sports: ['Soccer'], region: 'Europe', url: '#' },
];

const sports = ["All", "Track & Field", "Basketball", "Skateboarding", "Surfing", "BMX", "Soccer", "Any"];
const regions = ["All", "Global", "North America", "USA", "Europe"];

export default function SponsorshipsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSport, setSelectedSport] = useState("All");
  const [selectedRegion, setSelectedRegion] = useState("All");

  const filteredSponsorships = useMemo(() => {
    return mockSponsorships.filter(s =>
      (s.title.toLowerCase().includes(searchTerm.toLowerCase()) || s.brandName.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (selectedSport === "All" || s.sports.includes(selectedSport) || s.sports.includes('Any')) &&
      (selectedRegion === "All" || s.region === selectedRegion || s.region === 'Global')
    );
  }, [searchTerm, selectedSport, selectedRegion]);

  return (
    <div className="space-y-8">
      <section>
        <h1 className="font-headline text-4xl font-bold mb-2 text-primary flex items-center">
          <Handshake className="w-10 h-10 mr-3" />
          Sponsorships & Brand Connect
        </h1>
        <p className="text-muted-foreground mb-6">Find sponsorship opportunities from leading brands.</p>

        <Card className="p-6 mb-8 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label htmlFor="search-sponsorship" className="block text-sm font-medium text-foreground mb-1">Search Brand/Title</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input id="search-sponsorship" type="text" placeholder="e.g., Nike, Elite Program" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10" />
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
              <label htmlFor="filter-region" className="block text-sm font-medium text-foreground mb-1">Region</label>
              <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                <SelectTrigger id="filter-region"><SelectValue placeholder="Select region" /></SelectTrigger>
                <SelectContent>{regions.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}</SelectContent>
              </Select>
            </div>
          </div>
        </Card>
      </section>

      <section>
        {filteredSponsorships.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredSponsorships.map(sponsorship => (
              <SponsorshipCard key={sponsorship.id} sponsorship={sponsorship} />
            ))}
          </div>
        ) : (
          <Card className="col-span-full">
            <CardContent className="p-10 text-center">
              <SlidersHorizontal className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-headline text-xl font-semibold mb-2">No Sponsorships Found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filter criteria.</p>
            </CardContent>
          </Card>
        )}
      </section>
    </div>
  );
}
