

"use client";

import React, { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Users,
  UserPlus,
  Activity,
  MoreHorizontal,
  Search,
  FileText,
  Settings,
  Eye,
  Edit,
  Trash2,
  Ban,
  CheckCircle,
  BarChart2,
  Video,
  Trophy,
  PlusCircle,
  Users2,
  ThumbsUp,
  ThumbsDown,
  DollarSign,
  TrendingUp,
  ChevronRight,
  CreditCard,
  ShoppingCart,
} from 'lucide-react';
import type { UserRole, Match, TacticalPattern, SportingEvent } from '@/types';
import { useToast } from '@/hooks/use-toast';
import { mockMatches } from '@/lib/mock-data'; // Assuming mockMatches are in mock-data
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

import PitchDisplay from '@/components/tactics/pitch-display';
import PlayerWeightsChart from '@/components/tactics/player-weights-chart';
import ScoringEfficiency from '@/components/tactics/scoring-efficiency';
import SpatialDistribution from '@/components/tactics/spatial-distribution';
import PlayerAnalyticsTable from '@/components/tactics/player-analytics-table';
import PlayerTrackerCard from '@/components/tactics/player-tracker-card';
import MatchVisualization from '@/components/tactics/match-visualization';
import PlayerComparisonChart from '@/components/tactics/player-comparison-chart';
import Link from 'next/link';


type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  role: UserRole;
  status: 'Active' | 'Suspended' | 'Pending';
  lastLogin: Date;
};

type ReportedContent = {
  id: string;
  type: 'Post' | 'Image' | 'Comment';
  content: string;
  imageUrl?: string;
  reportedBy: string;
  reason: string;
  postedBy: {
    name: string;
    avatarUrl: string;
  };
};

const initialMockUsers: User[] = [
  { id: 'usr_01', name: 'Rishi Sharma', email: 'rishi.s@example.com', avatarUrl: 'https://placehold.co/100x100.png?a=user', role: 'Athlete', status: 'Active', lastLogin: new Date(2024, 7, 14) },
  { id: 'usr_02', name: 'Alex Johnson', email: 'alex.j@example.com', avatarUrl: 'https://placehold.co/100x100.png?a=1', role: 'Athlete', status: 'Active', lastLogin: new Date(2024, 7, 12) },
  { id: 'usr_03', name: 'Maria Rodriguez', email: 'maria.r@example.com', avatarUrl: 'https://placehold.co/100x100.png?a=2', role: 'Athlete', status: 'Active', lastLogin: new Date(2024, 7, 15) },
  { id: 'usr_04', name: 'Coach John Smith', email: 'john.s@example.com', avatarUrl: 'https://placehold.co/100x100.png?c=1', role: 'Coach / Trainer', status: 'Active', lastLogin: new Date(2024, 7, 13) },
  { id: 'usr_05', name: 'ProScout Agency', email: 'contact@proscout.com', avatarUrl: 'https://placehold.co/100x100.png?b=1', role: 'Scout / Agent', status: 'Pending', lastLogin: new Date(2024, 6, 30) },
  { id: 'usr_06', name: 'Jane Doe', email: 'jane.d@example.com', avatarUrl: 'https://placehold.co/100x100.png?u=6', role: 'Fan', status: 'Suspended', lastLogin: new Date(2024, 5, 20) },
];

const mockEventsData: SportingEvent[] = [
  { id: 'e1', title: 'Global Soccer Challenge', description: 'An online tournament for amateur soccer teams worldwide. Compete for cash prizes and glory.', sport: 'Soccer', date: new Date(2024, 9, 5), location: 'Online', type: 'Tournament', imageUrl: 'https://placehold.co/400x225.png?e=1', url: '#', aiHint: 'soccer game' },
  { id: 'e2', title: '30-Day Running Challenge', description: 'Track your runs for 30 days and compete on a global leaderboard. All levels welcome.', sport: 'Running', date: new Date(2024, 8, 1), location: 'Online', type: 'Challenge', imageUrl: 'https://placehold.co/400x225.png?e=2', url: '#', aiHint: 'runner silhouette' },
  { id: 'e3', title: 'The Art of the Serve: Tennis Webinar', description: 'Join tennis legend Andre Agassi for a live webinar on mastering your serve.', sport: 'Tennis', date: new Date(2024, 8, 25), location: 'Online', type: 'Webinar', imageUrl: 'https://placehold.co/400x225.png?e=3', url: '#', aiHint: 'tennis racket' },
  { id: 'e4', title: 'Hoops AI: Basketball Analytics Tournament', description: 'A competition for data scientists and basketball enthusiasts to build the best predictive models.', sport: 'Basketball', date: new Date(2024, 9, 20), location: 'Online', type: 'Challenge', imageUrl: 'https://placehold.co/400x225.png?e=4', url: '#', aiHint: 'basketball court' },
];

