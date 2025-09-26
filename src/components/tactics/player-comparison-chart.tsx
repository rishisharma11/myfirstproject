
"use client";

import React, { useState, useMemo } from 'react';
import type { PlayerAnalyticsData } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Legend, Tooltip } from "recharts";
import {
  ChartContainer,
  type ChartConfig,
} from "@/components/ui/chart";
import { Checkbox } from '../ui/checkbox';
import { Label } from '../ui/label';

interface PlayerComparisonChartProps {
  homeData: PlayerAnalyticsData[];
  awayData: PlayerAnalyticsData[];
  homeTeamName: string;
  awayTeamName: string;
}

const metrics = [
  { value: 'totalDistance', label: 'Total Distance (km)' },
  { value: 'maxSpeed', label: 'Max Speed (km/h)' },
  { value: 'sprints', label: 'Sprints' },
  { value: 'passAccuracy', label: 'Pass Accuracy (%)' },
  { value: 'tackles', label: 'Tackles' },
  { value: 'fouls', label: 'Fouls' },
  { value: 'steps', label: 'Total Steps' },
  { value: 'kcal', label: 'Calories Burned (kcal)' },
] as const;

type MetricKey = typeof metrics[number]['value'];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-background/90 p-3 border border-border rounded-lg shadow-lg backdrop-blur-sm">
        <p className="label font-bold mb-2">{label}</p>
        {payload.map((pld: any, index: number) => (
          <div key={index} style={{ color: pld.fill }} className="flex items-center text-sm">
            <span>{pld.name}:</span>
            <span className="font-semibold ml-2">{pld.value.toFixed(1)}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};


export default function PlayerComparisonChart({ homeData, awayData, homeTeamName, awayTeamName }: PlayerComparisonChartProps) {
  const [selectedMetric, setSelectedMetric] = useState<MetricKey>('totalDistance');
  const [showAverage, setShowAverage] = useState(true);

  const combinedData = useMemo(() => {
    const allPlayers = [
        ...homeData.map(p => ({ ...p, team: homeTeamName })), 
        ...awayData.map(p => ({ ...p, team: awayTeamName }))
    ];

    return allPlayers.map(player => ({
        name: player.name.split(' ').slice(-1).join(' '),
        [homeTeamName]: player.team === homeTeamName ? player[selectedMetric as keyof PlayerAnalyticsData] ?? 0 : undefined,
        [awayTeamName]: player.team === awayTeamName ? player[selectedMetric as keyof PlayerAnalyticsData] ?? 0 : undefined,
    }));
  }, [homeData, awayData, homeTeamName, awayTeamName, selectedMetric]);

  const averages = useMemo(() => {
    const homeAvg = homeData.reduce((acc, p) => acc + (Number(p[selectedMetric as keyof PlayerAnalyticsData]) || 0), 0) / homeData.length;
    const awayAvg = awayData.reduce((acc, p) => acc + (Number(p[selectedMetric as keyof PlayerAnalyticsData]) || 0), 0) / awayData.length;
    return {
        name: "Avg.",
        [homeTeamName]: homeAvg,
        [awayTeamName]: awayAvg,
    }
  }, [homeData, awayData, selectedMetric, homeTeamName, awayTeamName]);
  
  const chartData = showAverage ? [...combinedData, averages] : combinedData;

  const selectedMetricInfo = metrics.find(m => m.value === selectedMetric);

  const chartConfig = {
    [homeTeamName]: {
      label: homeTeamName,
      color: "hsl(var(--chart-1))",
    },
    [awayTeamName]: {
       label: awayTeamName,
      color: "hsl(var(--chart-2))",
    }
  } satisfies ChartConfig;

  return (
    <Card>
      <CardHeader className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
            <CardTitle className="font-headline text-xl">Player Metric Comparison</CardTitle>
            <CardDescription>Compare players across key performance indicators.</CardDescription>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Select value={selectedMetric} onValueChange={(value) => setSelectedMetric(value as MetricKey)}>
                <SelectTrigger id="metric-select" aria-label="Select metric to display" className="w-full sm:w-[200px]">
                    <SelectValue placeholder="Select a metric" />
                </SelectTrigger>
                <SelectContent>
                    {metrics.map(metric => (
                        <SelectItem key={metric.value} value={metric.value}>
                            {metric.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
            <div className="flex items-center space-x-2">
                <Checkbox id="show-average" checked={showAverage} onCheckedChange={(checked) => setShowAverage(Boolean(checked))} />
                <Label htmlFor="show-average" className="text-sm font-medium leading-none">Show Team Average</Label>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[450px] w-full">
            <BarChart 
              data={chartData} 
              margin={{ top: 20, right: 20, left: 0, bottom: 40 }}
              accessibilityLayer
              barGap={4}
            >
              <CartesianGrid vertical={false} />
              <XAxis 
                dataKey="name" 
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                angle={-45}
                textAnchor="end"
                height={60}
                interval={0}
                />
              <YAxis />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar dataKey={homeTeamName} fill='hsl(var(--chart-1))' radius={[4, 4, 0, 0]} name={homeTeamName} />
              <Bar dataKey={awayTeamName} fill='hsl(var(--chart-2))' radius={[4, 4, 0, 0]} name={awayTeamName} />
            </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
