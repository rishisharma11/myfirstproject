"use client";

import React, { useState, useMemo } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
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
  Shield,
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
} from 'lucide-react';
import type { UserRole } from '@/types';

type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  role: UserRole;
  status: 'Active' | 'Suspended' | 'Pending';
  lastLogin: Date;
};

const mockUsers: User[] = [
  { id: 'usr_01', name: 'Rishi Sharma', email: 'rishi.s@example.com', avatarUrl: 'https://placehold.co/100x100.png?a=user', role: 'Athlete', status: 'Active', lastLogin: new Date(2024, 7, 14) },
  { id: 'usr_02', name: 'Alex Johnson', email: 'alex.j@example.com', avatarUrl: 'https://placehold.co/100x100.png?a=1', role: 'Athlete', status: 'Active', lastLogin: new Date(2024, 7, 12) },
  { id: 'usr_03', name: 'Maria Rodriguez', email: 'maria.r@example.com', avatarUrl: 'https://placehold.co/100x100.png?a=2', role: 'Athlete', status: 'Active', lastLogin: new Date(2024, 7, 15) },
  { id: 'usr_04', name: 'Coach John Smith', email: 'john.s@example.com', avatarUrl: 'https://placehold.co/100x100.png?c=1', role: 'Coach / Trainer', status: 'Active', lastLogin: new Date(2024, 7, 13) },
  { id: 'usr_05', name: 'ProScout Agency', email: 'contact@proscout.com', avatarUrl: 'https://placehold.co/100x100.png?b=1', role: 'Scout / Agent', status: 'Pending', lastLogin: new Date(2024, 6, 30) },
  { id: 'usr_06', name: 'Jane Doe', email: 'jane.d@example.com', avatarUrl: 'https://placehold.co/100x100.png?u=6', role: 'Fan', status: 'Suspended', lastLogin: new Date(2024, 5, 20) },
];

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

const statusStyles = {
    Active: 'bg-green-100 text-green-800 border-green-200',
    Suspended: 'bg-red-100 text-red-800 border-red-200',
    Pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
};


export default function AdminDashboardPage() {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredUsers = useMemo(() => {
        const lowercasedTerm = searchTerm.toLowerCase();
        return mockUsers.filter(user =>
            user.name.toLowerCase().includes(lowercasedTerm) ||
            user.email.toLowerCase().includes(lowercasedTerm) ||
            user.role.toLowerCase().includes(lowercasedTerm)
        );
    }, [searchTerm]);

  return (
    <div className="space-y-8">
      <section>
        <h1 className="font-headline text-4xl font-bold mb-2 text-primary flex items-center">
          <Shield className="w-10 h-10 mr-3" />
          Admin Dashboard
        </h1>
        <p className="text-muted-foreground mb-6">Welcome, Admin. Manage users, content, and system settings.</p>
      </section>

      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <StatCard title="Total Users" value="1,254" icon={Users} />
        <StatCard title="New Sign-ups (30d)" value="+152" icon={UserPlus} />
        <StatCard title="Active Sessions" value="289" icon={Activity} />
      </section>

      <Tabs defaultValue="users">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="users">
            <Users className="mr-2" /> User Management
          </TabsTrigger>
          <TabsTrigger value="content">
            <FileText className="mr-2" /> Content Moderation
          </TabsTrigger>
          <TabsTrigger value="settings">
            <Settings className="mr-2" /> System Settings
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
                                                <DropdownMenuItem className="text-yellow-600"><Ban className="mr-2 h-4 w-4"/>Suspend User</DropdownMenuItem>
                                                <DropdownMenuItem className="text-red-600"><Trash2 className="mr-2 h-4 w-4"/>Delete User</DropdownMenuItem>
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
                    <CardTitle>Content Moderation</CardTitle>
                    <CardDescription>Review reported posts, comments, and other user-generated content.</CardDescription>
                </CardHeader>
                <CardContent className="text-center text-muted-foreground py-12">
                    <FileText className="mx-auto h-12 w-12" />
                    <p className="mt-4">Content moderation queue is empty.</p>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="settings" className="mt-4">
             <Card>
                <CardHeader>
                    <CardTitle>System Settings</CardTitle>
                    <CardDescription>Manage global application settings and features.</CardDescription>
                </CardHeader>
                <CardContent className="text-center text-muted-foreground py-12">
                     <Settings className="mx-auto h-12 w-12" />
                    <p className="mt-4">System settings will be available here.</p>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}