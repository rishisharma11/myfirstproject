
"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BarChart as BarChartIcon, Calendar as CalendarIcon, Flame, HeartPulse, Loader2, PlusCircle, LineChart } from "lucide-react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, getDay, subDays, addDays } from 'date-fns';
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import type { FitnessActivity } from '@/types';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Line, Legend, ComposedChart } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";


const mockActivities: FitnessActivity[] = [
  { id: "1", date: new Date(2024, 6, 28), type: "Running", duration: 30, calories: 300, notes: "Morning run in the park" },
  { id: "2", date: new Date(2024, 6, 27), type: "Weight Training", duration: 60, calories: 400, notes: "Full body workout" },
  { id: "3", date: new Date(2024, 6, 26), type: "Yoga", duration: 45, calories: 150, notes: "Evening relaxation yoga" },
  { id: "4", date: new Date(2024, 6, 26), type: "Walking", duration: 30, calories: 100, notes: "Lunch break walk" },
  { id: "5", date: new Date(2024, 6, 25), type: "Cycling", duration: 75, calories: 500, notes: "Long bike ride" },
  { id: "6", date: new Date(2024, 6, 24), type: "HIIT", duration: 20, calories: 250, notes: "Quick HIIT session" },
  { id: "7", date: new Date(2024, 6, 23), type: "Swimming", duration: 50, calories: 350, notes: "Laps in the pool" },
  { id: "8", date: new Date(2024, 6, 22), type: "Running", duration: 35, calories: 320, notes: "Trail run" },
  { id: "9", date: new Date(2024, 6, 1), type: "Running", duration: 40, calories: 380, notes: "First run of the month" },
  { id: "10", date: new Date(2024, 6, 5), type: "Weight Training", duration: 55, calories: 450, notes: "Leg day" },
  { id: "11", date: new Date(2024, 6, 10), type: "Cycling", duration: 90, calories: 650, notes: "Hill climbs" },
  { id: "12", date: new Date(2024, 6, 15), type: "Yoga", duration: 60, calories: 200, notes: "Power yoga" },
  { id: "13", date: new Date(2024, 6, 18), type: "HIIT", duration: 25, calories: 300, notes: "Full body HIIT" },
];

const activityTypes = ["Running", "Cycling", "Weight Training", "Swimming", "Walking", "Yoga", "HIIT", "Other"];

const analysisChartConfig = {
  volume: {
    label: "Volume",
    color: "hsl(var(--chart-1))",
  },
  intensity: {
    label: "Intensity",
    color: "hsl(var(--chart-3))",
  },
} satisfies ChartConfig;

const monthlyAnalysisData = Array.from({ length: 30 }, (_, i) => {
    const date = subDays(new Date(), 30 - i);
    const day = date.getDate();
    return {
      date: format(date, "yyyy-MM-dd"),
      intensity: 150 + (day * 2) + (Math.sin(i / 3) * 20) + Math.random() * 10,
      volume: 2200 + (Math.cos(i / 4) * 300) + Math.random() * 200,
    };
});

