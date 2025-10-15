"use client";

import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockAthletes } from '@/lib/mock-data';
import type { Athlete } from '@/types';
import { UserPlus, ArrowRight } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// Get a few athletes to suggest, excluding the main user
const suggestedUsers = mockAthletes.filter(a => a.id !== 'user-01').slice(0, 3);

export function SuggestedConnections() {
    const { toast } = useToast();

    const handleConnect = (name: string) => {
        toast({
            title: "Connection Request Sent",
            description: `Your request to connect with ${name} has been sent.`,
        });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-xl">Who to Follow</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {suggestedUsers.map((user: Athlete) => (
                    <div key={user.id} className="flex items-center gap-3">
                        <Avatar>
                            <AvatarImage src={user.profilePictureUrl} alt={user.name} />
                            <AvatarFallback>{user.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                            <Link href={`/athletes/${user.id}`} className="font-semibold hover:underline">{user.name}</Link>
                            <p className="text-sm text-muted-foreground">{user.sport}</p>
                        </div>
                        <Button size="sm" variant="outline" onClick={() => handleConnect(user.name)}>
                            <UserPlus className="h-4 w-4" />
                        </Button>
                    </div>
                ))}
                <Button asChild variant="link" className="w-full p-0">
                    <Link href="/athletes">
                        See more <ArrowRight className="h-4 w-4 ml-2" />
                    </Link>
                </Button>
            </CardContent>
        </Card>
    );
}
