
import React from 'react';
import type { ScoringEfficiency as ScoringEfficiencyType } from '@/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";


const ScoringEfficiency: React.FC<{ data: ScoringEfficiencyType }> = ({ data }) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Goals</TableHead>
          <TableHead>Segments</TableHead>
          <TableHead className="text-right">Goal Rate</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell className="font-medium">{data.goals}</TableCell>
          <TableCell>{data.segments}</TableCell>
          <TableCell className="text-right">{data.goalRate}</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
};

export default ScoringEfficiency;
