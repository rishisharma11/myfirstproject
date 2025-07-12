
"use client";

import type { Product } from "@/types";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, ShoppingCart } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";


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
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = () => {
    addToCart(product);
    toast({
      title: "Added to Cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  return (
    <Card className="flex flex-col h-full overflow-hidden hover:shadow-xl transition-shadow duration-300 rounded-lg group">
      <CardHeader className="p-0 relative">
        <div className="absolute top-2 right-2 z-10 flex flex-col items-end gap-1">
          {product.originalPrice && (
            <Badge variant="destructive">SALE</Badge>
          )}
          {product.creditPointOffer && (
             <Badge variant="default" className="bg-yellow-500 text-black hover:bg-yellow-500/90">
                <Star className="w-3 h-3 mr-1" /> Credit Offer
            </Badge>
          )}
        </div>
        <Image
          src={product.imageUrl}
          alt={product.name}
          width={400}
          height={300}
          className="object-cover w-full h-56 group-hover:scale-105 transition-transform duration-300"
          data-ai-hint={product.aiHint || "product image"}
        />
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="font-headline text-lg mb-2 line-clamp-2">{product.name}</CardTitle>
        <div className="flex items-center gap-2 mb-2">
            <p className="text-xl font-bold text-primary">${product.price.toFixed(2)}</p>
            {product.originalPrice && (
                <p className="text-sm text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</p>
            )}
        </div>
        <ProductRating rating={product.rating} reviewCount={product.reviewCount} />
      </CardContent>
      <CardFooter className="p-4 border-t">
        <Button className="w-full" onClick={handleAddToCart}>
          <ShoppingCart className="mr-2 h-4 w-4" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
