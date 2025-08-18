
"use client";

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { ArrowRight, BookUser, GraduationCap, Library, Search, User, Users } from 'lucide-react';
import Link from 'next/link';
import type { Athlete } from '@/types';
import { DashboardAthleteCard } from '@/components/dashboard/dashboard-athlete-card';
import { mockAthletes } from '@/lib/mock-data';
import { Input } from '@/components/ui/input';

// Mock data for the dashboard
const currentAthletes: Athlete[] = mockAthletes.filter(a => ['1', '2', '6'].includes(a.id));
const alumniAthletes: Athlete[] = mockAthletes.filter(a => ['3', '4'].includes(a.id));


const DashboardStatCard = ({ title, value, icon: Icon }: { title: string, value: string | number, icon: React.ElementType }) => (
    <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
            <Icon className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
            <div className="text-2xl font-bold">{value}</div>
        </CardContent>
    </Card>
);

export default function InstitutionalDashboardPage() {

  return (
    <div className="space-y-8">
      <section>
        <h1 className="font-headline text-4xl font-bold mb-2 text-primary flex items-center">
            <Library className="w-10 h-10 mr-3" />
            Institutional Dashboard
        </h1>
        <p className="text-muted-foreground mb-6">Manage your institution's athletes, track progress, and discover talent.</p>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Find Institutions</CardTitle>
          <CardDescription>Search for universities and colleges to apply for sports quota seats.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex w-full max-w-lg items-center space-x-2">
            <Input type="text" placeholder="Search by institute or university name..." />
            <Button type="submit">
              <Search className="h-4 w-4 mr-2" />
              Search
            </Button>
          </div>
        </CardContent>
      </Card>

      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <DashboardStatCard title="Total Athletes" value={currentAthletes.length} icon={Users} />
        <DashboardStatCard title="Notable Alumni" value={alumniAthletes.length} icon={GraduationCap} />
        <DashboardStatCard title="Scholarship Recipients" value="18" icon={BookUser} />
      </section>
      
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
            <Tabs defaultValue="current">
                <TabsList className="mb-4">
                    <TabsTrigger value="current">Current Athletes</TabsTrigger>
                    <TabsTrigger value="alumni">Notable Alumni</TabsTrigger>
                </TabsList>
                <TabsContent value="current">
                    <Card>
                        <CardHeader>
                            <CardTitle>Currently Enrolled Athletes</CardTitle>
                            <CardDescription>An overview of student-athletes actively representing the institution.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {currentAthletes.map(athlete => (
                                <DashboardAthleteCard key={athlete.id} athlete={athlete} />
                            ))}
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="alumni">
                    <Card>
                         <CardHeader>
                            <CardTitle>Prominent Alumni Network</CardTitle>
                            <CardDescription>A list of former student-athletes who have graduated.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {alumniAthletes.map(athlete => (
                                <DashboardAthleteCard key={athlete.id} athlete={athlete} />
                            ))}
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>

        <div className="space-y-6">
            <Card className="bg-primary/5 border-primary/20">
                <CardHeader>
                    <CardTitle className="font-headline text-xl flex items-center">
                        <Search className="w-5 h-5 mr-2 text-primary" />
                        Recruitment
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground mb-4">Discover and recruit new talent from the SpotIn network to join your institution.</p>
                    <Button asChild className="w-full">
                        <Link href="/athletes">
                            Discover Athletes <ArrowRight className="ml-2 w-4 h-4" />
                        </Link>
                    </Button>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-xl flex items-center">
                        <GraduationCap className="w-5 h-5 mr-2 text-accent" />
                        Scholarships
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground mb-4">Manage and promote your institution's athletic scholarships to a targeted audience.</p>
                    <Button asChild variant="outline" className="w-full">
                         <Link href="/scholarships">
                            Manage Scholarships <ArrowRight className="ml-2 w-4 h-4" />
                        </Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
      </section>

    </div>
  );
}
