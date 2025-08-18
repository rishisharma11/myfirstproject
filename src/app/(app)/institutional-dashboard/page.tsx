
"use client";

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { ArrowRight, BookUser, GraduationCap, Library, Search, User, Users, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import type { Athlete } from '@/types';
import { DashboardAthleteCard } from '@/components/dashboard/dashboard-athlete-card';
import { mockAthletes } from '@/lib/mock-data';
import { Input } from '@/components/ui/input';
import Image from 'next/image';

// Mock data for the dashboard
const currentAthletes: Athlete[] = mockAthletes.filter(a => ['1', '2', '6'].includes(a.id));
const alumniAthletes: Athlete[] = mockAthletes.filter(a => ['3', '4'].includes(a.id));

const mockInstitutions = [
  {
    id: 'inst1',
    name: 'Cochin University of Science and Technology',
    description: 'A leading university in Kerala, India, with a strong focus on sports and physical education.',
    url: 'https://dpe.cusat.ac.in/',
    logoUrl: 'https://placehold.co/100x100.png?i=cusat',
    aiHint: 'university logo'
  },
  {
    id: 'inst2',
    name: 'University of Delhi',
    description: 'A premier university in India with comprehensive sports facilities and numerous teams.',
    url: 'http://sportscouncil.du.ac.in/',
    logoUrl: 'https://placehold.co/100x100.png?i=du',
    aiHint: 'university building'
  },
  {
    id: 'inst3',
    name: 'Guru Nanak Dev University, Amritsar',
    description: 'Winner of the prestigious Maulana Abul Kalam Azad (MAKA) Trophy multiple times.',
    url: 'https://www.gndu.ac.in/department-of-physical-education/department-of-physical-education/3',
    logoUrl: 'https://placehold.co/100x100.png?i=gndu',
    aiHint: 'university seal'
  },
  {
    id: 'inst4',
    name: 'Panjab University, Chandigarh',
    description: 'Known for its excellence in sports, consistently ranking among the top universities in India.',
    url: 'https://sports.puchd.ac.in/',
    logoUrl: 'https://placehold.co/100x100.png?i=pu',
    aiHint: 'campus building'
  }
];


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

const InstitutionCard = ({ institution }: { institution: (typeof mockInstitutions)[0] }) => (
  <Card className="hover:shadow-lg transition-shadow">
    <CardContent className="p-4 flex flex-col sm:flex-row items-center gap-4">
      <Image 
        src={institution.logoUrl}
        alt={`${institution.name} logo`}
        width={80}
        height={80}
        className="rounded-md object-contain border p-1"
        data-ai-hint={institution.aiHint}
      />
      <div className="flex-1 text-center sm:text-left">
        <h3 className="font-headline text-lg font-semibold">{institution.name}</h3>
        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{institution.description}</p>
      </div>
      <Button asChild className="w-full sm:w-auto mt-2 sm:mt-0">
        <Link href={institution.url} target="_blank" rel="noopener noreferrer">
          Visit Website <ExternalLink className="ml-2 w-4 h-4" />
        </Link>
      </Button>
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
          <CardTitle>Sports Quota Opportunities</CardTitle>
          <CardDescription>Explore universities and colleges to apply for sports quota seats.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex w-full max-w-lg items-center space-x-2">
            <Input type="text" placeholder="Search by institute or university name..." />
            <Button type="submit">
              <Search className="h-4 w-4 mr-2" />
              Search
            </Button>
          </div>
          <div className="space-y-3 pt-4">
            {mockInstitutions.map(inst => (
              <InstitutionCard key={inst.id} institution={inst} />
            ))}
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
