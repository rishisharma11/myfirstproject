
"use client";

import type { Coach } from "@/types";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin, UserPlus, Loader2 } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { generateConnectionRequest } from "@/ai/flows/generate-connection-request";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";

function CoachRating({ rating, reviewCount }: { rating: number; reviewCount: number }) {
  return (
    <div className="flex items-center gap-1.5 pt-3 border-t">
      <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
      <div>
        <span className="font-semibold text-foreground">{rating.toFixed(1)}</span>
        <span className="text-sm text-muted-foreground">/5</span>
      </div>
      <span className="text-sm text-muted-foreground ml-2">({reviewCount} reviews)</span>
    </div>
  );
}

export function CoachCard({ coach }: { coach: Coach }) {
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isLoadingMessage, setIsLoadingMessage] = useState(false);
  const [connectionMessage, setConnectionMessage] = useState("");

  const handleGenerateMessage = async () => {
    if (connectionMessage && !isLoadingMessage) return;
    setIsLoadingMessage(true);
    try {
      const result = await generateConnectionRequest({ userName: coach.name.split(' ')[0] });
      setConnectionMessage(result.message);
    } catch (error) {
      console.error("Error generating connection message:", error);
      toast({
        variant: "destructive",
        title: "AI Error",
        description: "Could not generate connection message.",
      });
      setConnectionMessage(`Hi ${coach.name}, I came across your profile on SpotIn and would love to connect to discuss potential coaching opportunities.`);
    } finally {
      setIsLoadingMessage(false);
    }
  };
  
  const handleSendRequest = () => {
    toast({
      title: "Connection Request Sent!",
      description: `Your request to connect with ${coach.name} has been sent.`,
    });
    setIsDialogOpen(false);
    setConnectionMessage("");
  };

  const handleOpenChange = (open: boolean) => {
    setIsDialogOpen(open);
    if (open) {
      handleGenerateMessage();
    } else {
      setConnectionMessage("");
    }
  }


  return (
    <Dialog open={isDialogOpen} onOpenChange={handleOpenChange}>
      <Card className="flex flex-col h-full overflow-hidden hover:shadow-xl transition-shadow duration-300 rounded-lg">
        <CardHeader className="p-4 flex-row gap-4 items-center">
          <Image
            src={coach.imageUrl}
            alt={`${coach.name} profile picture`}
            width={80}
            height={80}
            className="object-cover rounded-full aspect-square"
            data-ai-hint="coach portrait"
          />
          <div className="flex-1">
            <CardTitle className="font-headline text-xl mb-1 truncate">{coach.name}</CardTitle>
            <Badge variant="secondary">{coach.sport}</Badge>
          </div>
        </CardHeader>
        <CardContent className="p-4 pt-0 flex-grow text-sm space-y-3">
          <p className="text-muted-foreground line-clamp-3">{coach.bio}</p>
          <div className="flex flex-wrap gap-1">
            {coach.specialization.map(spec => (
              <Badge key={spec} variant="outline">{spec}</Badge>
            ))}
          </div>
           <p className="flex items-center text-muted-foreground !mt-2">
            <MapPin className="w-4 h-4 mr-1.5" />
            {coach.location}
          </p>
        </CardContent>
        <CardFooter className="p-4 border-t flex flex-col items-start gap-4">
          <CoachRating rating={coach.rating} reviewCount={coach.reviewCount} />
          <DialogTrigger asChild>
            <Button size="sm" className="w-full">
              <UserPlus className="mr-2 h-4 w-4" />
              Connect
            </Button>
          </DialogTrigger>
        </CardFooter>
      </Card>

       <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Connect with {coach.name}</DialogTitle>
          <DialogDescription>
            A personalized message has been generated for you. Feel free to edit it before sending.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          {isLoadingMessage ? (
            <div className="flex items-center justify-center h-24">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
              <p className="ml-4 text-muted-foreground">Generating message...</p>
            </div>
          ) : (
            <Textarea
              value={connectionMessage}
              onChange={(e) => setConnectionMessage(e.target.value)}
              rows={5}
              placeholder="Write your connection request..."
            />
          )}
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="secondary">
              Cancel
            </Button>
          </DialogClose>
          <Button type="button" onClick={handleSendRequest} disabled={isLoadingMessage || !connectionMessage}>
            Send Request
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
