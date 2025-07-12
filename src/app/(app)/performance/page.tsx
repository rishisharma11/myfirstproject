
"use client";

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BarChart3, Calendar as CalendarIcon, Flame, HeartPulse, Loader2, PlusCircle, LineChart, TrendingUp, Upload, FileText, Trash2, X, PersonStanding, Bike, Dumbbell, Star, Droplets, Footprints, BrainCircuit } from "lucide-react";
import { format, subDays } from 'date-fns';
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import type { FitnessActivity, GameLog } from '@/types';
import { Line, LineChart as RechartsLineChart, CartesianGrid, XAxis, YAxis, Tooltip as RechartsTooltip, Legend, ResponsiveContainer } from "recharts";
import {
  ChartContainer,
  ChartTooltip as ChartTooltipWrapper,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Textarea } from '@/components/ui/textarea';

const mockActivities: FitnessActivity[] = [
  { id: "1", date: new Date(2024, 6, 28), type: "Running", duration: 30, calories: 300, notes: "Morning run in the park" },
  { id: "2", date: new Date(2024, 6, 27), type: "Weight Training", duration: 60, calories: 400, notes: "Full body workout" },
  { id: "3", date: new Date(2024, 6, 26), type: "Yoga", duration: 45, calories: 150, notes: "Evening relaxation yoga" },
];

const mockGameLogs: GameLog[] = [
    { id: "gl1", date: new Date(2024, 6, 25), opponent: "Rival Team", outcome: "Win", stats: [{ name: "Goals", value: 2 }, { name: "Assists", value: 1 }] },
    { id: "gl2", date: new Date(2024, 6, 18), opponent: "City FC", outcome: "Draw", stats: [{ name: "Tackles", value: 5 }, { name: "Pass Accuracy", value: 88 }, { name: "Goals", value: 0 }] },
    { id: "gl3", date: new Date(2024, 6, 11), opponent: "Old Boys", outcome: "Win", stats: [{ name: "Goals", value: 1 }, { name: "Shots on Target", value: 4 }] },
];

const activityTypes = ["Running", "Cycling", "Weight Training", "Swimming", "Walking", "Yoga", "HIIT", "Other"];

const activityIcons = {
  "Running": <PersonStanding className="w-5 h-5" />,
  "Cycling": <Bike className="w-5 h-5" />,
  "Weight Training": <Dumbbell className="w-5 h-5" />,
  "Swimming": <Droplets className="w-5 h-5" />,
  "Walking": <Footprints className="w-5 h-5" />,
  "Yoga": <BrainCircuit className="w-5 h-5" />,
  "HIIT": <Flame className="w-5 h-5" />,
  "Other": <Star className="w-5 h-5" />,
};