const mockReportedContent: ReportedContent[] = [
    {
        id: 'rc1',
        type: 'Post',
        content: 'Check out this amazing site for free sports gear! www.definitely-not-a-scam.com',
        reportedBy: 'alex.j@example.com',
        reason: 'Spam / Phishing',
        postedBy: { name: 'BotUser123', avatarUrl: 'https://placehold.co/100x100.png?u=spam1' }
    },
    {
        id: 'rc2',
        type: 'Image',
        content: 'My team is the absolute worst. So unprofessional.',
        imageUrl: 'https://placehold.co/600x400.png?text=Unprofessional&i=1',
        reportedBy: 'coach.smith@example.com',
        reason: 'Hate Speech / Harassment',
        postedBy: { name: 'AngryPlayer88', avatarUrl: 'https://placehold.co/100x100.png?u=angry' }
    },
    {
        id: 'rc3',
        type: 'Comment',
        content: 'This is not even a real sport. Go do something useful.',
        reportedBy: 'rishi.s@example.com',
        reason: 'Hate Speech / Harassment',
        postedBy: { name: 'TrollAccount_01', avatarUrl: 'https://placehold.co/100x100.png?u=troll' }
    }
]

const StatCard = ({ title, value, icon: Icon }: { title: string, value: string, icon: React.ElementType }) => (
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

const statusStyles: { [key in User['status']]: string } = {
    Active: 'bg-green-100 text-green-800 border-green-200',
    Suspended: 'bg-red-100 text-red-800 border-red-200',
    Pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
};

// Performance Analytics Component
const PerformanceAnalytics = () => {
    const [selectedMatch, setSelectedMatch] = useState<Match>(mockMatches[0]);
    const [activeTeamKey, setActiveTeamKey] = useState<'home' | 'away'>('home');
    const [selectedPattern, setSelectedPattern] = useState<TacticalPattern | null>(null);

    const activeTeamTactics = activeTeamKey === 'home' ? selectedMatch.homeTeamTactics : selectedMatch.awayTeamTactics;

    useEffect(() => {
        setSelectedPattern(activeTeamTactics.patterns[0] || null);
    }, [activeTeamTactics]);

    const handleSelectMatch = (match: Match) => {
        setSelectedMatch(match);
        setActiveTeamKey('home');
    };

    const handleSelectPattern = (pattern: { id: string }) => {
        setSelectedPattern(activeTeamTactics.patterns.find(p => p.id === pattern.id) || null);
    }

    return (
        <div className="flex flex-col md:flex-row gap-8 mt-4">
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
                                <CardTitle className="font-headline text-xl">Player Physical &amp; Technical Data</CardTitle>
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
                                <Video className="mr-2 h-4 w-4" />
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
    );
}

export default function AdminDashboardPage() {
    const { toast } = useToast();
    const [searchTerm, setSearchTerm] = useState('');
    const [users, setUsers] = useState<User[]>(initialMockUsers);
    const [events, setEvents] = useState<SportingEvent[]>(mockEventsData);
    const [reports, setReports] = useState<ReportedContent[]>(mockReportedContent);

    const filteredUsers = useMemo(() => {
        const lowercasedTerm = searchTerm.toLowerCase();
        if (!lowercasedTerm) return users;
        return users.filter(user =>
            user.name.toLowerCase().includes(lowercasedTerm) ||
            user.email.toLowerCase().includes(lowercasedTerm) ||
            user.role.toLowerCase().includes(lowercasedTerm)
        );
    }, [searchTerm, users]);

    const handleToggleSuspend = (userId: string) => {
        let userName = '';
        setUsers(currentUsers => currentUsers.map(user => {
            if (user.id === userId) {
                userName = user.name;
                const newStatus = user.status === 'Suspended' ? 'Active' : 'Suspended';
                return { ...user, status: newStatus };
            }
            return user;
        }));
        
        const user = users.find(u => u.id === userId);
        if (user) {
            toast({
                title: `User ${user.status === 'Suspended' ? 'Unsuspended' : 'Suspended'}`,
                description: `${userName} has been ${user.status === 'Suspended' ? 'reactivated' : 'suspended'}.`,
            });
        }
    };
    
    const handleDeleteUser = (userId: string) => {
        const user = users.find(u => u.id === userId);
        setUsers(currentUsers => currentUsers.filter(u => u.id !== userId));
        if (user) {
            toast({
                variant: 'destructive',
                title: 'User Deleted',
                description: `${user.name} has been permanently deleted.`,
            });
        }
    };

    const handleDeleteEvent = (eventId: string) => {
        const event = events.find(e => e.id === eventId);
        setEvents(currentEvents => currentEvents.filter(e => e.id !== eventId));
        if (event) {
             toast({
                variant: 'destructive',
                title: 'Event Deleted',
                description: `The event "${event.title}" has been permanently deleted.`,
            });
        }
    }
    
    const handleModerationAction = (reportId: string, action: 'approved' | 'rejected') => {
        const report = reports.find(r => r.id === reportId);
        setReports(currentReports => currentReports.filter(r => r.id !== reportId));
        if(report) {
            toast({
                title: `Content ${action}`,
                description: `The content posted by ${report.postedBy.name} has been ${action}.`,
            });
        }
    };

  return (
    <div className="space-y-8">
      <Tabs defaultValue="users">
        <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="users">
                <Users className="mr-2 h-4 w-4" /> User Management
            </TabsTrigger>
            <TabsTrigger value="performance">
                <BarChart2 className="mr-2 h-4 w-4" /> Performance
            </TabsTrigger>
            <TabsTrigger value="events">
                <Trophy className="mr-2 h-4 w-4" /> Event Control
            </TabsTrigger>
            <Link href="/admin/analytics" className="inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm">
                <BarChart2 className="mr-2 h-4 w-4" /> Analytics
            </Link>
            <TabsTrigger value="content">
                <FileText className="mr-2 h-4 w-4" /> Content Moderation
            </TabsTrigger>
            <TabsTrigger value="monetization">
                <DollarSign className="mr-2 h-4 w-4" /> Monetization
            </TabsTrigger>
        </TabsList>
        
        <TabsContent value="users" className="mt-4">
            <Card>
                <CardHeader>
                    <CardTitle>All Users</CardTitle>
                    <CardDescription>View, manage, and monitor all user accounts on the platform.</CardDescription>
                    <div className="relative pt-2">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input 
                            placeholder="Search by name, email, or role..." 
                            className="pl-10"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>User</TableHead>
                                <TableHead>Role</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Last Login</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredUsers.map(user => (
                                <TableRow key={user.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <Avatar>
                                                <AvatarImage src={user.avatarUrl} alt={user.name} data-ai-hint="user avatar small" />
                                                <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <p className="font-medium">{user.name}</p>
                                                <p className="text-sm text-muted-foreground">{user.email}</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>{user.role}</TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className={statusStyles[user.status]}>{user.status}</Badge>
                                    </TableCell>
                                    <TableCell>{user.lastLogin.toLocaleDateString()}</TableCell>
                                    <TableCell className="text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                <DropdownMenuItem><Eye className="mr-2 h-4 w-4"/>View Profile</DropdownMenuItem>
                                                <DropdownMenuItem><Edit className="mr-2 h-4 w-4"/>Edit User</DropdownMenuItem>
                                                <DropdownMenuSeparator />
                                                {user.status === 'Pending' && (
                                                    <DropdownMenuItem onSelect={() => {}} className="text-green-600">
                                                        <CheckCircle className="mr-2 h-4 w-4"/>
                                                        Approve User
                                                    </DropdownMenuItem>
                                                )}
                                                <DropdownMenuItem
                                                    className={user.status === 'Suspended' ? "text-green-600" : "text-yellow-600"}
                                                    onSelect={() => handleToggleSuspend(user.id)}
                                                >
                                                    <Ban className="mr-2 h-4 w-4"/>
                                                    {user.status === 'Suspended' ? 'Unsuspend' : 'Suspend'}
                                                </DropdownMenuItem>
                                                <DropdownMenuItem className="text-red-600" onSelect={() => handleDeleteUser(user.id)}>
                                                    <Trash2 className="mr-2 h-4 w-4"/>
                                                    Delete User
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </TabsContent>
         <TabsContent value="performance" className="mt-4">
          <PerformanceAnalytics />
        </TabsContent>
        <TabsContent value="events" className="mt-4">
             <Card>
                <CardHeader>
                    <div className="flex justify-between items-center">
                        <div>
                            <CardTitle>Event &amp; Tournament Control</CardTitle>
                            <CardDescription>Create, schedule, and manage all sporting events.</CardDescription>
                        </div>
                        <Button>
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Create Event
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                     <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Event</TableHead>
                                <TableHead>Sport</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {events.map(event => (
                                <TableRow key={event.id}>
                                    <TableCell>
                                        <p className="font-medium">{event.title}</p>
                                        <p className="text-sm text-muted-foreground">{event.location}</p>
                                    </TableCell>
                                    <TableCell>{event.sport}</TableCell>
                                    <TableCell><Badge variant="outline">{event.type}</Badge></TableCell>
                                    <TableCell>{format(event.date, 'PPP')}</TableCell>
                                    <TableCell className="text-right">
                                         <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuLabel>Event Actions</DropdownMenuLabel>
                                                <DropdownMenuItem><Users2 className="mr-2 h-4 w-4"/>View Participants</DropdownMenuItem>
                                                <DropdownMenuItem><Edit className="mr-2 h-4 w-4"/>Edit Event</DropdownMenuItem>
                                                <DropdownMenuSeparator />
                                                <DropdownMenuItem className="text-red-600" onSelect={() => handleDeleteEvent(event.id)}>
                                                    <Trash2 className="mr-2 h-4 w-4"/>
                                                    Delete Event
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                     </Table>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="content" className="mt-4">
             <Card>
                <CardHeader>
                    <CardTitle>Content Moderation Queue</CardTitle>
                    <CardDescription>Review reported posts, comments, and other user-generated content.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {reports.length > 0 ? (
                        reports.map(report => (
                            <Card key={report.id} className="bg-muted/30">
                                <CardHeader className="pb-4">
                                     <div className="flex items-center gap-3">
                                        <Avatar>
                                            <AvatarImage src={report.postedBy.avatarUrl} alt={report.postedBy.name} data-ai-hint="user avatar small" />
                                            <AvatarFallback>{report.postedBy.name.slice(0,2)}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <p className="font-semibold">{report.postedBy.name}</p>
                                            <p className="text-xs text-muted-foreground">Reported by: {report.reportedBy}</p>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm border-l-4 border-destructive pl-4 py-2 bg-background rounded-r-md">
                                        "{report.content}"
                                    </p>
                                    {report.imageUrl && (
                                        <div className="mt-4 relative aspect-video max-w-sm">
                                            <Image src={report.imageUrl} alt="Reported content" fill className="rounded-md object-cover" />
                                        </div>
                                    )}
                                </CardContent>
                                <CardFooter className="flex justify-between items-center">
                                    <Badge variant="destructive">{report.reason}</Badge>
                                    <div className="flex gap-2">
                                        <Button size="sm" variant="outline" className="text-green-600 hover:border-green-600 hover:bg-green-50" onClick={() => handleModerationAction(report.id, 'approved')}>
                                            <ThumbsUp className="mr-2 h-4 w-4" /> Approve
                                        </Button>
                                         <Button size="sm" variant="destructive" onClick={() => handleModerationAction(report.id, 'rejected')}>
                                            <ThumbsDown className="mr-2 h-4 w-4" /> Reject
                                        </Button>
                                    </div>
                                </CardFooter>
                            </Card>
                        ))
                    ) : (
                         <div className="text-center text-muted-foreground py-12">
                            <FileText className="mx-auto h-12 w-12" />
                            <p className="mt-4 font-semibold">The moderation queue is empty.</p>
                            <p className="text-sm">No new content has been reported.</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="monetization" className="mt-4 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Revenue Overview</CardTitle>
                    <CardDescription>A snapshot of your platform's financial performance.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <StatCard title="Monthly Recurring Revenue" value="$1,245" icon={TrendingUp} />
                    <StatCard title="Total Revenue (All Time)" value="$15,820" icon={DollarSign} />
                    <StatCard title="New Subscriptions (Month)" value="+42" icon={UserPlus} />
                    <StatCard title="Marketplace Sales (Month)" value="$2,150" icon={ShoppingCart} />
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Subscription Plan Management</CardTitle>
                    <CardDescription>Manage pricing and features for your subscription tiers.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-6 md:grid-cols-2">
                    <Card className="bg-muted/30">
                        <CardHeader>
                            <CardTitle className="font-headline text-lg">Premium Athlete</CardTitle>
                            <CardDescription className="text-2xl font-bold text-primary">$10 <span className="text-sm font-normal text-muted-foreground">/ month</span></CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                            <p className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> Advanced Profile Analytics</p>
                            <p className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> Priority in Scout Searches</p>
                            <p className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> AI Summary Generation</p>
                        </CardContent>
                        <CardFooter className="justify-between">
                            <Badge>256 Subscribers</Badge>
                            <Button variant="outline" size="sm">Edit Plan</Button>
                        </CardFooter>
                    </Card>
                     <Card className="bg-muted/30">
                        <CardHeader>
                            <CardTitle className="font-headline text-lg">Scout Pro</CardTitle>
                            <CardDescription className="text-2xl font-bold text-primary">$49 <span className="text-sm font-normal text-muted-foreground">/ month</span></CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                            <p className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> Unlimited Athlete Searches</p>
                            <p className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> Direct Athlete Contact</p>
                            <p className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> Access to Performance Heatmaps</p>
                        </CardContent>
                         <CardFooter className="justify-between">
                            <Badge>88 Subscribers</Badge>
                            <Button variant="outline" size="sm">Edit Plan</Button>
                        </CardFooter>
                    </Card>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>Recent Transactions</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>User</TableHead>
                                <TableHead>Plan</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead>Date</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            <TableRow>
                                <TableCell>kenji.t@example.com</TableCell>
                                <TableCell>Premium Athlete</TableCell>
                                <TableCell>$10.00</TableCell>
                                <TableCell>{format(new Date(), 'PPP')}</TableCell>
                            </TableRow>
                             <TableRow>
                                <TableCell>scout.agency@example.com</TableCell>
                                <TableCell>Scout Pro</TableCell>
                                <TableCell>$49.00</TableCell>
                                <TableCell>{format(new Date(new Date().setDate(new Date().getDate() - 1)), 'PPP')}</TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
            
            <Card>
                <CardHeader>
                    <CardTitle>Recruitment Conversion Funnel</CardTitle>
                    <CardDescription>Tracking scout activity from discovery to signing.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                    <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                        <div className="flex items-center gap-3">
                            <div className="bg-primary/20 text-primary p-2 rounded-md"><Eye /></div>
                            <div>
                                <p className="font-semibold">Scout Profile Views</p>
                                <p className="text-sm text-muted-foreground">1,204 views this month</p>
                            </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    </div>
                     <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                        <div className="flex items-center gap-3">
                            <div className="bg-primary/20 text-primary p-2 rounded-md"><UserPlus /></div>
                            <div>
                                <p className="font-semibold">Athletes Contacted</p>
                                <p className="text-sm text-muted-foreground">152 athletes contacted</p>
                            </div>
                        </div>
                         <div className="text-right">
                            <p className="font-bold text-primary">12.6%</p>
                            <p className="text-xs text-muted-foreground">Conversion</p>
                         </div>
                    </div>
                     <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                        <div className="flex items-center gap-3">
                            <div className="bg-primary/20 text-primary p-2 rounded-md"><CreditCard /></div>
                            <div>
                                <p className="font-semibold">Contracts Signed</p>
                                <p className="text-sm text-muted-foreground">18 athletes signed</p>
                            </div>
                        </div>
                          <div className="text-right">
                            <p className="font-bold text-primary">11.8%</p>
                            <p className="text-xs text-muted-foreground">Conversion</p>
                         </div>
                    </div>
                </CardContent>
            </Card>

        </TabsContent>
      </Tabs>
    </div>
  );
}

    