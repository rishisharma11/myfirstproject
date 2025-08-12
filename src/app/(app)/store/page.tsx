
"use client";

import { useState, useMemo } from 'react';
import { ProductCard } from "@/components/store/product-card";
import { BrandRewardCard } from "@/components/store/brand-reward-card";
import type { Product, BrandReward } from "@/types";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Shirt, Dumbbell, Star, Percent, Award, SlidersHorizontal } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

// Mock data for store products
const mockProducts: Product[] = [
  // Featured Offers
  { id: "p4", name: "Adjustable Dumbbell Set (5-50 lbs)", category: "Equipment", price: 199.99, originalPrice: 249.99, imageUrl: "https://placehold.co/400x300.png?p=4", aiHint: "dumbbells set", rating: 4.9, reviewCount: 75, creditPointOffer: { pointsRequired: 1000, discountPercentage: 15 } },
  { id: "p9", name: "Pro-Grade Soccer Goal", category: "Equipment", price: 349.99, originalPrice: 429.99, imageUrl: "https://placehold.co/400x300.png?p=9", aiHint: "soccer goal", rating: 4.8, reviewCount: 45 },
  { id: "p10", name: "Smart Basketball with App", category: "Equipment", price: 99.99, originalPrice: 129.99, imageUrl: "https://placehold.co/400x300.png?p=10", aiHint: "smart basketball", rating: 4.7, reviewCount: 60, creditPointOffer: { pointsRequired: 500, discountPercentage: 10 } },
  
  // Regular items
  { id: "p1", name: "Pro-Performance Running Tee", category: "Apparel", price: 39.99, imageUrl: "https://placehold.co/400x300.png?p=1", aiHint: "running shirt", rating: 4.5, reviewCount: 120 },
  { id: "p2", name: "Flex-Fit Training Shorts", category: "Apparel", price: 44.99, imageUrl: "https://placehold.co/400x300.png?p=2", aiHint: "training shorts", rating: 4.7, reviewCount: 98 },
  { id: "p3", name: "Aero-Grip Basketball", category: "Equipment", price: 29.99, imageUrl: "https://placehold.co/400x300.png?p=3", aiHint: "basketball ball", rating: 4.8, reviewCount: 250 },
  { id: "p5", name: "All-Weather Compression Leggings", category: "Apparel", price: 59.99, imageUrl: "https://placehold.co/400x300.png?p=5", aiHint: "compression leggings", rating: 4.6, reviewCount: 88 },
  { id: "p6", name: "Professional Yoga Mat", category: "Equipment", price: 34.99, imageUrl: "https://placehold.co/400x300.png?p=6", aiHint: "yoga mat", rating: 4.7, reviewCount: 150 },
  { id: "p7", name: "Vented Sports Cap", category: "Accessories", price: 24.99, imageUrl: "https://placehold.co/400x300.png?p=7", aiHint: "sports cap", rating: 4.4, reviewCount: 110 },
  { id: "p8", name: "Resistance Band Kit", category: "Equipment", price: 19.99, imageUrl: "https://placehold.co/400x300.png?p=8", aiHint: "resistance bands", rating: 4.5, reviewCount: 200 },
];

const mockBrandRewards: BrandReward[] = [
  { id: 'br1', brandName: 'Nike', brandLogoUrl: 'https://placehold.co/100x100.png?b=1', title: 'Claim Your 25% Off Coupon', description: 'Exclusive for SpotIn members, get 25% off your next purchase of Nike running shoes and apparel.', url: 'https://www.nike.com' },
  { id: 'br2', brandName: 'Adidas', brandLogoUrl: 'https://placehold.co/100x100.png?b=4', title: 'VIP Access to New Drops', description: 'Be the first to know and get priority access to the latest Adidas Originals and performance wear.', url: 'https://www.adidas.com' },
  { id: 'br3', brandName: 'Puma', brandLogoUrl: 'https://placehold.co/100x100.png?b=5', title: 'Buy One, Get One 50% Off', description: 'Claim an exclusive BOGO 50% off deal on all Puma training gear, including footwear and apparel.', url: 'https://puma.com' },
  { id: 'br4', brandName: 'Decathlon', brandLogoUrl: 'https://placehold.co/100x100.png?b=6', title: '$20 Credit Towards Your Gear', description: 'Get a $20 credit to use on any Decathlon product when you sign up for their loyalty program.', url: 'https://www.decathlon.in/' },
  { id: 'br5', brandName: 'Under Armour', brandLogoUrl: 'https://placehold.co/100x100.png?b=7', title: 'Unlock Free Express Shipping', description: 'Get free express shipping on all orders over $50. Gear up faster with Under Armour.', url: 'https://www.underarmour.com' },
  { id: 'br6', brandName: 'New Balance', brandLogoUrl: 'https://placehold.co/100x100.png?b=8', title: 'Join the Rewards Program', description: 'Sign up for the New Balance rewards program and get exclusive access to member-only offers and points.', url: 'https://www.newbalance.com' },
];


export default function StorePage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = useMemo(() => {
    if (!searchTerm) return mockProducts;
    const lowercasedTerm = searchTerm.toLowerCase();
    return mockProducts.filter(p => 
      p.name.toLowerCase().includes(lowercasedTerm) ||
      p.category.toLowerCase().includes(lowercasedTerm)
    );
  }, [searchTerm]);

  const featuredProducts = filteredProducts.filter(p => p.originalPrice);
  const apparelProducts = filteredProducts.filter(p => p.category === 'Apparel' && !p.originalPrice);
  const equipmentProducts = filteredProducts.filter(p => (p.category === 'Equipment' || p.category === 'Accessories') && !p.originalPrice);
  
  const showNoResults = featuredProducts.length === 0 && apparelProducts.length === 0 && equipmentProducts.length === 0;

  return (
    <div className="space-y-12">
      <section className="text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold mb-2 text-primary">SpotIn Store</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Gear up for greatness. Find top-quality apparel and equipment to elevate your performance.
        </p>
        <div className="relative mt-6 max-w-xl mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search products or categories..."
            className="pl-12 h-12 text-lg"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </section>

      {showNoResults && (
        <Card>
            <CardContent className="p-10 text-center">
                <SlidersHorizontal className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-headline text-xl font-semibold mb-2">No Products Found</h3>
                <p className="text-muted-foreground">Your search for "{searchTerm}" did not match any products.</p>
                <Button onClick={() => setSearchTerm('')} variant="link" className="mt-2">Clear search</Button>
            </CardContent>
        </Card>
      )}

      {featuredProducts.length > 0 && (
        <section>
          <Card className="bg-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle className="font-headline text-3xl font-semibold flex items-center text-primary">
                <Percent className="w-8 h-8 mr-3" />
                Featured Offers for Professionals
              </CardTitle>
              <CardDescription>
                Exclusive deals on professional-grade equipment to take your training to the next level.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </CardContent>
          </Card>
        </section>
      )}
      
      {!searchTerm && (
        <section>
          <h2 className="font-headline text-3xl font-semibold mb-6 flex items-center">
            <Award className="w-8 h-8 mr-3 text-accent" />
            Brand Rewards & Offers
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockBrandRewards.map(reward => (
              <BrandRewardCard key={reward.id} reward={reward} />
            ))}
          </div>
        </section>
      )}

      {apparelProducts.length > 0 && (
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
      )}

      {equipmentProducts.length > 0 && (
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
      )}
    </div>
  );
}

    

    