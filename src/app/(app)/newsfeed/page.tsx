import { NewsCard } from "@/components/newsfeed/news-card";
import type { NewsItem } from "@/types";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

// Mock data for news items
const mockNewsItems: NewsItem[] = [
  { id: "1", title: "Team Phoenix Wins Championship in Thrilling Final", imageUrl: "https://placehold.co/400x225.png?n=1", snippet: "Team Phoenix clinched the national championship title after a nail-biting final match that went into overtime...", source: "Sports Illustrated", date: "2024-07-28", url: "#", aiHint: "team celebration" },
  { id: "2", title: "Rising Star Athlete Signs Major Endorsement Deal", imageUrl: "https://placehold.co/400x225.png?n=2", snippet: "The 19-year-old soccer prodigy, Jamie Lee, has signed a multi-million dollar endorsement deal with a global sports brand...", source: "ESPN", date: "2024-07-27", url: "#", aiHint: "athlete signing" },
  { id: "3", title: "New Training Techniques Revolutionizing Performance", imageUrl: "https://placehold.co/400x225.png?n=3", snippet: "Coaches and sports scientists are exploring innovative training methods that promise to enhance athlete performance and reduce injury risks...", source: "Athlete's Journal", date: "2024-07-26", url: "#", aiHint: "training action" },
  { id: "4", title: "Upcoming World Games: What to Expect", imageUrl: "https://placehold.co/400x225.png?n=4", snippet: "A preview of the upcoming World Games, highlighting key athletes and events to watch out for in this prestigious international competition.", source: "Global Sports Network", date: "2024-07-25", url: "#", aiHint: "stadium lights" },
];

export default function NewsfeedPage() {
  // In a real app, you'd fetch news items and implement search/filter logic
  return (
    <div className="space-y-8">
      <section>
        <h1 className="font-headline text-4xl font-bold mb-2 text-primary">Sports Newsfeed</h1>
        <p className="text-muted-foreground mb-6">Stay updated with the latest happenings in the sports world.</p>
        <div className="relative mb-6 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search news..."
            className="pl-10"
            // Add onChange for search functionality
          />
        </div>
      </section>

      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockNewsItems.map(item => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
