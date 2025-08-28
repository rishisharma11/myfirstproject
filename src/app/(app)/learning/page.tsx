
"use client";

import React, { useState, useMemo } from 'react';
import type { LearningResource } from '@/types';
import { LearningCard } from '@/components/learning/learning-card';
import { Input } from "@/components/ui/input";
import { Card, CardContent } from '@/components/ui/card';
import { Search, SlidersHorizontal, BookOpen } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from '@/components/ui/button';

const mockResources: LearningResource[] = [
  { id: 'l1', title: 'Webinar: Building Your Athlete Brand', description: 'Learn how to build a powerful personal brand on and off the field with marketing expert Jane Doe.', type: 'Webinar', category: 'Branding', author: 'Jane Doe', imageUrl: 'https://placehold.co/400x225.png?l=1', url: '#', duration: 45, aiHint: 'branding webinar' },
  { id: 'l2', title: 'The Ultimate Guide to Pre-Season Fitness', description: 'A comprehensive fitness plan to get you in peak condition for the upcoming season.', type: 'Article', category: 'Fitness', author: 'Coach John Smith', imageUrl: 'https://placehold.co/400x225.png?l=2', url: '#', aiHint: 'fitness training' },
  { id: 'l3', title: 'Video: Mastering On-Camera Interviews', description: 'Practical tips and tricks for handling media interviews with confidence and professionalism.', type: 'Tutorial', category: 'Branding', author: 'MediaPro Inc.', imageUrl: 'https://placehold.co/400x225.png?l=3', url: 'https://www.youtube.com/watch?v=example1', duration: 25, aiHint: 'media interview' },
  { id: 'l4', title: 'Athlete Career Planning 101', description: 'A step-by-step guide to planning your career path, from amateur to professional and beyond.', type: 'Course', category: 'Career', author: 'Pro Transitions', imageUrl: 'https://placehold.co/400x225.png?l=4', url: '#', aiHint: 'career planning' },
  { id: 'l5', title: 'Webinar: The Science of Recovery', description: 'Elite sports scientists explain the most effective recovery techniques to maximize performance and prevent injury.', type: 'Webinar', category: 'Fitness', author: 'Dr. Emily Carter', imageUrl: 'https://placehold.co/400x225.png?l=5', url: 'https://www.youtube.com/watch?v=example2', duration: 60, aiHint: 'sports science' },
  { id: 'l6', title: 'Mental Toughness for High-Stakes Competition', description: 'Learn techniques from sports psychologists to stay focused and perform under pressure.', type: 'Article', category: 'Mental Wellness', author: 'MindFit Performance', imageUrl: 'https://placehold.co/400x225.png?l=6', url: '#', aiHint: 'focused athlete' },
  { id: 'l7', title: 'Video: 30-Min Full Body HIIT Workout', description: 'A high-intensity interval training session for athletes. No equipment needed.', type: 'Tutorial', category: 'Fitness', author: 'FitFlex TV', imageUrl: 'https://placehold.co/400x225.png?l=7', url: 'https://www.youtube.com/watch?v=example3', duration: 30, aiHint: 'HIIT workout' },
  { id: 'l8', title: 'Video: Advanced Dribbling Drills for Basketball', description: 'Take your handles to the next level with these advanced basketball dribbling drills.', type: 'Tutorial', category: 'Performance', author: 'Hoops Academy', imageUrl: 'https://placehold.co/400x225.png?l=8', url: 'https://www.youtube.com/watch?v=example4', duration: 18, aiHint: 'basketball dribbling' },
  { id: 'l9', title: 'Video: Yoga for Athlete Flexibility & Mobility', description: 'Improve your range of motion and prevent injuries with this yoga flow designed specifically for athletes.', type: 'Tutorial', category: 'Fitness', author: 'YogaFlow', imageUrl: 'https://placehold.co/400x225.png?l=9', url: 'https://www.youtube.com/watch?v=example5', duration: 22, aiHint: 'athlete doing yoga' },
];

const categories = ["All", "Performance", "Branding", "Fitness", "Career", "Mental Wellness"];
const resourceTypes = ["All", "Webinar", "Tutorial", "Article", "Course"];

export default function LearningPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedType, setSelectedType] = useState("All");

  const filteredResources = useMemo(() => {
    return mockResources.filter(r =>
      (r.title.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (selectedCategory === "All" || r.category === selectedCategory) &&
      (selectedType === "All" || r.type === selectedType)
    );
  }, [searchTerm, selectedCategory, selectedType]);

  return (
    <div className="space-y-8">
      <section>
        <h1 className="font-headline text-4xl font-bold mb-2 text-primary flex items-center">
          <BookOpen className="w-10 h-10 mr-3" />
          Learning & Upskilling Hub
        </h1>
        <p className="text-muted-foreground mb-6">Explore tutorials, webinars, and courses to enhance your skills.</p>

        <Card className="p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label htmlFor="search-resource" className="block text-sm font-medium text-foreground mb-1">Search by Title</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input id="search-resource" type="text" placeholder="e.g., Athlete Brand" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10" />
              </div>
            </div>
            <div>
              <label htmlFor="filter-category" className="block text-sm font-medium text-foreground mb-1">Category</label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger id="filter-category"><SelectValue placeholder="Select category" /></SelectTrigger>
                <SelectContent>{categories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div>
              <label htmlFor="filter-type" className="block text-sm font-medium text-foreground mb-1">Resource Type</label>
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger id="filter-type"><SelectValue placeholder="Select type" /></SelectTrigger>
                <SelectContent>{resourceTypes.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
              </Select>
            </div>
          </div>
        </Card>
      </section>

      <section>
        {filteredResources.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.map(resource => (
              <LearningCard key={resource.id} resource={resource} />
            ))}
          </div>
        ) : (
          <Card className="col-span-full">
            <CardContent className="p-10 text-center">
              <SlidersHorizontal className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-headline text-xl font-semibold mb-2">No Resources Found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filter criteria. New content is added regularly!</p>
            </CardContent>
          </Card>
        )}
      </section>
    </div>
  );
}
