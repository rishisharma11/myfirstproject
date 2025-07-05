
import React from 'react';
import Image from 'next/image';
import type { Heatmap } from '@/types';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface SpatialDistributionProps {
  heatmaps: Heatmap[];
  onSelectPattern: (pattern: { id: string }) => void;
  selectedPatternId: string;
}

const SpatialDistribution: React.FC<SpatialDistributionProps> = ({ heatmaps, onSelectPattern, selectedPatternId }) => {
  return (
    <div className="space-y-4">
      <h3 className="font-headline text-lg">Spatial Distribution</h3>
      <div className="space-y-2">
        {heatmaps.map(heatmap => (
           <button
            key={heatmap.id}
            onClick={() => onSelectPattern({ id: heatmap.id })}
            className={cn(
                "w-full text-left p-2 rounded-lg border-2 transition-all flex items-center gap-4",
                selectedPatternId === heatmap.id ? 'border-primary bg-primary/10' : 'border-transparent hover:bg-muted'
            )}
           >
            <Image 
                src={heatmap.imageUrl}
                alt={heatmap.label}
                width={150}
                height={90}
                className="rounded-md border"
                data-ai-hint={heatmap.aiHint}
            />
            <span className="font-medium">{heatmap.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default SpatialDistribution;
