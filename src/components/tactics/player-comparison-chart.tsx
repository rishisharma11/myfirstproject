
"use client";

import React, { useState, useMemo } from 'react';
import type { PlayerAnalyticsData } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

interface PlayerComparisonChartProps {
  data: PlayerAnalyticsData[];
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

export default function PlayerComparisonChart({ data }: PlayerComparisonChartProps) {
  const [selectedMetric, setSelectedMetric] = useState<MetricKey>('totalDistance');

  const chartData = useMemo(() => data.map(player => ({
    name: player.name.split(' ').slice(-1).join(' '), // Use last name for brevity
    metric: player[selectedMetric as keyof PlayerAnalyticsData] ?? 0,
  })), [data, selectedMetric]);
  
  const selectedMetricInfo = metrics.find(m => m.value === selectedMetric);

  const chartConfig = {
    metric: {
      label: selectedMetricInfo?.label,
      color: "hsl(var(--chart-1))",
    },
  } satisfies ChartConfig;

  return (
    <Card>
      <CardHeader className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
            <CardTitle className="font-headline text-xl">Player Metric Comparison</CardTitle>
            <CardDescription>Compare players across key performance indicators.</CardDescription>
        </div>
        <div className="w-full sm:w-[240px]">
            <Select value={selectedMetric} onValueChange={(value) => setSelectedMetric(value as MetricKey)}>
                <SelectTrigger id="metric-select" aria-label="Select metric to display">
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
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[450px] w-full">
            <BarChart 
              data={chartData} 
              margin={{ top: 20, right: 20, left: 0, bottom: 40 }}
              accessibilityLayer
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
              <ChartTooltip
                cursor={true}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <Bar dataKey="metric" fill="var(--color-metric)" radius={[4, 4, 0, 0]} name={selectedMetricInfo?.label} />
            </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
