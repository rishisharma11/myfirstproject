
"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { TeamTactics, TacticalPattern } from '@/types';
import { LayoutGrid, Video } from 'lucide-react';
import PitchDisplay from '@/components/tactics/pitch-display';
import PlayerWeightsChart from '@/components/tactics/player-weights-chart';
import ScoringEfficiency from '@/components/tactics/scoring-efficiency';
import SpatialDistribution from '@/components/tactics/spatial-distribution';
import PlayerAnalyticsTable from '@/components/tactics/player-analytics-table';
import PlayerTrackerCard from '@/components/tactics/player-tracker-card';
import MatchVisualization from '@/components/tactics/match-visualization';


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
          { id: 'p1', label: 'Pattern 1', imageUrl: 'https://placehold.co/300x180.png?t=1', aiHint: 'soccer heatmap' },
          { id: 'p2', label: 'Pattern 2', imageUrl: 'https://placehold.co/300x180.png?t=2', aiHint: 'soccer heatmap' },
          { id: 'p3', label: 'Pattern 3', imageUrl: 'https://placehold.co/300x180.png?t=3', aiHint: 'soccer heatmap' },
          { id: 'p4', label: 'Pattern 4', imageUrl: 'https://placehold.co/300x180.png?t=4', aiHint: 'soccer heatmap' },
        ],
        playerAnalytics: [
          { id: 'player1', name: 'Marc-André ter Stegen', position: 'Goalkeeper', imageUrl: 'https://placehold.co/40x40.png?p=1', totalDistance: 5.4, maxSpeed: 24.1, sprints: 2, passAccuracy: 92.5, steps: 8312, bpm: 98, kcal: 450 },
          { id: 'player2', name: 'Jules Koundé', position: 'Defender', imageUrl: 'https://placehold.co/40x40.png?p=2', totalDistance: 9.8, maxSpeed: 33.5, sprints: 15, passAccuracy: 88.1, steps: 14560, bpm: 121, kcal: 1890 },
          { id: 'player3', name: 'Ronald Araújo', position: 'Defender', imageUrl: 'https://placehold.co/40x40.png?p=3', totalDistance: 9.2, maxSpeed: 34.9, sprints: 18, passAccuracy: 85.3, steps: 13890, bpm: 125, kcal: 1750 },
          { id: 'player4', name: 'Pau Cubarsí', position: 'Defender', imageUrl: 'https://placehold.co/40x40.png?p=4', totalDistance: 10.1, maxSpeed: 32.8, sprints: 12, passAccuracy: 91.2, steps: 15200, bpm: 118, kcal: 1950 },
          { id: 'player5', name: 'João Cancelo', position: 'Defender', imageUrl: 'https://placehold.co/40x40.png?p=5', totalDistance: 11.2, maxSpeed: 34.2, sprints: 25, passAccuracy: 84.7, steps: 17854, bpm: 135, kcal: 2200 },
          { id: 'player6', name: 'İlkay Gündoğan', position: 'Midfielder', imageUrl: 'https://placehold.co/40x40.png?p=6', totalDistance: 12.5, maxSpeed: 31.5, sprints: 10, passAccuracy: 93.1, steps: 19870, bpm: 130, kcal: 2536 },
          { id: 'player7', name: 'Frenkie de Jong', position: 'Midfielder', imageUrl: 'https://placehold.co/40x40.png?p=7', totalDistance: 12.1, maxSpeed: 32.1, sprints: 14, passAccuracy: 94.2, steps: 18990, bpm: 128, kcal: 2480 },
          { id: 'player8', name: 'Pedri', position: 'Midfielder', imageUrl: 'https://placehold.co/40x40.png?p=8', totalDistance: 11.8, maxSpeed: 31.8, sprints: 11, passAccuracy: 90.8, steps: 18500, bpm: 126, kcal: 2350 },
          { id: 'player9', name: 'Lamine Yamal', position: 'Forward', imageUrl: 'https://placehold.co/40x40.png?p=9', totalDistance: 10.5, maxSpeed: 35.2, sprints: 32, passAccuracy: 81.0, steps: 16750, bpm: 142, kcal: 2100 },
          { id: 'player10', name: 'Robert Lewandowski', position: 'Forward', imageUrl: 'https://placehold.co/40x40.png?p=10', totalDistance: 9.5, maxSpeed: 33.8, sprints: 22, passAccuracy: 78.5, steps: 14230, bpm: 138, kcal: 1880 },
          { id: 'player11', name: 'Raphinha', position: 'Forward', imageUrl: 'https://placehold.co/40x40.png?p=11', totalDistance: 10.8, maxSpeed: 36.1, sprints: 28, passAccuracy: 82.3, steps: 17200, bpm: 145, kcal: 2150 },
        ],
        matchReplay: {
          id: 'replay1',
          totalDuration: 90,
          frames: [
            { timestamp: 0, players: [ { id: 3, x: 25, y: 80 }, { id: 13, x: 15, y: 50 }, { id: 14, x: 30, y: 30 }, { id: 16, x: 45, y: 60 }, { id: 4, x: 60, y: 70 }, { id: 8, x: 65, y: 50 }, { id: 21, x: 50, y: 20 } ]},
            { timestamp: 15, players: [ { id: 3, x: 30, y: 85 }, { id: 13, x: 20, y: 45 }, { id: 14, x: 40, y: 35 }, { id: 16, x: 50, y: 55 }, { id: 4, x: 65, y: 75 }, { id: 8, x: 70, y: 45 }, { id: 21, x: 55, y: 25 } ]},
            { timestamp: 30, players: [ { id: 3, x: 35, y: 80 }, { id: 13, x: 25, y: 55 }, { id: 14, x: 45, y: 40 }, { id: 16, x: 55, y: 60 }, { id: 4, x: 70, y: 70 }, { id: 8, x: 75, y: 50 }, { id: 21, x: 60, y: 30 } ]},
            { timestamp: 45, players: [ { id: 3, x: 40, y: 75 }, { id: 13, x: 30, y: 65 }, { id: 14, x: 50, y: 45 }, { id: 16, x: 60, y: 65 }, { id: 4, x: 75, y: 75 }, { id: 8, x: 80, y: 55 }, { id: 21, x: 65, y: 35 } ]},
            { timestamp: 60, players: [ { id: 3, x: 55, y: 70 }, { id: 13, x: 45, y: 60 }, { id: 14, x: 60, y: 40 }, { id: 16, x: 70, y: 70 }, { id: 4, x: 85, y: 80 }, { id: 8, x: 85, y: 60 }, { id: 21, x: 70, y: 25 } ]},
            { timestamp: 75, players: [ { id: 3, x: 65, y: 75 }, { id: 13, x: 55, y: 50 }, { id: 14, x: 70, y: 35 }, { id: 16, x: 75, y: 68 }, { id: 4, x: 90, y: 85 }, { id: 8, x: 90, y: 50 }, { id: 21, x: 75, y: 20 } ]},
            { timestamp: 90, players: [ { id: 3, x: 70, y: 70 }, { id: 13, x: 60, y: 40 }, { id: 14, x: 75, y: 25 }, { id: 16, x: 80, y: 65 }, { id: 4, x: 90, y: 80 }, { id: 8, x: 85, y: 40 }, { id: 21, x: 80, y: 15 } ]}
          ]
        },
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
              <TabsTrigger value="analytics">Player Analytics</TabsTrigger>
              <TabsTrigger value="monitoring">Live Monitoring</TabsTrigger>
              <TabsTrigger value="visualization" disabled={!selectedPattern?.matchReplay}>Match Visualization</TabsTrigger>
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

            <TabsContent value="analytics" className="mt-4">
              {selectedPattern && selectedPattern.playerAnalytics ? (
                <Card>
                  <CardHeader>
                    <CardTitle className="font-headline text-xl">Player Physical & Technical Data</CardTitle>
                    <CardDescription>Detailed analytics for each player during this tactical phase.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <PlayerAnalyticsTable data={selectedPattern.playerAnalytics} />
                  </CardContent>
                </Card>
              ) : (
                <Card>
                    <CardContent className="p-10 text-center">
                        <p className="text-muted-foreground">No player analytics available for {selectedTeam.name}.</p>
                    </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="monitoring" className="mt-4">
              {selectedPattern && selectedPattern.playerAnalytics ? (
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {selectedPattern.playerAnalytics.map(player => (
                        <PlayerTrackerCard key={player.id} player={player} />
                    ))}
                 </div>
              ) : (
                <Card>
                    <CardContent className="p-10 text-center">
                        <p className="text-muted-foreground">No live monitoring data available for {selectedTeam.name}.</p>
                    </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="visualization" className="mt-4">
               {selectedPattern?.matchReplay ? (
                <Card>
                  <CardHeader>
                    <CardTitle className="font-headline text-xl flex items-center">
                      <Video className="w-6 h-6 mr-2" />
                      Match Replay
                    </CardTitle>
                    <CardDescription>Visualize player movements throughout a match segment.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <MatchVisualization replayData={selectedPattern.matchReplay} />
                  </CardContent>
                </Card>
              ) : (
                <Card>
                    <CardContent className="p-10 text-center">
                        <p className="text-muted-foreground">No match visualization data available for this pattern.</p>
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
