
import { ProductCard } from "@/components/store/product-card";
import type { Product } from "@/types";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Shirt, Dumbbell } from "lucide-react";

// Mock data for store products
const mockProducts: Product[] = [
  { id: "p1", name: "Pro-Performance Running Tee", category: "Apparel", price: 39.99, imageUrl: "https://placehold.co/400x300.png?p=1", aiHint: "running shirt", rating: 4.5, reviewCount: 120 },
  { id: "p2", name: "Flex-Fit Training Shorts", category: "Apparel", price: 44.99, imageUrl: "https://placehold.co/400x300.png?p=2", aiHint: "training shorts", rating: 4.7, reviewCount: 98 },
  { id: "p3", name: "Aero-Grip Basketball", category: "Equipment", price: 29.99, imageUrl: "https://placehold.co/400x300.png?p=3", aiHint: "basketball ball", rating: 4.8, reviewCount: 250 },
  { id: "p4", name: "Adjustable Dumbbell Set (5-50 lbs)", category: "Equipment", price: 249.99, imageUrl: "https://placehold.co/400x300.png?p=4", aiHint: "dumbbells set", rating: 4.9, reviewCount: 75 },
  { id: "p5", name: "All-Weather Compression Leggings", category: "Apparel", price: 59.99, imageUrl: "https://placehold.co/400x300.png?p=5", aiHint: "compression leggings", rating: 4.6, reviewCount: 88 },
  { id: "p6", name: "Professional Yoga Mat", category: "Equipment", price: 34.99, imageUrl: "https://placehold.co/400x300.png?p=6", aiHint: "yoga mat", rating: 4.7, reviewCount: 150 },
  { id: "p7", name: "Vented Sports Cap", category: "Accessories", price: 24.99, imageUrl: "https://placehold.co/400x300.png?p=7", aiHint: "sports cap", rating: 4.4, reviewCount: 110 },
  { id: "p8", name: "Resistance Band Kit", category: "Equipment", price: 19.99, imageUrl: "https://placehold.co/400x300.png?p=8", aiHint: "resistance bands", rating: 4.5, reviewCount: 200 },
];

const apparelProducts = mockProducts.filter(p => p.category === 'Apparel');
const equipmentProducts = mockProducts.filter(p => p.category === 'Equipment' || p.category === 'Accessories');

export default function StorePage() {
  return (
    <div className="space-y-12">
      <section className="text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold mb-2 text-primary">TrackStar Store</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Gear up for greatness. Find top-quality apparel and equipment to elevate your performance.
        </p>
        <div className="relative mt-6 max-w-xl mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search for products..."
            className="pl-12 h-12 text-lg"
          />
          <Button className="absolute right-2 top-1/2 -translate-y-1/2 h-9">Search</Button>
        </div>
      </section>

      <section>
        <h2 className="font-headline text-3xl font-semibold mb-6 flex items-center">
          <Shirt className="w-8 h-8 mr-3 text-accent" />
          Apparel & Sportswear
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {apparelProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-headline text-3xl font-semibold mb-6 flex items-center">
          <Dumbbell className="w-8 h-8 mr-3 text-accent" />
          Training Equipment & Accessories
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {equipmentProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
