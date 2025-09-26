
"use client";

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Users, BarChart2, Activity, UserPlus, TrendingUp } from 'lucide-react';
import { mockAthletes } from '@/lib/mock-data';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig
} from "@/components/ui/chart"

// Mock Data
const communityData = [
  { month: 'Jan', signups: 400 },
  { month: 'Feb', signups: 300 },
  { month: 'Mar', signups: 500 },
  { month: 'Apr', signups: 780 },
  { month: 'May', signups: 600 },
  { month: 'Jun', signups: 900 },
];

const athleteSportDistribution = mockAthletes.reduce((acc, athlete) => {
    acc[athlete.sport] = (acc[athlete.sport] || 0) + 1;
    return acc;
}, {} as Record<string, number>);

const sportData = Object.keys(athleteSportDistribution).map(sport => ({
  name: sport,
  value: athleteSportDistribution[sport],
  fill: `hsl(var(--chart-${Object.keys(athleteSportDistribution).indexOf(sport) + 1}))`
}));

const sportChartConfig = sportData.reduce((acc, sport, index) => {
    acc[sport.name] = {
        label: sport.name,
        color: `hsl(var(--chart-${index + 1}))`,
    };
    return acc;
}, {} as ChartConfig);


const StatCard = ({ title, value, icon: Icon, description }: { title: string, value: string, icon: React.ElementType, description?: string }) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
      <Icon className="h-4 w-4 text-muted-foreground" />
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
      {description && <p className="text-xs text-muted-foreground">{description}</p>}
    </CardContent>
  </Card>
);

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-background/90 p-2 border rounded-md shadow-lg">
        <p className="font-bold">{`${label}: ${payload[0].value}`}</p>
      </div>
    );
  }
  return null;
};

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatCard title="Community Growth" value="+12%" icon={TrendingUp} description="Last 30 Days" />
            <StatCard title="Active Users (Daily)" value="1,203" icon={Activity} />
            <StatCard title="Total Athletes Tracked" value={mockAthletes.length.toString()} icon={Users} />
            <StatCard title="Recruiter Activity" value="+5%" icon={UserPlus} description="New profile views" />
       </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Community Engagement</CardTitle>
            <CardDescription>Monthly new user sign-ups.</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={communityData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(var(--muted))' }} />
                <Bar dataKey="signups" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

         <Card>
          <CardHeader>
            <CardTitle>Athlete Distribution by Sport</CardTitle>
            <CardDescription>The breakdown of athletes across different sports.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={sportChartConfig} className="h-[300px] w-full">
              <ResponsiveContainer>
                <PieChart>
                    <ChartTooltip
                      cursor={false}
                      content={<ChartTooltipContent hideLabel />}
                    />
                  <Pie
                    data={sportData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={110}
                    innerRadius={80}
                    dataKey="value"
                    nameKey="name"
                  >
                    {sportData.map((entry) => (
                        <Cell key={entry.name} fill={entry.fill} />
                    ))}
                  </Pie>
                   <ChartLegend
                      content={<ChartLegendContent nameKey="name" />}
                      className="-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
                    />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
