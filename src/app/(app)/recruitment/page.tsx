"use client";

import React, { useState, useMemo } from 'react';
import type { RecruitmentOpportunity } from '@/types';
import { RecruitmentCard } from '@/components/recruitment/recruitment-card';
import { Input } from "@/components/ui/input";
import { Card, CardContent } from '@/components/ui/card';
import { Search, SlidersHorizontal, Briefcase } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const mockOpportunities: RecruitmentOpportunity[] = [
  { id: 'ro1', title: 'Professional Basketball Player', organization: 'New York Nets', sport: 'Basketball', location: 'New York, USA', description: 'Seeking a dynamic shooting guard for our professional roster. Must have prior professional or high-level collegiate experience.', requirements: ['Min. 3 years experience', 'Excellent shooting', 'Team player'], type: 'Full-time', url: '#' },
  { id: 'ro2', title: 'Lead Striker', organization: 'Real Madrid Femenino', sport: 'Soccer', location: 'Madrid, Spain', description: 'Looking for a clinical finisher to lead our attack. Proven goal-scoring record in a top European league is essential.', requirements: ['Top-flight league experience', '20+ goals per season', 'EU Passport'], type: 'Full-time', url: '#' },
  { id: 'ro3', title: 'Tennis Pro for Coaching Staff', organization: 'Paris Tennis Academy', sport: 'Tennis', location: 'Paris, France', description: 'Join our world-class coaching staff. We are looking for a former professional player with a passion for developing young talent.', requirements: ['Former ATP/WTA ranking', 'Coaching certifications', 'Fluent in English & French'], type: 'Full-time', url: '#' },
  { id: 'ro4', title: 'Part-time Swimming Instructor', organization: 'Tokyo Aquatics Center', sport: 'Swimming', location: 'Tokyo, Japan', description: 'We need experienced swimming instructors for our evening and weekend programs. All competitive strokes required.', requirements: ['Lifeguard Certified', '3+ years teaching', 'Competitive background'], type: 'Part-time', url: '#' },
  { id: 'ro5', title: 'Cricket Analyst (Contract)', organization: 'Mumbai Champions', sport: 'Cricket', location: 'Mumbai, India', description: '6-month contract for a data analyst to support our coaching staff with performance metrics and opposition scouting.', requirements: ['Statistics background', 'Cricket knowledge', 'Data visualization skills'], type: 'Contract', url: '#' },
];


const sports = ["All", "Basketball", "Soccer", "Tennis", "Swimming", "Cricket"];
const locations = ["All", "New York, USA", "Madrid, Spain", "Paris, France", "Tokyo, Japan", "Mumbai, India"];
const jobTypes = ["All", "Full-time", "Part-time", "Contract"];

export default function RecruitmentPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSport, setSelectedSport] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [selectedType, setSelectedType] = useState("All");

  const filteredOpportunities = useMemo(() => {
    return mockOpportunities.filter(op =>
      (op.title.toLowerCase().includes(searchTerm.toLowerCase()) || op.organization.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (selectedSport === "All" || op.sport === selectedSport) &&
      (selectedLocation === "All" || op.location === selectedLocation) &&
      (selectedType === "All" || op.type === selectedType)
    );
  }, [searchTerm, selectedSport, selectedLocation, selectedType]);

  return (
    <div className="space-y-8">
      <section>
        <h1 className="font-headline text-4xl font-bold mb-2 text-primary flex items-center">
          <Briefcase className="w-10 h-10 mr-3" />
          Recruitment Opportunities
        </h1>
        <p className="text-muted-foreground mb-6">Find and apply to the latest recruitment postings from top organizations.</p>

        <Card className="p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="lg:col-span-1">
              <label htmlFor="search-opportunity" className="block text-sm font-medium text-foreground mb-1">Search Title/Organization</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input id="search-opportunity" type="text" placeholder="e.g., Real Madrid" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10" />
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
              <label htmlFor="filter-location" className="block text-sm font-medium text-foreground mb-1">Location</label>
              <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                <SelectTrigger id="filter-location"><SelectValue placeholder="Select location" /></SelectTrigger>
                <SelectContent>{locations.map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div>
              <label htmlFor="filter-type" className="block text-sm font-medium text-foreground mb-1">Job Type</label>
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger id="filter-type"><SelectValue placeholder="Select type" /></SelectTrigger>
                <SelectContent>{jobTypes.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
              </Select>
            </div>
          </div>
        </Card>
      </section>

      <section>
        {filteredOpportunities.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredOpportunities.map(op => (
              <RecruitmentCard key={op.id} opportunity={op} />
            ))}
          </div>
        ) : (
          <Card className="col-span-full">
            <CardContent className="p-10 text-center">
              <SlidersHorizontal className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-headline text-xl font-semibold mb-2">No Opportunities Found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filter criteria.</p>
            </CardContent>
          </Card>
        )}
      </section>
    </div>
  );
}
