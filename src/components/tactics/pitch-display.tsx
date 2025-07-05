
import React from 'react';
import type { PitchData } from '@/types';

interface PitchDisplayProps {
  pattern: PitchData;
}

const PitchDisplay: React.FC<PitchDisplayProps> = ({ pattern }) => {
  const { players, connections } = pattern;

  const getPlayerPos = (id: number) => players.find(p => p.id === id);

  return (
    <div className="relative w-full aspect-[10/7] bg-green-200 dark:bg-green-800/50 rounded-lg p-4 border border-green-300 dark:border-green-700">
      {/* Field Markings */}
      <div className="absolute inset-4 border-2 border-white/50"></div>
      <div className="absolute top-4 bottom-4 left-1/2 -translate-x-1/2 border-l-2 border-white/50"></div>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full border-2 border-white/50"></div>
      <div className="absolute top-1/2 -translate-y-1/2 left-4 h-3/5 w-24 border-2 border-white/50"></div>
      <div className="absolute top-1/2 -translate-y-1/2 right-4 h-3/5 w-24 border-2 border-white/50"></div>
      <div className="absolute top-1/2 -translate-y-1/2 left-4 h-1/3 w-10 border-2 border-white/50"></div>
      <div className="absolute top-1/2 -translate-y-1/2 right-4 h-1/3 w-10 border-2 border-white/50"></div>

      {/* SVG for connections */}
      <svg className="absolute inset-0 w-full h-full overflow-visible">
        <defs>
          <marker
            id="arrowhead"
            markerWidth="5"
            markerHeight="3.5"
            refX="5"
            refY="1.75"
            orient="auto"
          >
            <polygon points="0 0, 5 1.75, 0 3.5" fill="hsl(var(--destructive))" />
          </marker>
        </defs>
        {connections.map((conn, index) => {
          const fromPlayer = getPlayerPos(conn.from);
          const toPlayer = getPlayerPos(conn.to);
          if (!fromPlayer || !toPlayer) return null;
          
          return (
            <line
              key={index}
              x1={`${fromPlayer.x}%`}
              y1={`${fromPlayer.y}%`}
              x2={`${toPlayer.x}%`}
              y2={`${toPlayer.y}%`}
              stroke="hsl(var(--destructive))"
              strokeWidth="2"
              markerEnd="url(#arrowhead)"
            />
          );
        })}
      </svg>

      {/* Players */}
      {players.map((player) => (
        <div
          key={player.id}
          className="absolute w-8 h-8 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center bg-blue-500 text-white font-bold text-sm rounded-full border-2 border-white shadow-lg"
          style={{ left: `${player.x}%`, top: `${player.y}%` }}
        >
          {player.id}
        </div>
      ))}
    </div>
  );
};

export default PitchDisplay;
