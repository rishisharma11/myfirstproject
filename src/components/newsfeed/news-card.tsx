import type { NewsItem } from "@/types";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, CalendarIcon } from "lucide-react";

interface NewsCardProps {
  item: NewsItem;
}

export function NewsCard({ item }: NewsCardProps) {
  return (
    <Card className="flex flex-col h-full overflow-hidden hover:shadow-xl transition-shadow duration-300 rounded-lg">
      <CardHeader className="p-0">
        {item.imageUrl && (
          <Image
            src={item.imageUrl}
            alt={item.title}
            width={400}
            height={225}
            className="object-cover w-full h-48"
            data-ai-hint={item.aiHint || "news illustration"}
          />
        )}
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="font-headline text-lg mb-2 leading-tight hover:text-primary transition-colors">
          <Link href={item.url} target="_blank" rel="noopener noreferrer">
            {item.title}
          </Link>
        </CardTitle>
        <CardDescription className="text-sm text-muted-foreground line-clamp-3">{item.snippet}</CardDescription>
      </CardContent>
      <CardFooter className="p-4 border-t flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
        <div className="text-xs text-muted-foreground">
          <p className="font-medium">{item.source}</p>
          <p className="flex items-center"><CalendarIcon className="w-3 h-3 mr-1" />{new Date(item.date).toLocaleDateString()}</p>
        </div>
        <Button asChild variant="outline" size="sm">
          <Link href={item.url} target="_blank" rel="noopener noreferrer">
            Read More <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
