
import type { Product } from "@/types";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, ShoppingCart } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

function ProductRating({ rating, reviewCount }: { rating?: number; reviewCount?: number }) {
  if (!rating || !reviewCount) return null;

  return (
    <div className="flex items-center gap-1 text-sm text-muted-foreground">
      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
      <span className="font-semibold">{rating.toFixed(1)}</span>
      <span>({reviewCount})</span>
    </div>
  );
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="flex flex-col h-full overflow-hidden hover:shadow-xl transition-shadow duration-300 rounded-lg">
      <CardHeader className="p-0 relative">
        <Badge className="absolute top-2 right-2 z-10" variant="destructive">${product.price.toFixed(2)}</Badge>
        <Image
          src={product.imageUrl}
          alt={product.name}
          width={400}
          height={300}
          className="object-cover w-full h-56"
          data-ai-hint={product.aiHint || "product image"}
        />
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="font-headline text-lg mb-2">{product.name}</CardTitle>
        <ProductRating rating={product.rating} reviewCount={product.reviewCount} />
      </CardContent>
      <CardFooter className="p-4 border-t">
        <Button className="w-full">
          <ShoppingCart className="mr-2 h-4 w-4" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
