
"use client";

import React from 'react';
import type { PlayerAnalyticsData } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Heart, Flame, MapPin, Footprints, Activity } from 'lucide-react';

const MAX_STEPS = 20000;

const CircularProgress = ({ value, max }: { value: number, max: number }) => {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const progress = value / max;
  const offset = circumference * (1 - progress);

  return (
    <div className="relative w-40 h-40">
      <svg className="absolute inset-0" width="160" height="160" viewBox="0 0 160 160">
        <defs>
          <linearGradient id="progressGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--chart-2))" />
            <stop offset="100%" stopColor="hsl(var(--chart-1))" />
          </linearGradient>
        </defs>
        <circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth="12"
          className="scale-[1.25] origin-center"
        />
        <circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          stroke="url(#progressGradient)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform="rotate(-90 80 80)"
          className="scale-[1.25] origin-center transition-all duration-500"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <Footprints className="w-8 h-8 text-primary" />
        <span className="text-3xl font-bold mt-1">{value.toLocaleString()}</span>
        <span className="text-sm text-muted-foreground">steps</span>
      </div>
    </div>
  );
};

export default function PlayerTrackerCard({ player }: { player: PlayerAnalyticsData }) {
  return (
    <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
      <CardHeader className="flex flex-row items-center gap-4 pb-2">
        <Avatar className="w-12 h-12">
          <AvatarImage src={player.imageUrl} alt={player.name} data-ai-hint="player avatar" />
          <AvatarFallback>{player.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
        </Avatar>
        <div>
          <CardTitle className="font-headline text-lg">{player.name}</CardTitle>
          <CardDescription>{player.position}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center pt-4">
        <CircularProgress value={player.steps || 0} max={MAX_STEPS} />
        <div className="w-full grid grid-cols-3 gap-4 mt-6 text-center">
          <div className="flex flex-col items-center">
            <Heart className="w-6 h-6 text-red-500" />
            <span className="font-bold text-lg mt-1">{player.bpm || 'N/A'}</span>
            <span className="text-xs text-muted-foreground">bpm</span>
          </div>
           <div className="flex flex-col items-center">
            <Flame className="w-6 h-6 text-orange-500" />
            <span className="font-bold text-lg mt-1">{player.kcal?.toLocaleString() || 'N/A'}</span>
            <span className="text-xs text-muted-foreground">kcal</span>
          </div>
           <div className="flex flex-col items-center">
            <Activity className="w-6 h-6 text-green-500" />
            <span className="font-bold text-lg mt-1">{player.totalDistance.toFixed(2) || 'N/A'}</span>
            <span className="text-xs text-muted-foreground">km</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
