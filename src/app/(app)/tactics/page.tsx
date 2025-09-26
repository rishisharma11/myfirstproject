
"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { TeamTactics, TacticalPattern, Match } from '@/types';
import { LayoutGrid, Video, BarChart2 } from 'lucide-react';
import PitchDisplay from '@/components/tactics/pitch-display';
import PlayerWeightsChart from '@/components/tactics/player-weights-chart';
import ScoringEfficiency from '@/components/tactics/scoring-efficiency';
import SpatialDistribution from '@/components/tactics/spatial-distribution';
import PlayerAnalyticsTable from '@/components/tactics/player-analytics-table';
import PlayerTrackerCard from '@/components/tactics/player-tracker-card';
import MatchVisualization from '@/components/tactics/match-visualization';
import PlayerComparisonChart from '@/components/tactics/player-comparison-chart';
import { format } from 'date-fns';


const mockMatches: Match[] = [
  {
    id: 'match1',
    title: 'FC Barcelona vs Real Madrid',
    league: 'La Liga',
    date: new Date('2024-05-26'),
    homeTeamTactics: {
      id: 'team1',
      name: 'FC Barcelona',
      patterns: [
        {
          id: 'p1',
          name: 'High Press & Possession',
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
          ],
          playerAnalytics: [],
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
      playerAnalytics: [
        { id: 'player1', name: 'Marc-André ter Stegen', position: 'Goalkeeper', imageUrl: 'https://placehold.co/40x40.png?p=1', totalDistance: 5.4, maxSpeed: 24.1, sprints: 2, passAccuracy: 92.5, steps: 8312, bpm: 98, kcal: 450, tackles: 0, fouls: 0 },
        { id: 'player2', name: 'Jules Koundé', position: 'Defender', imageUrl: 'https://placehold.co/40x40.png?p=2', totalDistance: 9.8, maxSpeed: 33.5, sprints: 15, passAccuracy: 88.1, steps: 14560, bpm: 121, kcal: 1890, tackles: 4, fouls: 1 },
        { id: 'player3', name: 'Ronald Araújo', position: 'Defender', imageUrl: 'https://placehold.co/40x40.png?p=3', totalDistance: 9.2, maxSpeed: 34.9, sprints: 18, passAccuracy: 85.3, steps: 13890, bpm: 125, kcal: 1750, tackles: 5, fouls: 2 },
        { id: 'player4', name: 'Pau Cubarsí', position: 'Defender', imageUrl: 'https://placehold.co/40x40.png?p=4', totalDistance: 10.1, maxSpeed: 32.8, sprints: 12, passAccuracy: 91.2, steps: 15200, bpm: 118, kcal: 1950, tackles: 3, fouls: 0 },
        { id: 'player5', name: 'João Cancelo', position: 'Defender', imageUrl: 'https://placehold.co/40x40.png?p=5', totalDistance: 11.2, maxSpeed: 34.2, sprints: 25, passAccuracy: 84.7, steps: 17854, bpm: 135, kcal: 2200, tackles: 2, fouls: 3 },
        { id: 'player6', name: 'İlkay Gündoğan', position: 'Midfielder', imageUrl: 'https://placehold.co/40x40.png?p=6', totalDistance: 12.5, maxSpeed: 31.5, sprints: 10, passAccuracy: 93.1, steps: 19870, bpm: 130, kcal: 2536, tackles: 3, fouls: 1 },
        { id: 'player7', name: 'Frenkie de Jong', position: 'Midfielder', imageUrl: 'https://placehold.co/40x40.png?p=7', totalDistance: 12.1, maxSpeed: 32.1, sprints: 14, passAccuracy: 94.2, steps: 18990, bpm: 128, kcal: 2480, tackles: 2, fouls: 0 },
        { id: 'player8', name: 'Pedri', position: 'Midfielder', imageUrl: 'https://placehold.co/40x40.png?p=8', totalDistance: 11.8, maxSpeed: 31.8, sprints: 11, passAccuracy: 90.8, steps: 18500, bpm: 126, kcal: 2350, tackles: 1, fouls: 1 },
        { id: 'player9', name: 'Lamine Yamal', position: 'Forward', imageUrl: 'https://placehold.co/40x40.png?p=9', totalDistance: 10.5, maxSpeed: 35.2, sprints: 32, passAccuracy: 81.0, steps: 16750, bpm: 142, kcal: 2100, tackles: 0, fouls: 2 },
        { id: 'player10', name: 'Robert Lewandowski', position: 'Forward', imageUrl: 'https://placehold.co/40x40.png?p=10', totalDistance: 9.5, maxSpeed: 33.8, sprints: 22, passAccuracy: 78.5, steps: 14230, bpm: 138, kcal: 1880, tackles: 0, fouls: 1 },
        { id: 'player11', name: 'Raphinha', position: 'Forward', imageUrl: 'https://placehold.co/40x40.png?p=11', totalDistance: 10.8, maxSpeed: 36.1, sprints: 28, passAccuracy: 82.3, steps: 17200, bpm: 145, kcal: 2150, tackles: 1, fouls: 2 },
      ],
    },
    awayTeamTactics: {
      id: 'team2',
      name: 'Real Madrid',
      patterns: [
        {
          id: 'p2',
          name: 'Counter Attack',
          pitchData: {
            players: [
              { id: 1, x: 10, y: 50 }, { id: 2, x: 25, y: 20 }, { id: 4, x: 25, y: 80 }, 
              { id: 6, x: 40, y: 40 }, { id: 8, x: 40, y: 60 }, { id: 10, x: 60, y: 50 },
              { id: 9, x: 80, y: 50 },
            ],
            connections: [
              { from: 1, to: 4 }, { from: 4, to: 8 }, { from: 8, to: 10 },
              { from: 10, to: 9 }, { from: 8, to: 6 },
            ]
          },
          playerWeights: [
            { name: "Kroos", value: 550, fill: "#8884d8" }, { name: "Modrić", value: 520, fill: "#82ca9d" },
            { name: "Vini Jr.", value: 480, fill: "#ffc658" }, { name: "Benzema", value: 450, fill: "#e57373" },
            { name: "Valverde", value: 380, fill: "#81d4fa" }, { name: "Others", value: 300, fill: "#a5d6a7" },
          ],
          scoringEfficiency: { goals: 2, segments: 150, goalRate: '1.33%' },
          spatialDistributionHeatmaps: [
            { id: 'p2', label: 'Pattern 1', imageUrl: 'https://placehold.co/300x180.png?t=5', aiHint: 'soccer heatmap' },
          ],
          playerAnalytics: [],
           matchReplay: {
            id: 'replay2',
            totalDuration: 90,
            frames: [
              { timestamp: 0, players: [ { id: 1, x: 10, y: 50 }, { id: 2, x: 25, y: 20 }, { id: 4, x: 25, y: 80 }, { id: 6, x: 40, y: 40 }, { id: 8, x: 40, y: 60 }, { id: 10, x: 60, y: 50 }, { id: 9, x: 80, y: 50 } ] },
              { timestamp: 30, players: [ { id: 1, x: 12, y: 50 }, { id: 2, x: 50, y: 15 }, { id: 4, x: 55, y: 85 }, { id: 6, x: 60, y: 30 }, { id: 8, x: 60, y: 70 }, { id: 10, x: 70, y: 50 }, { id: 9, x: 90, y: 50 } ] },
              { timestamp: 60, players: [ { id: 1, x: 10, y: 50 }, { id: 2, x: 28, y: 22 }, { id: 4, x: 28, y: 78 }, { id: 6, x: 45, y: 45 }, { id: 8, x: 45, y: 55 }, { id: 10, x: 65, y: 50 }, { id: 9, x: 85, y: 50 } ] },
              { timestamp: 90, players: [ { id: 1, x: 10, y: 50 }, { id: 2, x: 25, y: 20 }, { id: 4, x: 25, y: 80 }, { id: 6, x: 40, y: 40 }, { id: 8, x: 40, y: 60 }, { id: 10, x: 60, y: 50 }, { id: 9, x: 80, y: 50 } ] },
            ]
          },
        }
      ],
       playerAnalytics: [
        { id: 'rm_player1', name: 'Thibaut Courtois', position: 'Goalkeeper', imageUrl: 'https://placehold.co/40x40.png?p=12', totalDistance: 4.8, maxSpeed: 22.0, sprints: 1, passAccuracy: 85.0, steps: 7500, bpm: 95, kcal: 400, tackles: 0, fouls: 0 },
        { id: 'rm_player2', name: 'Dani Carvajal', position: 'Defender', imageUrl: 'https://placehold.co/40x40.png?p=13', totalDistance: 10.5, maxSpeed: 34.0, sprints: 20, passAccuracy: 86.5, steps: 16000, bpm: 130, kcal: 2000, tackles: 6, fouls: 3 },
        { id: 'rm_player3', name: 'Éder Militão', position: 'Defender', imageUrl: 'https://placehold.co/40x40.png?p=14', totalDistance: 9.9, maxSpeed: 35.1, sprints: 22, passAccuracy: 84.2, steps: 15100, bpm: 128, kcal: 1850, tackles: 4, fouls: 2 },
        { id: 'rm_player4', name: 'Toni Kroos', position: 'Midfielder', imageUrl: 'https://placehold.co/40x40.png?p=15', totalDistance: 12.8, maxSpeed: 30.5, sprints: 8, passAccuracy: 95.8, steps: 20500, bpm: 125, kcal: 2600, tackles: 2, fouls: 0 },
        { id: 'rm_player5', name: 'Luka Modrić', position: 'Midfielder', imageUrl: 'https://placehold.co/40x40.png?p=16', totalDistance: 12.2, maxSpeed: 31.2, sprints: 10, passAccuracy: 93.4, steps: 19500, bpm: 127, kcal: 2500, tackles: 3, fouls: 1 },
        { id: 'rm_player6', name: 'Vinícius Júnior', position: 'Forward', imageUrl: 'https://placehold.co/40x40.png?p=17', totalDistance: 11.5, maxSpeed: 36.8, sprints: 35, passAccuracy: 80.1, steps: 18200, bpm: 145, kcal: 2300, tackles: 1, fouls: 3 },
        { id: 'rm_player7', name: 'Karim Benzema', position: 'Forward', imageUrl: 'https://placehold.co/40x40.png?p=18', totalDistance: 9.8, maxSpeed: 33.2, sprints: 25, passAccuracy: 82.3, steps: 14800, bpm: 140, kcal: 1950, tackles: 0, fouls: 1 },
      ],
    },
  },
  {
    id: 'match2',
    title: 'Chelsea vs Arsenal',
    league: 'Premier League',
    date: new Date('2024-05-25'),
    homeTeamTactics: { 
        id: 'team3', 
        name: 'Chelsea', 
        patterns: [
        {
          id: 'p3',
          name: 'Defensive Block',
          pitchData: {
            players: [
              { id: 1, x: 10, y: 50 }, { id: 2, x: 20, y: 20 }, { id: 3, x: 20, y: 80 }, 
              { id: 4, x: 20, y: 50 }, { id: 5, x: 35, y: 30 }, { id: 6, x: 35, y: 70 },
              { id: 7, x: 50, y: 50 },
            ],
            connections: [
              { from: 2, to: 4 }, { from: 3, to: 4 }, { from: 4, to: 5 },
              { from: 4, to: 6 }, { from: 5, to: 7 },
            ]
          },
          playerWeights: [
            { name: "Kanté", value: 600, fill: "#8884d8" }, { name: "Jorginho", value: 500, fill: "#82ca9d" },
            { name: "Thiago Silva", value: 450, fill: "#ffc658" }, { name: "Rüdiger", value: 400, fill: "#e57373" },
            { name: "Others", value: 300, fill: "#81d4fa" },
          ],
          scoringEfficiency: { goals: 1, segments: 100, goalRate: '1.00%' },
          spatialDistributionHeatmaps: [
            { id: 'p3', label: 'Pattern 1', imageUrl: 'https://placehold.co/300x180.png?t=6', aiHint: 'soccer heatmap defense' },
          ],
          playerAnalytics: [],
           matchReplay: {
            id: 'replay3',
            totalDuration: 90,
            frames: [
                { timestamp: 0, players: [ { id: 1, x: 10, y: 50 }, { id: 2, x: 20, y: 20 }, { id: 3, x: 20, y: 80 }, { id: 4, x: 20, y: 50 }, { id: 5, x: 35, y: 30 }, { id: 6, x: 35, y: 70 }, { id: 7, x: 50, y: 50 } ] },
                { timestamp: 90, players: [ { id: 1, x: 10, y: 50 }, { id: 2, x: 20, y: 20 }, { id: 3, x: 20, y: 80 }, { id: 4, x: 20, y: 50 }, { id: 5, x: 35, y: 30 }, { id: 6, x: 35, y: 70 }, { id: 7, x: 50, y: 50 } ] },
            ]
          },
        }
      ],
      playerAnalytics: [
            { id: 'ch_player1', name: 'Edouard Mendy', position: 'Goalkeeper', imageUrl: 'https://placehold.co/40x40.png?p=20', totalDistance: 5.1, maxSpeed: 23.5, sprints: 3, passAccuracy: 80.1, steps: 8000, bpm: 100, kcal: 500, tackles: 0, fouls: 0 },
            { id: 'ch_player2', name: 'Thiago Silva', position: 'Defender', imageUrl: 'https://placehold.co/40x40.png?p=21', totalDistance: 8.9, maxSpeed: 30.1, sprints: 10, passAccuracy: 90.3, steps: 13000, bpm: 115, kcal: 1600, tackles: 7, fouls: 1 },
            { id: 'ch_player3', name: 'N\'Golo Kanté', position: 'Midfielder', imageUrl: 'https://placehold.co/40x40.png?p=22', totalDistance: 13.1, maxSpeed: 32.5, sprints: 18, passAccuracy: 88.8, steps: 21000, bpm: 138, kcal: 2700, tackles: 8, fouls: 2 },
      ],
    },
    awayTeamTactics: { 
        id: 'team4', 
        name: 'Arsenal', 
        patterns: [
        {
          id: 'p4',
          name: 'Wing Play Overload',
          pitchData: { players: [ { id: 1, x: 20, y: 10 }, { id: 2, x: 20, y: 90 }, { id: 3, x: 40, y: 5 }, { id: 4, x: 40, y: 95 }, { id: 5, x: 60, y: 50 }, ], connections: [ { from: 1, to: 3 }, { from: 2, to: 4 }, { from: 3, to: 5 }, { from: 4, to: 5 } ] },
          playerWeights: [ { name: "Saka", value: 550, fill: "#8884d8" }, { name: "Martinelli", value: 530, fill: "#82ca9d" }, { name: "Ødegaard", value: 500, fill: "#ffc658" }, { name: "Others", value: 400, fill: "#e57373" } ],
          scoringEfficiency: { goals: 2, segments: 320, goalRate: '0.63%' },
          spatialDistributionHeatmaps: [ { id: 'p4', label: 'Pattern 1', imageUrl: 'https://placehold.co/300x180.png?t=7', aiHint: 'soccer heatmap wings' } ],
          playerAnalytics: [ ],
          matchReplay: { id: 'replay4', totalDuration: 90, frames: [ { timestamp: 0, players: [ { id: 1, x: 20, y: 10 }, { id: 2, x: 20, y: 90 }, { id: 3, x: 40, y: 5 }, { id: 4, x: 40, y: 95 }, { id: 5, x: 60, y: 50 }, ] }, { timestamp: 90, players: [ { id: 1, x: 70, y: 15 }, { id: 2, x: 70, y: 85 }, { id: 3, x: 80, y: 20 }, { id: 4, x: 80, y: 80 }, { id: 5, x: 85, y: 50 }, ] } ] },
        }
      ],
      playerAnalytics: [{ id: 'ar_player1', name: 'Bukayo Saka', position: 'Forward', imageUrl: 'https://placehold.co/40x40.png?p=23', totalDistance: 11.0, maxSpeed: 34.8, sprints: 30, passAccuracy: 85.0, steps: 17500, bpm: 140, kcal: 2200, tackles: 2, fouls: 2 } ],
    },
  },
  {
    id: 'match3',
    title: 'Bayern Munich vs Dortmund',
    league: 'Bundesliga',
    date: new Date('2024-05-24'),
    homeTeamTactics: { 
        id: 'team5', 
        name: 'Bayern Munich', 
        patterns: [
            {
              id: 'p5',
              name: 'Gegenpressing',
              pitchData: { players: [ { id: 1, x: 60, y: 50 }, { id: 2, x: 70, y: 30 }, { id: 3, x: 70, y: 70 }, { id: 4, x: 80, y: 50 } ], connections: [ { from: 1, to: 2 }, { from: 1, to: 3 }, { from: 2, to: 4 }, { from: 3, to: 4 } ] },
              playerWeights: [ { name: "Kimmich", value: 600, fill: "#8884d8" }, { name: "Goretzka", value: 550, fill: "#82ca9d" }, { name: "Müller", value: 500, fill: "#ffc658" }, { name: "Others", value: 400, fill: "#e57373" } ],
              scoringEfficiency: { goals: 4, segments: 250, goalRate: '1.60%' },
              spatialDistributionHeatmaps: [ { id: 'p5', label: 'Pattern 1', imageUrl: 'https://placehold.co/300x180.png?t=8', aiHint: 'soccer heatmap attack' } ],
              playerAnalytics: [],
              matchReplay: { id: 'replay5', totalDuration: 90, frames: [ { timestamp: 0, players: [ { id: 1, x: 60, y: 50 }, { id: 2, x: 70, y: 30 }, { id: 3, x: 70, y: 70 }, { id: 4, x: 80, y: 50 } ] }, { timestamp: 90, players: [ { id: 1, x: 85, y: 50 }, { id: 2, x: 90, y: 40 }, { id: 3, x: 90, y: 60 }, { id: 4, x: 95, y: 50 } ] } ] },
            }
        ],
        playerAnalytics: [ { id: 'by_player1', name: 'Joshua Kimmich', position: 'Midfielder', imageUrl: 'https://placehold.co/40x40.png?p=24', totalDistance: 12.9, maxSpeed: 31.9, sprints: 15, passAccuracy: 92.1, steps: 20800, bpm: 135, kcal: 2650, tackles: 4, fouls: 1 } ],
    },
    awayTeamTactics: { 
        id: 'team6', 
        name: 'Dortmund', 
        patterns: [
            {
              id: 'p6',
              name: 'Vertical Transitions',
              pitchData: { players: [ { id: 1, x: 15, y: 50 }, { id: 2, x: 30, y: 50 }, { id: 3, x: 60, y: 50 }, { id: 4, x: 90, y: 50 } ], connections: [ { from: 1, to: 2 }, { from: 2, to: 3 }, { from: 3, to: 4 } ] },
              playerWeights: [ { name: "Bellingham", value: 650, fill: "#8884d8" }, { name: "Reus", value: 500, fill: "#82ca9d" }, { name: "Hummels", value: 400, fill: "#ffc658" }, { name: "Others", value: 300, fill: "#e57373" } ],
              scoringEfficiency: { goals: 2, segments: 180, goalRate: '1.11%' },
              spatialDistributionHeatmaps: [ { id: 'p6', label: 'Pattern 1', imageUrl: 'https://placehold.co/300x180.png?t=9', aiHint: 'soccer heatmap transition' } ],
              playerAnalytics: [],
              matchReplay: { id: 'replay6', totalDuration: 90, frames: [ { timestamp: 0, players: [ { id: 1, x: 15, y: 50 }, { id: 2, x: 30, y: 50 }, { id: 3, x: 60, y: 50 }, { id: 4, x: 90, y: 50 } ] }, { timestamp: 90, players: [ { id: 1, x: 15, y: 50 }, { id: 2, x: 30, y: 50 }, { id: 3, x: 60, y: 50 }, { id: 4, x: 90, y: 50 } ] } ] },
            }
        ],
        playerAnalytics: [ { id: 'do_player1', name: 'Jude Bellingham', position: 'Midfielder', imageUrl: 'https://placehold.co/40x40.png?p=25', totalDistance: 13.5, maxSpeed: 34.1, sprints: 25, passAccuracy: 87.5, steps: 21500, bpm: 142, kcal: 2800, tackles: 5, fouls: 4 } ],
    },
  },
];


export default function TacticsPage() {
  const [selectedMatch, setSelectedMatch] = useState<Match>(mockMatches[0]);
  const [activeTeamKey, setActiveTeamKey] = useState<'home' | 'away'>('home');
  const [selectedPattern, setSelectedPattern] = useState<TacticalPattern | null>(null);

  const activeTeamTactics = activeTeamKey === 'home' ? selectedMatch.homeTeamTactics : selectedMatch.awayTeamTactics;

  useEffect(() => {
    // When the active team or match changes, update the selected pattern to the first one available.
    setSelectedPattern(activeTeamTactics.patterns[0] || null);
  }, [activeTeamTactics]);

  const handleSelectMatch = (match: Match) => {
    setSelectedMatch(match);
    // Default to home team when a new match is selected
    setActiveTeamKey('home');
  };
  
  const handleSelectPattern = (pattern: { id: string }) => {
      setSelectedPattern(activeTeamTactics.patterns.find(p => p.id === pattern.id) || null);
  }

  return (
    <div className="space-y-8">
      <section>
        <h1 className="font-headline text-4xl font-bold mb-2 text-primary flex items-center">
            <BarChart2 className="w-10 h-10 mr-3" />
            Performance Analytics
        </h1>
        <p className="text-muted-foreground mb-6">Visualize tactical patterns, player analytics, and match data with AI-driven analysis.</p>
      </section>

      <div className="flex flex-col md:flex-row gap-8">
        <Card className="w-full md:w-1/4 lg:w-1/5">
            <CardHeader>
                <CardTitle className="font-headline text-xl">Match List</CardTitle>
                 <CardDescription>Select a match to analyze.</CardDescription>
            </CardHeader>
            <CardContent>
                <ul className="space-y-1">
                    {mockMatches.map(match => (
                        <li key={match.id}>
                            <Button 
                                variant="ghost" 
                                className={cn(
                                    "w-full justify-start h-auto flex-col items-start p-2 text-left",
                                    selectedMatch.id === match.id && "bg-accent text-accent-foreground"
                                )}
                                onClick={() => handleSelectMatch(match)}
                            >
                                <span className="font-semibold">{match.title}</span>
                                <span className="text-xs text-muted-foreground">{match.league}</span>
                            </Button>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
        
        <div className="flex-1">
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">{selectedMatch.title}</CardTitle>
              <CardDescription>{selectedMatch.league} - {format(selectedMatch.date, 'PPP')}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <Button 
                  className="w-full" 
                  variant={activeTeamKey === 'home' ? 'default' : 'outline'}
                  onClick={() => setActiveTeamKey('home')}
                >
                  {selectedMatch.homeTeamTactics.name} (Home)
                </Button>
                <Button 
                  className="w-full"
                  variant={activeTeamKey === 'away' ? 'default' : 'outline'}
                  onClick={() => setActiveTeamKey('away')}
                >
                  {selectedMatch.awayTeamTactics.name} (Away)
                </Button>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="patterns" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
              <TabsTrigger value="patterns" disabled={!selectedPattern}>Tactical Patterns</TabsTrigger>
              <TabsTrigger value="analytics">Player Analytics</TabsTrigger>
              <TabsTrigger value="comparison">Comparison</TabsTrigger>
              <TabsTrigger value="monitoring">Live Monitoring</TabsTrigger>
              <TabsTrigger value="visualization" disabled={!selectedPattern?.matchReplay}>Match Viz</TabsTrigger>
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
                        <p className="text-muted-foreground">No tactical patterns available for {activeTeamTactics.name}.</p>
                    </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="analytics" className="mt-4">
              {activeTeamTactics.playerAnalytics ? (
                <Card>
                  <CardHeader>
                    <CardTitle className="font-headline text-xl">Player Physical & Technical Data</CardTitle>
                    <CardDescription>Detailed analytics for each player during this tactical phase.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <PlayerAnalyticsTable data={activeTeamTactics.playerAnalytics} />
                  </CardContent>
                </Card>
              ) : (
                <Card>
                    <CardContent className="p-10 text-center">
                        <p className="text-muted-foreground">No player analytics available for {activeTeamTactics.name}.</p>
                    </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="comparison" className="mt-4">
              {selectedMatch.homeTeamTactics.playerAnalytics && selectedMatch.awayTeamTactics.playerAnalytics ? (
                <PlayerComparisonChart 
                    homeData={selectedMatch.homeTeamTactics.playerAnalytics}
                    awayData={selectedMatch.awayTeamTactics.playerAnalytics}
                    homeTeamName={selectedMatch.homeTeamTactics.name}
                    awayTeamName={selectedMatch.awayTeamTactics.name}
                />
              ) : (
                <Card>
                    <CardContent className="p-10 text-center">
                        <p className="text-muted-foreground">Not enough player data available for comparison.</p>
                    </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="monitoring" className="mt-4">
              {activeTeamTactics.playerAnalytics.length > 0 ? (
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {activeTeamTactics.playerAnalytics.map(player => (
                        <PlayerTrackerCard key={player.id} player={player} />
                    ))}
                 </div>
              ) : (
                <Card>
                    <CardContent className="p-10 text-center">
                        <p className="text-muted-foreground">No live monitoring data available for {activeTeamTactics.name}.</p>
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
