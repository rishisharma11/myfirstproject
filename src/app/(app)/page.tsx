import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { Users, Briefcase, HeartPulse, Store, ClipboardList, Network, Handshake, Trophy, CalendarDays, Newspaper, GraduationCap, LayoutGrid } from "lucide-react";

export default function DashboardPage() {
  const coreFeatures = [
    {
      icon: Users,
      title: "Athlete Profiles",
      description: "Explore detailed athlete portfolios.",
      href: "/athletes",
      linkText: "Discover Athletes",
    },
    {
      icon: Network,
      title: "Coach & Mentor Network",
      description: "Connect with professional coaches.",
      href: "/network",
      linkText: "Find a Coach",
    },
    {
      icon: HeartPulse,
      title: "Fitness & Health",
      description: "Log and monitor your daily activities.",
      href: "/fitness-tracking",
      linkText: "Track Fitness",
    },
    {
      icon: Briefcase,
      title: "Recruitment Opportunities",
      description: "Find and apply to recruitment opportunities.",
      href: "/recruitment",
      linkText: "View Opportunities",
    },
    {
      icon: GraduationCap,
      title: "Scholarships",
      description: "Find athletic and academic scholarships.",
      href: "/scholarships",
      linkText: "Find Scholarships",
    },
     {
      icon: ClipboardList,
      title: "Trials & Academies",
      description: "Find and apply for sports trials and academy entries.",
      href: "/trials",
      linkText: "View Opportunities",
    },
    {
       icon: LayoutGrid,
      title: "Tactical Analysis",
      description: "Visualize and analyze team tactics.",
      href: "/tactics",
      linkText: "Analyze Tactics",
    },
    {
      icon: Handshake,
      title: "Sponsorships",
      description: "Connect with brands for deals.",
      href: "/sponsorships",
      linkText: "Find Sponsors",
    },
     {
      icon: Trophy,
      title: "Events & Challenges",
      description: "Compete in online events.",
      href: "/events",
      linkText: "Join Events",
    },
    {
      icon: Newspaper,
      title: "Community Newsfeed",
      description: "Share achievements and connect.",
      href: "/newsfeed",
      linkText: "Go to Feed",
    },
    {
      icon: Store,
      title: "Marketplace",
      description: "Shop for apparel and equipment.",
      href: "/store",
      linkText: "Go to Store",
    },
     {
      icon: CalendarDays,
      title: "My Schedule",
      description: "Manage your personal events.",
      href: "/schedule",
      linkText: "View Schedule",
    },
  ];

  return (
    <div className="space-y-8">
      <section className="relative p-8 md:p-16 rounded-lg shadow-lg text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30 z-10" />
        <Image
          src="https://storage.googleapis.com/aichat-user-images-prod/5092cf08-727e-409c-9c98-4b711718f0a0"
          alt="Sports collage background with athlete silhouettes"
          fill={true}
          style={{objectFit: 'cover'}}
          className="absolute inset-0 z-0"
          data-ai-hint="athlete montage"
          priority
        />
        <div className="relative z-20">
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-white mb-4">
            Welcome to SpotIn Athlete Hub!
          </h1>
          <p className="text-lg text-neutral-200 max-w-2xl mx-auto mb-6">
            Your all-in-one ecosystem for sports management, performance tracking, and professional growth.
          </p>
          <div className="space-x-4">
            <Button size="lg" asChild>
              <Link href="/athletes">Discover Athletes</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-white text-white hover:bg-white hover:text-primary">
              <Link href="/profile">View My Profile</Link>
            </Button>
          </div>
        </div>
      </section>

      <section>
        <h2 className="font-headline text-3xl font-semibold mb-6 text-foreground">Explore the Ecosystem</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreFeatures.map((feature) => (
            <Card key={feature.title} className="hover:shadow-xl transition-shadow duration-300 flex flex-col">
              <CardHeader>
                <CardTitle className="font-headline flex items-center gap-3 text-xl">
                  <feature.icon className="w-6 h-6 text-accent" />
                  {feature.title}
                </CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
              <CardContent className="mt-auto">
                <Button asChild variant="link" className="p-0 text-primary">
                  <Link href={feature.href}>{feature.linkText}</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
