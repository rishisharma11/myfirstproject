"use client";

import { Link as LinkIcon, UserCheck, UserX, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";

interface ConnectionRequest {
  id: string;
  user: {
    name: string;
    avatarUrl: string;
    handle: string;
  };
}

const mockRequests: ConnectionRequest[] = [
  { id: 'req1', user: { name: 'Kenji Tanaka', avatarUrl: 'https://placehold.co/100x100.png?a=3', handle: 'kenji_swim' } },
  { id: 'req2', user: { name: 'Aisha Khan', avatarUrl: 'https://placehold.co/100x100.png?a=6', handle: 'aisha_cricket' } },
];

const mockInitialConnections = 78;

export function Connections() {
  const { toast } = useToast();
  const [requests, setRequests] = useState(mockRequests);
  const [connectionCount, setConnectionCount] = useState(mockInitialConnections);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleResponse = (requestId: string, accepted: boolean) => {
    const request = requests.find(r => r.id === requestId);
    if (!request) return;

    setRequests(prev => prev.filter(r => r.id !== requestId));
    if (accepted) {
      setConnectionCount(prev => prev + 1);
    }
    toast({
      title: `Request ${accepted ? 'Accepted' : 'Declined'}`,
      description: `You have ${accepted ? 'connected with' : 'declined the request from'} ${request.user.name}.`,
    });
  };

  if (!isClient) {
    return (
      <div className="flex items-center">
        <div className="hidden md:flex items-center gap-1.5 mr-2">
          <Users className="w-5 h-5 text-muted-foreground" />
        </div>
        <Button variant="ghost" className="relative h-10 w-10 rounded-full" disabled>
          <LinkIcon className="h-5 w-5" />
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center">
      <div className="hidden md:flex items-center gap-1.5 mr-2">
        <Users className="w-5 h-5 text-muted-foreground" />
        <span className="font-semibold text-sm">{connectionCount}</span>
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="relative h-10 w-10 rounded-full">
            <LinkIcon className="h-5 w-5" />
            {requests.length > 0 && (
              <Badge variant="destructive" className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full p-0 text-xs">
                {requests.length}
              </Badge>
            )}
            <span className="sr-only">View connection requests</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-80" align="end" forceMount>
          <DropdownMenuLabel className="font-normal">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium leading-none">Connection Requests</p>
              {requests.length > 0 && <Badge variant="secondary">{requests.length} pending</Badge>}
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            {requests.length > 0 ? (
              requests.map((req) => (
                <DropdownMenuItem key={req.id} className="p-2 focus:bg-accent cursor-default" onSelect={(e) => e.preventDefault()}>
                  <div className="flex items-center gap-3 w-full">
                    <Avatar>
                        <AvatarImage src={req.user.avatarUrl} alt={req.user.name} data-ai-hint="user avatar" />
                        <AvatarFallback>{req.user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-semibold text-sm">{req.user.name}</p>
                      <p className="text-xs text-muted-foreground">@{req.user.handle}</p>
                    </div>
                    <div className="flex gap-1">
                      <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleResponse(req.id, true)}>
                        <UserCheck className="h-4 w-4" />
                      </Button>
                        <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleResponse(req.id, false)}>
                        <UserX className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </DropdownMenuItem>
              ))
            ) : (
              <div className="p-4 text-center text-sm text-muted-foreground">
                <p>No pending requests.</p>
              </div>
            )}
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="focus:bg-transparent cursor-default">
              <div className="flex items-center w-full">
                  <Users className="h-4 w-4 mr-2" />
                  <span className="text-sm text-muted-foreground">Total Connections</span>
                  <span className="ml-auto text-sm font-semibold">{connectionCount}</span>
              </div>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
