
"use client";

import Image from 'next/image';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { 
  Users, Briefcase, HeartPulse, Store, Network, Handshake, Trophy, Newspaper, 
  GraduationCap, LayoutGrid, ArrowRight, Compass, MapPin, Search
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useState } from 'react';

const features = [
  {
    icon: Users,
    title: "Dynamic Athlete Profiles",
    description: "Create and manage a comprehensive portfolio that showcases your skills, stats, achievements, and career history. Make a lasting impression on scouts and coaches.",
    imageUrl: "https://storage.googleapis.com/aichat-user-images-prod/1865f17a-8531-4a57-b08e-5b161b5c4046",
    aiHint: "athlete profile showcase"
  },
  {
    icon: Briefcase,
    title: "Recruitment & Opportunities",
    description: "Discover a world of opportunities, from professional contracts and trials to academic scholarships. Our platform connects you with the right people at the right time.",
    imageUrl: "https://placehold.co/600x400.png",
    aiHint: "contract signing"
  },
  {
    icon: HeartPulse,
    title: "Advanced Fitness Tracking",
    description: "Log every workout, monitor your physical condition with detailed stats, and visualize your progress with our advanced heatmaps and performance analysis charts.",
    imageUrl: "https://placehold.co/600x400.png",
    aiHint: "fitness tracker dashboard"
  },
  {
    icon: LayoutGrid,
    title: "In-Depth Tactical Analysis",
    description: "Dive deep into match analytics. Visualize team formations, player movements, and key performance indicators to understand game strategy like never before.",
    imageUrl: "https://placehold.co/600x400.png",
    aiHint: "soccer tactics board"
  },
  {
    icon: Network,
    title: "Professional Network",
    description: "Connect with a global network of coaches, mentors, agents, and fellow athletes. Build the relationships that will propel your career forward.",
    imageUrl: "https://placehold.co/600x400.png",
    aiHint: "professional handshake"
  },
  {
    icon: Store,
    title: "Exclusive Marketplace",
    description: "Shop for top-quality gear, apparel, and equipment curated for professional athletes. Get everything you need to perform at your best.",
    imageUrl: "https://placehold.co/600x400.png",
    aiHint: "sports equipment"
  },
   {
    icon: MapPin,
    title: "Venue Discovery",
    description: "Locate and book turfs, stadiums, and other sports centers near you with our integrated map. Find the perfect place to train and compete without leaving the app.",
    isMap: true, // Flag to render map instead of image
  }
];

const VenueDiscoverySection = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [mapUrl, setMapUrl] = useState('https://www.google.com/maps/embed/v1/place?key=dummy&q=sports+venues+in+San+Francisco');

  const handleSearch = () => {
    if (searchQuery) {
      const encodedQuery = encodeURIComponent(`sports venues in ${searchQuery}`);
      setMapUrl(`https://www.google.com/maps/embed/v1/place?key=dummy&q=${encodedQuery}`);
    }
  };

  return (
      <Card className="overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
          <div className="grid grid-cols-1 md:grid-cols-2 items-center">
              <div className="p-8 md:p-12 space-y-4">
                  <MapPin className="w-12 h-12 text-accent mb-3" />
                  <h2 className="font-headline text-3xl font-bold text-foreground">Venue Discovery</h2>
                  <p className="text-base text-muted-foreground leading-relaxed">
                      Locate and book turfs, stadiums, and other sports centers near you with our integrated map. Find the perfect place to train and compete without leaving the app.
                  </p>
                  <div className="flex w-full max-w-sm items-center space-x-2 pt-2">
                      <Input
                          type="text"
                          placeholder="Enter a city or address"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                      />
                      <Button onClick={handleSearch}>
                          <Search className="w-4 h-4 mr-2" />
                          Find
                      </Button>
                  </div>
              </div>
              <div className="h-80 md:h-full w-full relative bg-muted">
                  <iframe
                      src={mapUrl}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen={true}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Sports Venues Map"
                  ></iframe>
              </div>
          </div>
      </Card>
  );
};


export default function OverviewPage() {
  return (
    <div className="space-y-12">
      <section 
        className="relative text-center py-20 px-6 rounded-xl overflow-hidden" 
        style={{
          backgroundImage: "url('https://storage.googleapis.com/aichat-user-images-prod/48a21191-ffaa-4d87-8d07-28d447a06fd7')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/60 z-0" />
        <div className="relative z-10">
          <Compass className="w-16 h-16 text-primary mx-auto mb-4" />
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-white">
            SpotIn: Your Ultimate Athlete Hub
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-200">
            Unlock your potential with our all-in-one platform for career management, performance tracking, and professional networking. SpotIn is designed to give you the edge.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/athletes">
              Start Discovering <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      <section className="space-y-16">
        {features.map((feature, index) => (
          feature.isMap ? <VenueDiscoverySection key={feature.title} /> : (
            <Card key={feature.title} className="overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <div className={`grid grid-cols-1 md:grid-cols-2 items-center`}>
                <div className={`p-8 md:p-12 space-y-4 ${index % 2 === 1 ? 'md:order-last' : ''}`}>
                  <feature.icon className="w-12 h-12 text-accent mb-3" />
                  <h2 className="font-headline text-3xl font-bold text-foreground">{feature.title}</h2>
                  <p className="text-base text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
                <div className="h-80 md:h-full w-full relative bg-muted">
                  <Image
                    src={feature.imageUrl!}
                    alt={feature.title}
                    fill
                    className="object-cover"
                    data-ai-hint={feature.aiHint}
                  />
                </div>
              </div>
            </Card>
          )
        ))}
      </section>

      <section className="text-center py-12">
        <h2 className="font-headline text-3xl font-bold">Ready to Elevate Your Game?</h2>
        <p className="mt-3 text-muted-foreground">Join the SpotIn community and take control of your athletic career today.</p>
        <Button asChild size="lg" className="mt-6">
          <Link href="/profile">Get Started</Link>
        </Button>
      </section>
    </div>
  );
}
