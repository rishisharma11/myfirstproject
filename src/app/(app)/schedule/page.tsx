
"use client";

import React, { useState, useEffect } from 'react';
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, CalendarClock, CheckCircle, ListChecks, Loader2 } from "lucide-react";
import type { CalendarEvent } from "@/types";
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

// Mock data for events
const mockEvents: CalendarEvent[] = [
  { id: "1", title: "Morning Practice Session", date: new Date(2024, 7, 15, 9, 0, 0), description: "Focus on drills and team strategy.", type: "practice" },
  { id: "2", title: "Game vs. Rivals", date: new Date(2024, 7, 17, 15, 0, 0), description: "Championship qualifying match.", type: "game" },
  { id: "3", title: "Team Meeting", date: new Date(2024, 7, 19, 11, 0, 0), description: "Discuss upcoming tournament.", type: "meeting" },
  { id: "4", title: "Physio Appointment", date: new Date(2024, 7, 20, 14, 0, 0), description: "Routine check-up.", type: "reminder" },
];


export default function SchedulePage() {
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [events, setEvents] = useState<CalendarEvent[]>(mockEvents);

  useEffect(() => {
    setDate(new Date());
  }, []);

  const selectedDateEvents = events.filter(event => 
    date && format(event.date, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')
  );

  const getEventTypeStyles = (type: CalendarEvent['type']) => {
    switch (type) {
      case 'practice': return "bg-blue-100 text-blue-700 border-blue-300";
      case 'game': return "bg-green-100 text-green-700 border-green-300";
      case 'meeting': return "bg-yellow-100 text-yellow-700 border-yellow-300";
      case 'reminder': return "bg-purple-100 text-purple-700 border-purple-300";
      default: return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  if (!date) {
    return (
       <div className="flex items-center justify-center h-full">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
        <p className="ml-4 text-lg">Loading schedule...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
        <div>
          <h1 className="font-headline text-4xl font-bold mb-2 text-primary">Schedule & Reminders</h1>
          <p className="text-muted-foreground mb-6 sm:mb-0">Manage your training, games, and important events.</p>
        </div>
        <Button>
          <PlusCircle className="w-5 h-5 mr-2" /> Add New Event
        </Button>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Calendar</CardTitle>
            <CardDescription>Select a date to view events.</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md border"
            />
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">
              Events for {date ? format(date, "PPP") : "Selected Date"}
            </CardTitle>
            <CardDescription>Upcoming activities and reminders.</CardDescription>
          </CardHeader>
          <CardContent>
            {selectedDateEvents.length > 0 ? (
              <ul className="space-y-4">
                {selectedDateEvents.map(event => (
                  <li key={event.id} className={`p-4 rounded-lg border ${getEventTypeStyles(event.type)} shadow-sm`}>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-lg">{event.title}</h3>
                        <p className="text-sm opacity-80">{event.description}</p>
                      </div>
                      <Badge variant="outline" className={`capitalize border-current ${getEventTypeStyles(event.type)}`}>
                        {event.type}
                      </Badge>
                    </div>
                    <p className="text-sm opacity-70 mt-2 flex items-center">
                      <CalendarClock className="w-4 h-4 mr-1.5" /> {format(event.date, "p")}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-center py-8">
                <ListChecks className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No events scheduled for this date.</p>
                <p className="text-sm text-muted-foreground">Select another date or add a new event.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
