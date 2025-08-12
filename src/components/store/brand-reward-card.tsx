
"use client";

import type { BrandReward } from "@/types";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

interface BrandRewardCardProps {
  reward: BrandReward;
}

export function BrandRewardCard({ reward }: BrandRewardCardProps) {
  return (
    <Card className="flex flex-col h-full overflow-hidden hover:shadow-xl transition-shadow duration-300 rounded-lg group text-center">
      <CardHeader className="p-6 items-center">
        <Image
          src={reward.brandLogoUrl}
          alt={`${reward.brandName} Logo`}
          width={80}
          height={80}
          className="rounded-full border p-2 bg-background object-contain aspect-square"
          data-ai-hint="brand logo"
        />
      </CardHeader>
      <CardContent className="p-6 pt-0 flex-grow">
        <CardTitle className="font-headline text-xl mb-2">{reward.title}</CardTitle>
        <CardDescription>{reward.description}</CardDescription>
      </CardContent>
      <CardFooter className="p-4 border-t">
        <Button asChild className="w-full">
          <Link href={reward.url} target="_blank" rel="noopener noreferrer">
            Claim Reward <ExternalLink className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

    