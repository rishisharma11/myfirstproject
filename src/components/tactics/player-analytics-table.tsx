"use client";

import React, { useState, useMemo } from 'react';
import type { PlayerAnalyticsData } from '@/types';
import { Table, TableBody, TableCell, TableHeader, TableHead, TableRow } from '@/components/ui/table';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ArrowUpDown } from 'lucide-react';

type SortKey = keyof PlayerAnalyticsData;

export default function PlayerAnalyticsTable({ data }: { data: PlayerAnalyticsData[] }) {
  const [sortConfig, setSortConfig] = useState<{ key: SortKey; direction: 'ascending' | 'descending' } | null>({ key: 'totalDistance', direction: 'descending' });

  const sortedData = useMemo(() => {
    let sortableItems = [...data];
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [data, sortConfig]);

  const requestSort = (key: SortKey) => {
    let direction: 'ascending' | 'descending' = 'ascending';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const getSortIndicator = (key: SortKey) => {
    if (!sortConfig || sortConfig.key !== key) {
      return <ArrowUpDown className="ml-2 h-4 w-4 opacity-50" />;
    }
    return sortConfig.direction === 'ascending' ? 
      <ArrowUpDown className="ml-2 h-4 w-4" /> : 
      <ArrowUpDown className="ml-2 h-4 w-4" />;
  };


  const SortableHeader = ({ sortKey, children, className }: { sortKey: SortKey; children: React.ReactNode, className?: string }) => (
    <TableHead className={className}>
      <Button variant="ghost" onClick={() => requestSort(sortKey)} className="px-2">
        {children}
        {getSortIndicator(sortKey)}
      </Button>
    </TableHead>
  );

  return (
    <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[250px]">Player</TableHead>
              <SortableHeader sortKey="totalDistance">Total Distance (km)</SortableHeader>
              <SortableHeader sortKey="maxSpeed">Max Speed (km/h)</SortableHeader>
              <SortableHeader sortKey="sprints">Sprints</SortableHeader>
              <SortableHeader sortKey="passAccuracy">Pass Accuracy (%)</SortableHeader>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedData.map((player) => (
              <TableRow key={player.id}>
                <TableCell className="font-medium">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={player.imageUrl} alt={player.name} data-ai-hint="player avatar" />
                      <AvatarFallback>{player.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div>{player.name}</div>
                      <div className="text-sm text-muted-foreground">{player.position}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{player.totalDistance.toFixed(2)}</TableCell>
                <TableCell>{player.maxSpeed.toFixed(2)}</TableCell>
                <TableCell className="text-center">{player.sprints}</TableCell>
                <TableCell className="text-center">{player.passAccuracy.toFixed(1)}%</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
    </div>
  );
}