export default function PerformancePage() {
  const { toast } = useToast();
  const [activities, setActivities] = useState<FitnessActivity[]>(mockActivities);
  const [gameLogs, setGameLogs] = useState<GameLog[]>(mockGameLogs);
  const [activityDate, setActivityDate] = useState<Date | undefined>(new Date());
  
  const [activityType, setActivityType] = useState<string>("");
  const [duration, setDuration] = useState<string>("");
  const [calories, setCalories] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [isLogging, setIsLogging] = useState(false);

  // State for game logs
  const [logDate, setLogDate] = useState<Date | undefined>(new Date());
  const [opponent, setOpponent] = useState("");
  const [outcome, setOutcome] = useState<"Win" | "Loss" | "Draw">("Win");
  const [stats, setStats] = useState<{name: string, value: string}[]>([{name: '', value: ''}]);
  const [isLoggingGame, setIsLoggingGame] = useState(false);

  // State for report uploads
  const [uploadedFiles, setUploadedFiles] = useState<{name: string, type: string, size: number}[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Initialize dates on client to avoid hydration mismatch
    const today = new Date();
    setActivityDate(today);
    setLogDate(today);
  }, []);
  
  const handleStatChange = (index: number, field: 'name' | 'value', value: string) => {
    const newStats = [...stats];
    newStats[index][field] = value;
    setStats(newStats);
  };

  const addStatField = () => {
    setStats([...stats, { name: '', value: '' }]);
  };

  const removeStatField = (index: number) => {
    const newStats = stats.filter((_, i) => i !== index);
    setStats(newStats);
  };

  const handleLogGame = (e: React.FormEvent) => {
      e.preventDefault();
      if (!logDate || !opponent || stats.some(s => !s.name || !s.value)) {
          toast({
              variant: "destructive",
              title: "Missing Information",
              description: "Please fill in all game log fields.",
          });
          return;
      }
      setIsLoggingGame(true);
      const newLog: GameLog = {
          id: `gl-${Date.now()}`,
          date: logDate,
          opponent,
          outcome,
          stats: stats.map(s => ({ name: s.name, value: parseFloat(s.value) || 0 })).filter(s => s.name),
      };

      setTimeout(() => {
        setGameLogs(prev => [newLog, ...prev].sort((a,b) => b.date.getTime() - a.date.getTime()));
        toast({ title: "Game Logged!", description: `Match against ${opponent} has been saved.` });
        setOpponent('');
        setOutcome('Win');
        setStats([{name: '', value: ''}]);
        setLogDate(new Date());
        setIsLoggingGame(false);
      }, 1000);
  };
  
  const handleLogActivity = (e: React.FormEvent) => {
      e.preventDefault();
      if (!activityDate || !activityType || !duration) {
           toast({
              variant: "destructive",
              title: "Missing Information",
              description: "Please select a date, activity type, and duration.",
          });
          return;
      }
      setIsLogging(true);
      const newActivity: FitnessActivity = {
        id: `act-${Date.now()}`,
        date: activityDate,
        type: activityType,
        duration: parseInt(duration),
        calories: parseInt(calories) || 0,
        notes: notes,
      };

      setTimeout(() => {
        setActivities(prev => [newActivity, ...prev].sort((a,b) => b.date.getTime() - a.date.getTime()));
        toast({ title: "Activity Logged!", description: `${activityType} for ${duration} minutes has been saved.` });
        setActivityType('');
        setDuration('');
        setCalories('');
        setNotes('');
        setIsLogging(false);
      }, 1000);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const newFiles = Array.from(files).map(file => ({
        name: file.name,
        type: file.type,
        size: file.size,
      }));
      setUploadedFiles(prev => [...prev, ...newFiles]);
      toast({
        title: "File(s) Uploaded",
        description: `${newFiles.length} document(s) have been added.`,
      });
    }
  };

  const removeFile = (fileName: string) => {
    setUploadedFiles(prev => prev.filter(f => f.name !== fileName));
  };
  
  const performanceChartData = useMemo(() => {
    const allLogs = [...gameLogs].sort((a,b) => a.date.getTime() - b.date.getTime());
    const metrics: {[key: string]: {date: string, value: number}[]} = {};

    allLogs.forEach(log => {
        log.stats.forEach(stat => {
            if (!metrics[stat.name]) {
                metrics[stat.name] = [];
            }
            metrics[stat.name].push({ date: format(log.date, 'MMM d'), value: stat.value });
        })
    });
    return metrics;
  }, [gameLogs]);

  const [selectedMetric, setSelectedMetric] = useState<string>('Goals');
  useEffect(() => {
    const availableMetrics = Object.keys(performanceChartData);
    if(availableMetrics.length > 0 && !availableMetrics.includes(selectedMetric)){
        setSelectedMetric(availableMetrics[0]);
    }
  }, [performanceChartData, selectedMetric]);


  if (activityDate === undefined || logDate === undefined) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
        <p className="ml-4 text-lg">Loading analytics...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <section>
        <h1 className="font-headline text-4xl font-bold mb-2 text-primary flex items-center">
          <HeartPulse className="w-10 h-10 mr-3" /> Performance & Wellness
        </h1>
        <p className="text-muted-foreground mb-6">Track workouts, log match stats, and manage your health records.</p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Game Log Card */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center">
              <BarChart3 className="w-7 h-7 mr-2 text-accent" /> Log Game or Match
            </CardTitle>
            <CardDescription>Record your performance in competitive events.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogGame} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label>Date</Label>
                    <Popover>
                        <PopoverTrigger asChild>
                        <Button variant={"outline"} className={cn("w-full justify-start text-left font-normal", !logDate && "text-muted-foreground")}>
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {logDate ? format(logDate, "PPP") : <span>Pick a date</span>}
                        </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0"><Calendar mode="single" selected={logDate} onSelect={setLogDate} initialFocus /></PopoverContent>
                    </Popover>
                  </div>
                  <div>
                      <Label>Outcome</Label>
                      <Select value={outcome} onValueChange={(v) => setOutcome(v as any)}>
                          <SelectTrigger><SelectValue/></SelectTrigger>
                          <SelectContent>
                              <SelectItem value="Win">Win</SelectItem>
                              <SelectItem value="Loss">Loss</SelectItem>
                              <SelectItem value="Draw">Draw</SelectItem>
                          </SelectContent>
                      </Select>
                  </div>
              </div>
               <div>
                  <Label>Opponent</Label>
                  <Input value={opponent} onChange={(e) => setOpponent(e.target.value)} placeholder="e.g., Rival Team" />
                </div>
              
              <div className="space-y-2">
                <Label>Performance Stats</Label>
                {stats.map((stat, index) => (
                    <div key={index} className="flex gap-2 items-center">
                        <Input placeholder="Stat Name (e.g., Goals)" value={stat.name} onChange={e => handleStatChange(index, 'name', e.target.value)} />
                        <Input type="number" placeholder="Value" value={stat.value} onChange={e => handleStatChange(index, 'value', e.target.value)} />
                        <Button type="button" variant="ghost" size="icon" onClick={() => removeStatField(index)} disabled={stats.length === 1}>
                            <X className="w-4 h-4"/>
                        </Button>
                    </div>
                ))}
                 <Button type="button" variant="outline" size="sm" onClick={addStatField}>
                    <PlusCircle className="mr-2 h-4 w-4" /> Add Stat
                </Button>
              </div>

              <Button type="submit" className="w-full sm:w-auto" disabled={isLoggingGame}>
                {isLoggingGame ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <PlusCircle className="mr-2 h-4 w-4" />}
                Log Game
              </Button>
            </form>
          </CardContent>
        </Card>
        
        {/* Activity Log Card */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center">
              <TrendingUp className="w-7 h-7 mr-2 text-accent" /> Log Training & Activity
            </CardTitle>
            <CardDescription>Record your workouts and physical activities here.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogActivity} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label>Date</Label>
                   <Popover>
                    <PopoverTrigger asChild>
                      <Button variant={"outline"} className={cn("w-full justify-start text-left font-normal", !activityDate && "text-muted-foreground")}>
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {activityDate ? format(activityDate, "PPP") : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0"><Calendar mode="single" selected={activityDate} onSelect={setActivityDate} initialFocus /></PopoverContent>
                  </Popover>
                </div>
                <div>
                  <Label>Activity Type</Label>
                  <Select value={activityType} onValueChange={setActivityType}>
                    <SelectTrigger><SelectValue placeholder="Select activity" /></SelectTrigger>
                    <SelectContent>
                      {activityTypes.map(type => <SelectItem key={type} value={type}>{type}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label>Duration (minutes)</Label>
                  <Input type="number" value={duration} onChange={(e) => setDuration(e.target.value)} placeholder="e.g., 30" />
                </div>
                <div>
                  <Label>Calories Burned (optional)</Label>
                  <Input type="number" value={calories} onChange={(e) => setCalories(e.target.value)} placeholder="e.g., 300" />
                </div>
              </div>
              
              <div>
                <Label>Notes (optional)</Label>
                <Textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="e.g., Felt strong, focused on form." />
              </div>

              <Button type="submit" className="w-full sm:w-auto" disabled={isLogging}>
                {isLogging ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <PlusCircle className="mr-2 h-4 w-4" />}
                Log Activity
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl flex items-center">Activity Log</CardTitle>
                    <CardDescription>Your recently logged training sessions.</CardDescription>
                </CardHeader>
                <CardContent>
                    {activities.length > 0 ? (
                        <ul className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                            {activities.map(activity => (
                                <li key={activity.id} className="flex items-center gap-4 p-3 bg-muted/50 rounded-lg">
                                    <div className="text-primary">{activityIcons[activity.type as keyof typeof activityIcons] || <Star className="w-5 h-5"/>}</div>
                                    <div className="flex-1">
                                        <p className="font-semibold">{activity.type}</p>
                                        <p className="text-sm text-muted-foreground">{format(activity.date, 'MMM d, yyyy')}</p>
                                    </div>
                                    <div className="text-right">
                                        <p>{activity.duration} min</p>
                                        {activity.calories > 0 && <p className="text-sm text-muted-foreground">{activity.calories} kcal</p>}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    ) : (
                         <div className="text-center py-8 text-muted-foreground">
                            <HeartPulse className="mx-auto h-12 w-12" />
                            <p className="mt-4 font-semibold">No Activities Logged</p>
                            <p className="text-sm">Use the form above to log your first activity.</p>
                        </div>
                    )}
                </CardContent>
            </Card>

            <Card className="shadow-lg">
                <CardHeader>
                <CardTitle className="font-headline text-2xl flex items-center">
                    <Upload className="w-7 h-7 mr-2 text-accent" /> Upload Records
                </CardTitle>
                <CardDescription>Store medical reports, physio notes, or coach feedback.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col items-center justify-center w-full p-6 border-2 border-dashed rounded-lg">
                        <input
                            type="file"
                            multiple
                            ref={fileInputRef}
                            onChange={handleFileUpload}
                            className="hidden"
                        />
                        <Button onClick={() => fileInputRef.current?.click()}>
                            <Upload className="mr-2 h-4 w-4" /> Select Files to Upload
                        </Button>
                        <p className="mt-2 text-xs text-muted-foreground">PDF, DOCX, MP4, MOV up to 50MB</p>
                    </div>
                </CardContent>
                {uploadedFiles.length > 0 && (
                    <CardFooter className="flex-col items-start pt-0">
                        <h3 className="text-sm font-medium mb-2">Uploaded Files:</h3>
                        <ul className="w-full space-y-2 max-h-[150px] overflow-y-auto pr-2">
                            {uploadedFiles.map((file, index) => (
                                <li key={index} className="flex items-center justify-between p-2 bg-muted/50 rounded-md text-sm">
                                <div className="flex items-center gap-2 overflow-hidden">
                                    <FileText className="h-4 w-4 flex-shrink-0" />
                                    <span className="font-medium truncate">{file.name}</span>
                                    <span className="text-muted-foreground whitespace-nowrap">({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
                                </div>
                                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => removeFile(file.name)}>
                                    <Trash2 className="h-4 w-4 text-destructive"/>
                                </Button>
                                </li>
                            ))}
                        </ul>
                    </CardFooter>
                )}
            </Card>
        </div>
      
       <Card className="shadow-lg">
        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <CardTitle className="font-headline text-2xl flex items-center">
              <LineChart className="w-7 h-7 mr-2 text-accent" /> Performance Trend Analysis
            </CardTitle>
            <CardDescription>Visualize your game statistics over time.</CardDescription>
          </div>
           {Object.keys(performanceChartData).length > 0 && (
            <div className="w-full sm:w-[200px]">
               <Label>Select Metric</Label>
              <Select value={selectedMetric} onValueChange={setSelectedMetric}>
                  <SelectTrigger><SelectValue placeholder="Select Metric"/></SelectTrigger>
                  <SelectContent>
                      {Object.keys(performanceChartData).map(metric => (
                          <SelectItem key={metric} value={metric}>{metric}</SelectItem>
                      ))}
                  </SelectContent>
              </Select>
            </div>
           )}
        </CardHeader>
        <CardContent>
          {performanceChartData[selectedMetric] ? (
            <ChartContainer config={{}} className="h-[400px] w-full">
              <RechartsLineChart data={performanceChartData[selectedMetric]} margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis dataKey="value" allowDecimals={false} tickLine={false} axisLine={false} />
                <RechartsTooltip content={<ChartTooltipContent indicator="dot" />} />
                <Legend />
                <Line type="monotone" dataKey="value" name={selectedMetric} stroke="hsl(var(--primary))" strokeWidth={2} dot={{ fill: "hsl(var(--primary))", r: 4 }} />
              </RechartsLineChart>
            </ChartContainer>
          ) : (
             <div className="text-center py-8 text-muted-foreground">
                <BarChart3 className="mx-auto h-12 w-12" />
                <p className="mt-4 font-semibold">No Performance Data Logged</p>
                <p className="text-sm">Log a game or match to see your trends.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
