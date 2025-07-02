
"use client";

import React, { useState, useMemo } from 'react';
import type { Scholarship } from '@/types';
import { ScholarshipCard } from '@/components/scholarships/scholarship-card';
import { Input } from "@/components/ui/input";
import { Card, CardContent } from '@/components/ui/card';
import { Search, SlidersHorizontal, GraduationCap } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const mockScholarships: Scholarship[] = [
  { id: 'sch1', title: 'NCAA Division I Athletic Scholarship', provider: 'NCAA', amount: 25000, description: 'For exceptional student-athletes competing in NCAA Division I sports. Requires strong academic standing and athletic performance.', eligibility: ['High School Senior', 'College Athlete'], sports: ['Any'], region: 'USA', url: '#', type: 'Athletic' },
  { id: 'sch2', title: 'Future Leaders in Sports Management', provider: 'Sports Management Worldwide', amount: 5000, description: 'Awarded to students pursuing a degree in sports management or a related field. Essay required.', eligibility: ['Undergraduate', 'Graduate'], sports: ['Any'], region: 'Global', url: '#', type: 'Academic' },
  { id: 'sch3', title: 'Aspiring Pro Soccer Grant', provider: 'Pro Soccer Foundation', amount: 10000, description: 'Financial support for young soccer players with professional potential to cover training and travel costs.', eligibility: ['Ages 16-20'], sports: ['Soccer'], region: 'Global', url: '#', type: 'Athletic' },
  { id: 'sch4', title: 'Women in Sports Leadership Grant', provider: 'Women\'s Sports Foundation', amount: 7500, description: 'Supports female students who demonstrate leadership potential within the sports community.', eligibility: ['Female Athlete', 'Undergraduate'], sports: ['Any'], region: 'North America', url: '#', type: 'Community' },
  { id: 'sch5', title: 'Esports Competitive Scholarship', provider: 'Global Esports Federation', amount: 15000, description: 'For top-level competitive gamers looking to pursue higher education while competing.', eligibility: ['Competitive Gamer'], sports: ['Esports'], region: 'Global', url: '#', type: 'Athletic' },
  { id: 'sch6', title: 'Local Hero Community Award', provider: 'Community Sports Council', amount: 2000, description: 'Recognizes student-athletes who make a significant positive impact in their local community through sports.', eligibility: ['High School Student'], sports: ['Any'], region: 'Local', url: '#', type: 'Community' },
];

const sports = ["All", "Any", "Soccer", "Esports"];
const regions = ["All", "Global", "USA", "North America", "Local"];
const scholarshipTypes = ["All", "Athletic", "Academic", "Community"];


export default function ScholarshipsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSport, setSelectedSport] = useState("All");
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [selectedType, setSelectedType] = useState("All");

  const filteredScholarships = useMemo(() => {
    return mockScholarships.filter(s =>
      (s.title.toLowerCase().includes(searchTerm.toLowerCase()) || s.provider.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (selectedSport === "All" || s.sports.includes(selectedSport) || s.sports.includes('Any')) &&
      (selectedRegion === "All" || s.region === selectedRegion || s.region === 'Global') &&
      (selectedType === "All" || s.type === selectedType)
    );
  }, [searchTerm, selectedSport, selectedRegion, selectedType]);

  return (
    <div className="space-y-8">
      <section>
        <h1 className="font-headline text-4xl font-bold mb-2 text-primary flex items-center">
          <GraduationCap className="w-10 h-10 mr-3" />
          Scholarships & Grants
        </h1>
        <p className="text-muted-foreground mb-6">Find financial opportunities to support your athletic and academic career.</p>

        <Card className="p-6 mb-8 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="lg:col-span-1">
              <label htmlFor="search-scholarship" className="block text-sm font-medium text-foreground mb-1">Search Title/Provider</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input id="search-scholarship" type="text" placeholder="e.g., NCAA, Future Leaders" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10" />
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
             <div>
              <label htmlFor="filter-type" className="block text-sm font-medium text-foreground mb-1">Type</label>
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger id="filter-type"><SelectValue placeholder="Select type" /></SelectTrigger>
                <SelectContent>{scholarshipTypes.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
              </Select>
            </div>
          </div>
        </Card>
      </section>

      <section>
        {filteredScholarships.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredScholarships.map(scholarship => (
              <ScholarshipCard key={scholarship.id} scholarship={scholarship} />
            ))}
          </div>
        ) : (
          <Card className="col-span-full">
            <CardContent className="p-10 text-center">
              <SlidersHorizontal className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-headline text-xl font-semibold mb-2">No Scholarships Found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filter criteria.</p>
            </CardContent>
          </Card>
        )}
      </section>
    </div>
  );
}
