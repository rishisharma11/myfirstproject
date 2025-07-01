
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Users, Newspaper, CalendarDays, Target, BarChart3, Briefcase, HeartPulse, Store, ClipboardList } from "lucide-react";
import Image from "next/image";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <section className="bg-card p-8 rounded-lg shadow-lg text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4">
          Welcome to SpotIn Athlete Hub!
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
          Your all-in-one platform for sports management, performance tracking, and recruitment. Unleash your potential and connect with opportunities.
        </p>
        <div className="space-x-4">
          <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href="/athletes">Discover Athletes</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/recruitment">Recruitment Tools</Link>
          </Button>
        </div>
      </section>

      <section>
        <h2 className="font-headline text-3xl font-semibold mb-6 text-foreground">Quick Access</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="hover:shadow-xl transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline text-xl">
                <Users className="w-6 h-6 text-accent" />
                Athlete Profiles
              </CardTitle>
              <CardDescription>Manage and explore athlete profiles.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="link" className="p-0 text-primary">
                <Link href="/athletes">Go to Athletes</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-xl transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline text-xl">
                <Newspaper className="w-6 h-6 text-accent" />
                Sports Newsfeed
              </CardTitle>
              <CardDescription>Stay updated with the latest sports news.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="link" className="p-0 text-primary">
                <Link href="/newsfeed">View Newsfeed</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-xl transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline text-xl">
                <CalendarDays className="w-6 h-6 text-accent" />
                Scheduling
              </CardTitle>
              <CardDescription>Manage your events and reminders.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="link" className="p-0 text-primary">
                <Link href="/schedule">Open Schedule</Link>
              </Button>
            </CardContent>
          </Card>

           <Card className="hover:shadow-xl transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline text-xl">
                <HeartPulse className="w-6 h-6 text-accent" />
                Fitness Tracking
              </CardTitle>
              <CardDescription>Log and monitor your daily activities.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="link" className="p-0 text-primary">
                <Link href="/fitness-tracking">Go to Fitness</Link>
              </Button>
            </CardContent>
          </Card>

           <Card className="hover:shadow-xl transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline text-xl">
                <Store className="w-6 h-6 text-accent" />
                Sports Store
              </CardTitle>
              <CardDescription>Shop for apparel and equipment.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="link" className="p-0 text-primary">
                <Link href="/store">Go to Store</Link>
              </Button>
            </CardContent>
          </Card>

           <Card className="hover:shadow-xl transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline text-xl">
                <ClipboardList className="w-6 h-6 text-accent" />
                Upcoming Trials
              </CardTitle>
              <CardDescription>Find and apply for sports trials worldwide.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="link" className="p-0 text-primary">
                <Link href="/trials">View Trials</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <Card className="hover:shadow-xl transition-shadow duration-300">
          <CardHeader>
            <CardTitle className="font-headline text-2xl text-primary">Athlete Spotlight</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Image 
              src="https://placehold.co/600x400.png" 
              alt="Athlete performing" 
              width={600} 
              height={400} 
              className="rounded-lg object-cover"
              data-ai-hint="athlete action" 
            />
            <p className="text-muted-foreground">Discover exceptional talent and track their progress. Our platform highlights rising stars and seasoned professionals alike.</p>
            <Button asChild>
              <Link href="/athletes/1">View Featured Profile</Link>
            </Button>
          </CardContent>
        </Card>
         <Card className="hover:shadow-xl transition-shadow duration-300">
          <CardHeader>
            <CardTitle className="font-headline text-2xl text-primary flex items-center gap-2">
              <Briefcase className="w-7 h-7" />
              AI-Powered Recruitment
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">Leverage our smart matchmaking tools to find the perfect fit for your team or discover opportunities tailored to your skills.</p>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              <li>Assess athlete fit with GenAI.</li>
              <li>Match athletes to opportunities.</li>
              <li>Streamline your recruitment process.</li>
            </ul>
            <Button asChild variant="secondary">
              <Link href="/recruitment">Explore Recruitment Tools</Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
