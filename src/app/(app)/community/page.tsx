
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from 'next/link';
import { Network, MessageSquare, Users, Sparkles, ArrowRight } from "lucide-react";

const communityFeatures = [
    {
        icon: Network,
        title: "Mentor Matching",
        description: "Connect with senior athletes and retired professionals in your sport. Get guidance, share experiences, and build valuable relationships to help shape your career.",
        href: "/network",
        cta: "Find a Mentor",
    },
    {
        icon: MessageSquare,
        title: "Q&A Forums & AMAs",
        description: "Participate in discussions, ask questions, and learn from the best. Join live 'Ask Me Anything' (AMA) sessions with professional athletes and industry experts.",
        href: "#", // Placeholder for future implementation
        cta: "Join Discussion",
    },
    {
        icon: Users,
        title: "Athlete Clubs & Groups",
        description: "Join or create groups based on your sport, region, college, or training academy. Share updates, organize events, and connect with your local community.",
        href: "#", // Placeholder for future implementation
        cta: "Explore Groups",
    },
]


export default function CommunityHubPage() {
  return (
    <div className="space-y-12">
      <section className="text-center">
        <Sparkles className="w-16 h-16 text-primary mx-auto mb-4" />
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">
          Community & Engagement Hub
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          Connect, learn, and grow with fellow athletes, mentors, and experts from around the world.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {communityFeatures.map((feature) => (
             <Card key={feature.title} className="flex flex-col hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                    <div className="flex justify-center mb-4">
                        <div className="p-4 bg-primary/10 rounded-full">
                            <feature.icon className="w-8 h-8 text-primary" />
                        </div>
                    </div>
                    <CardTitle className="font-headline text-2xl text-center">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                    <p className="text-muted-foreground text-center">{feature.description}</p>
                </CardContent>
                <CardContent>
                    <Button asChild className="w-full">
                        <Link href={feature.href}>
                            {feature.cta} <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </CardContent>
            </Card>
        ))}
      </section>

       <section className="text-center py-12">
        <h2 className="font-headline text-3xl font-bold">Ready to Get Involved?</h2>
        <p className="mt-3 text-muted-foreground">Your community is waiting for you.</p>
        <Button asChild size="lg" className="mt-6">
          <Link href="/profile">Update Your Profile to Connect</Link>
        </Button>
      </section>
    </div>
  );
}