export default function FitnessTrackingPage() {
  const { toast } = useToast();
  const [activities, setActivities] = useState<FitnessActivity[]>(mockActivities);
  const [currentDate, setCurrentDate] = useState<Date | undefined>(undefined); // For form
  const [displayDate, setDisplayDate] = useState<Date | undefined>(undefined); // For viewing activities
  
  const [activityType, setActivityType] = useState<string>("");
  const [duration, setDuration] = useState<string>("");
  const [calories, setCalories] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [isLogging, setIsLogging] = useState(false);

  useEffect(() => {
    // Initialize dates on client to avoid hydration mismatch, using a fixed date to match mock data
    const today = new Date(2024, 6, 28);
    setCurrentDate(today);
    setDisplayDate(today);
  }, []);
  
  const heatmapData = useMemo(() => {
    if (!displayDate) return { data: new Map(), month: '', monthStart: new Date() };

    const monthStart = startOfMonth(displayDate);
    const monthEnd = endOfMonth(displayDate);

    const activitiesInMonth = activities.filter(
      (activity) => activity.date >= monthStart && activity.date <= monthEnd
    );

    const data = new Map<string, number>();
    for (const activity of activitiesInMonth) {
      const dayKey = format(activity.date, 'yyyy-MM-dd');
      const currentCalories = data.get(dayKey) || 0;
      data.set(dayKey, currentCalories + activity.calories);
    }
    
    return { data, month: format(displayDate, 'MMMM yyyy'), monthStart };
  }, [activities, displayDate]);

  const getHeatmapColor = (calories: number) => {
    if (calories <= 0) return 'bg-muted/50';
    if (calories <= 200) return 'bg-primary/20';
    if (calories <= 400) return 'bg-primary/40';
    if (calories <= 600) return 'bg-primary/60';
    return 'bg-primary/80';
  };

  const handleLogActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentDate || !activityType || !duration || !calories) {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description: "Please fill in date, activity type, duration, and calories.",
      });
      return;
    }

    setIsLogging(true);
    const newActivity: FitnessActivity = {
      id: String(Date.now()),
      date: currentDate,
      type: activityType,
      duration: parseInt(duration),
      calories: parseInt(calories),
      notes: notes,
    };

    setTimeout(() => {
      setActivities(prev => [newActivity, ...prev].sort((a,b) => b.date.getTime() - a.date.getTime()));
      toast({
        title: "Activity Logged!",
        description: `${activityType} for ${duration} minutes has been logged.`,
      });
      setActivityType("");
      setDuration("");
      setCalories("");
      setNotes("");
      setCurrentDate(new Date());
      setIsLogging(false);
    }, 1000);
  };

  const dailyActivities = activities.filter(
    (activity) => displayDate && format(activity.date, "yyyy-MM-dd") === format(displayDate, "yyyy-MM-dd")
  );
  
  const daysInMonth = displayDate ? eachDayOfInterval({ start: startOfMonth(displayDate), end: endOfMonth(displayDate) }) : [];
  const firstDayOfMonth = displayDate ? getDay(startOfMonth(displayDate)) : 0;

  if (currentDate === undefined || displayDate === undefined) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
        <p className="ml-4 text-lg">Loading fitness tracker...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <section>
        <h1 className="font-headline text-4xl font-bold mb-2 text-primary flex items-center">
          <HeartPulse className="w-10 h-10 mr-3" /> Daily Fitness Tracking
        </h1>
        <p className="text-muted-foreground mb-6">Log your activities, monitor your progress, and stay motivated.</p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center">
              <PlusCircle className="w-7 h-7 mr-2 text-accent" /> Log New Activity
            </CardTitle>
            <CardDescription>Record your workouts and physical activities here.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogActivity} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="activity-date">Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant={"outline"}
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !currentDate && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {currentDate ? format(currentDate, "PPP") : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={currentDate}
                        onSelect={setCurrentDate}
                        initialFocus
                        disabled={(date) => date > new Date() || date < new Date("2000-01-01")}
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div>
                  <Label htmlFor="activity-type">Activity Type</Label>
                  <Select value={activityType} onValueChange={setActivityType}>
                    <SelectTrigger id="activity-type">
                      <SelectValue placeholder="Select activity" />
                    </SelectTrigger>
                    <SelectContent>
                      {activityTypes.map(type => <SelectItem key={type} value={type}>{type}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="duration">Duration (minutes)</Label>
                  <Input
                    id="duration"
                    type="number"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    placeholder="e.g., 30"
                    min="1"
                  />
                </div>
                <div>
                  <Label htmlFor="calories">Calories Burned</Label>
                  <Input
                    id="calories"
                    type="number"
                    value={calories}
                    onChange={(e) => setCalories(e.target.value)}
                    placeholder="e.g., 300"
                    min="0"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="notes">Notes (Optional)</Label>
                <Input
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g., Felt great today!"
                />
              </div>
              <Button type="submit" className="w-full sm:w-auto" disabled={isLogging}>
                {isLogging ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <PlusCircle className="mr-2 h-4 w-4" />
                )}
                Log Activity
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center">
              <CalendarIcon className="w-7 h-7 mr-2 text-accent" /> Daily Summary
            </CardTitle>
            <CardDescription>
              Activities for {displayDate ? format(displayDate, "PPP") : "the selected date"}.
            </CardDescription>
          </CardHeader>
          <CardContent>
             <div className="mb-4">
                <Label className="text-sm font-medium">View activities for:</Label>
                 <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant={"outline"}
                        className={cn(
                          "w-full justify-start text-left font-normal mt-1",
                          !displayDate && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {displayDate ? format(displayDate, "PPP") : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={displayDate}
                        onSelect={setDisplayDate}
                        initialFocus
                         disabled={(date) => date > new Date() || date < new Date("2000-01-01")}
                      />
                    </PopoverContent>
                  </Popover>
            </div>
            {dailyActivities.length > 0 ? (
              <ul className="space-y-3">
                {dailyActivities.map(activity => (
                  <li key={activity.id} className="p-3 bg-muted/50 rounded-md">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-foreground">{activity.type}</span>
                      <Badge variant="secondary">{activity.duration} min</Badge>
                    </div>
                    <p className="text-sm text-destructive flex items-center mt-1">
                      <Flame className="w-3 h-3 mr-1" /> {activity.calories} kcal
                    </p>
                    {activity.notes && <p className="text-xs text-muted-foreground mt-1 italic">"{activity.notes}"</p>}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground text-center py-4">No activities logged for this date yet.</p>
            )}
          </CardContent>
        </Card>
      </div>

       <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-2xl flex items-center">
            <LineChart className="w-7 h-7 mr-2 text-accent" /> Monthly Training Analysis
          </CardTitle>
          <CardDescription>Visualizing your training intensity vs. volume over the last 30 days.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={analysisChartConfig} className="h-[400px] w-full">
            <ComposedChart data={monthlyAnalysisData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => format(new Date(value), "d MMM")}
              />
              <YAxis
                yAxisId="intensity"
                orientation="left"
                stroke="var(--color-intensity)"
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                yAxisId="volume"
                orientation="right"
                stroke="var(--color-volume)"
                tickLine={false}
                axisLine={false}
              />
              <ChartTooltip
                cursor={true}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <Legend verticalAlign="top" height={40}/>
              <Line
                yAxisId="intensity"
                type="monotone"
                dataKey="intensity"
                stroke="var(--color-intensity)"
                strokeWidth={2}
                dot={{r: 4, fill: "var(--color-intensity)", stroke: 'hsl(var(--background))', strokeWidth: 2}}
              />
              <Line
                yAxisId="volume"
                type="monotone"
                dataKey="volume"
                stroke="var(--color-volume)"
                strokeWidth={2}
                dot={{r: 4, fill: "var(--color-volume)", stroke: 'hsl(var(--background))', strokeWidth: 2}}
              />
            </ComposedChart>
          </ChartContainer>
        </CardContent>
      </Card>
      
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-2xl flex items-center">
            <BarChartIcon className="w-7 h-7 mr-2 text-accent" /> Activity Heatmap
          </CardTitle>
          <CardDescription>Calorie burn intensity for {heatmapData.month}</CardDescription>
        </CardHeader>
        <CardContent>
          <TooltipProvider>
            <div className="grid grid-cols-7 gap-px text-center text-xs font-semibold text-muted-foreground">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => <div key={day} className="py-2">{day}</div>)}
            </div>
            <div className="grid grid-cols-7 gap-1.5">
              {Array.from({ length: firstDayOfMonth }).map((_, i) => <div key={`empty-${i}`} />)}
              {daysInMonth.map((day) => {
                const dayKey = format(day, 'yyyy-MM-dd');
                const calories = heatmapData.data.get(dayKey) || 0;
                return (
                  <Tooltip key={day.toString()}>
                    <TooltipTrigger asChild>
                      <div className={cn("aspect-square rounded-md flex items-center justify-center", getHeatmapColor(calories))}>
                        <p className="text-sm font-medium text-foreground">{format(day, 'd')}</p>
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{format(day, 'PPP')}</p>
                      <p>Calories burned: {calories}</p>
                    </TooltipContent>
                  </Tooltip>
                );
              })}
            </div>
          </TooltipProvider>
          <div className="flex items-center justify-end gap-2 text-sm mt-4">
            <span className="text-muted-foreground">Less</span>
            <div className="flex gap-1">
              <div className="h-4 w-4 rounded-sm bg-muted/50" />
              <div className="h-4 w-4 rounded-sm bg-primary/20" />
              <div className="h-4 w-4 rounded-sm bg-primary/40" />
              <div className="h-4 w-4 rounded-sm bg-primary/60" />
              <div className="h-4 w-4 rounded-sm bg-primary/80" />
            </div>
            <span className="text-muted-foreground">More</span>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-2xl flex items-center">
            <BarChartIcon className="w-7 h-7 mr-2 text-accent" /> Activity History
          </CardTitle>
          <CardDescription>Overview of all your logged activities.</CardDescription>
        </CardHeader>
        <CardContent>
          {activities.length > 0 ? (
            <ul className="space-y-4 max-h-96 overflow-y-auto pr-2">
              {activities.map(activity => (
                <li key={activity.id} className="p-4 bg-card border rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-lg text-primary">{activity.type}</h3>
                      <p className="text-sm text-muted-foreground">
                        {format(activity.date, "PPP")}
                      </p>
                    </div>
                    <div className="text-right">
                      <Badge variant="default" className="text-sm">{activity.duration} min</Badge>
                      <p className="text-sm text-destructive mt-1 flex items-center justify-end">
                        <Flame className="w-4 h-4 mr-1" /> {activity.calories} kcal
                      </p>
                    </div>
                  </div>
                  {activity.notes && <p className="text-sm text-foreground/80 mt-2 pt-2 border-t border-muted/50">Notes: {activity.notes}</p>}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground text-center py-6">No activities logged yet. Start tracking!</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
