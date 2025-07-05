
"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { TeamTactics, TacticalPattern } from '@/types';
import { LayoutGrid } from 'lucide-react';
import PitchDisplay from '@/components/tactics/pitch-display';
import PlayerWeightsChart from '@/components/tactics/player-weights-chart';
import ScoringEfficiency from '@/components/tactics/scoring-efficiency';
import SpatialDistribution from '@/components/tactics/spatial-distribution';


const mockTacticsData: TeamTactics[] = [
  {
    id: 'team1',
    name: 'FC Barcelona',
    patterns: [
      {
        id: 'p1',
        name: 'Pattern 1 of Barcelona',
        pitchData: {
          players: [
            { id: 3, x: 25, y: 80 }, { id: 13, x: 15, y: 50 }, { id: 14, x: 30, y: 30 },
            { id: 16, x: 45, y: 60 }, { id: 4, x: 60, y: 70 }, { id: 8, x: 65, y: 50 },
            { id: 21, x: 50, y: 20 },
          ],
          connections: [
            { from: 3, to: 13 }, { from: 13, to: 14 }, { from: 14, to: 13 },
            { from: 14, to: 16 }, { from: 16, to: 4 }, { from: 16, to: 8 },
            { from: 14, to: 21 },
          ]
        },
        playerWeights: [
            { name: "Piqué", value: 400, fill: "#8884d8" }, { name: "Alba", value: 300, fill: "#82ca9d" },
            { name: "Busquets", value: 500, fill: "#ffc658" }, { name: "Rakitić", value: 200, fill: "#e57373" },
            { name: "Iniesta", value: 450, fill: "#81d4fa" }, { name: "Messi", value: 600, fill: "#a5d6a7" },
            { name: "Suárez", value: 350, fill: "#f48fb1" }, { name: "Others", value: 250, fill: "#ce93d8" }
        ],
        scoringEfficiency: { goals: 3, segments: 282, goalRate: '1.06%' },
        spatialDistributionHeatmaps: [
          { id: 'h1', label: 'Pattern 1', imageUrl: 'https://placehold.co/300x180.png?t=1', aiHint: 'soccer heatmap' },
          { id: 'h2', label: 'Pattern 2', imageUrl: 'https://placehold.co/300x180.png?t=2', aiHint: 'soccer heatmap' },
          { id: 'h3', label: 'Pattern 3', imageUrl: 'https://placehold.co/300x180.png?t=3', aiHint: 'soccer heatmap' },
          { id: 'h4', label: 'Pattern 4', imageUrl: 'https://placehold.co/300x180.png?t=4', aiHint: 'soccer heatmap' },
        ],
      },
    ],
  },
   { id: 'team2', name: 'Real Madrid', patterns: [] },
   { id: 'team3', name: 'Atletico Madrid', patterns: [] },
   { id: 'team4', name: 'Sevilla FC', patterns: [] },
   { id: 'team5', name: 'Valencia CF', patterns: [] },
];

export default function TacticsPage() {
  const [selectedTeam, setSelectedTeam] = useState<TeamTactics>(mockTacticsData[0]);
  const [selectedPattern, setSelectedPattern] = useState<TacticalPattern | null>(mockTacticsData[0].patterns[0] || null);

  const handleSelectTeam = (team: TeamTactics) => {
    setSelectedTeam(team);
    setSelectedPattern(team.patterns[0] || null);
  };
  
  const handleSelectPattern = (pattern: any) => {
      setSelectedPattern(selectedTeam.patterns.find(p => p.id === pattern.id) || null);
  }

  return (
    <div className="space-y-8">
      <section>
        <h1 className="font-headline text-4xl font-bold mb-2 text-primary flex items-center">
            <LayoutGrid className="w-10 h-10 mr-3" />
            Soccer Tactic Analysis
        </h1>
        <p className="text-muted-foreground mb-6">Visualize tactical patterns, player analytics, and match data.</p>
      </section>

      <div className="flex flex-col md:flex-row gap-8">
        <Card className="w-full md:w-1/4 lg:w-1/5">
            <CardHeader>
                <CardTitle className="font-headline text-xl">La Liga</CardTitle>
            </CardHeader>
            <CardContent>
                <ul className="space-y-1">
                    {mockTacticsData.map(team => (
                        <li key={team.id}>
                            <Button 
                                variant="ghost" 
                                className={cn(
                                    "w-full justify-start",
                                    selectedTeam.id === team.id && "bg-accent text-accent-foreground"
                                )}
                                onClick={() => handleSelectTeam(team)}
                            >
                                {team.name}
                            </Button>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
        
        <div className="flex-1">
          <Tabs defaultValue="patterns" className="w-full">
            <TabsList>
              <TabsTrigger value="patterns">Tactical Patterns</TabsTrigger>
              <TabsTrigger value="visualization" disabled>Match Visualization</TabsTrigger>
              <TabsTrigger value="analytics" disabled>Player Analytics</TabsTrigger>
            </TabsList>
            <TabsContent value="patterns" className="mt-4">
              {selectedPattern ? (
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline text-xl">{selectedPattern.name}</CardTitle>
                        </CardHeader>
                        <CardContent className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                           <div className="lg:col-span-2">
                               <PitchDisplay pattern={selectedPattern.pitchData} />
                           </div>
                           <div>
                                <SpatialDistribution 
                                    heatmaps={selectedPattern.spatialDistributionHeatmaps} 
                                    onSelectPattern={handleSelectPattern}
                                    selectedPatternId={selectedPattern.id}
                                />
                           </div>
                        </CardContent>
                    </Card>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-lg">Player Weights</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <PlayerWeightsChart data={selectedPattern.playerWeights} />
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-lg">Scoring Efficiency</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ScoringEfficiency data={selectedPattern.scoringEfficiency} />
                            </CardContent>
                        </Card>
                    </div>
                </div>
              ) : (
                <Card>
                    <CardContent className="p-10 text-center">
                        <p className="text-muted-foreground">No tactical data available for {selectedTeam.name}.</p>
                    </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
