
"use client";

import React, { useState, useEffect, useMemo } from 'react';
import type { MatchReplayData, PlayerPosition } from '@/types';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Play, Pause } from 'lucide-react';

const PitchBackground = () => (
    <div className="absolute inset-4 border-2 border-white/50">
      <div className="absolute top-4 bottom-4 left-1/2 -translate-x-1/2 border-l-2 border-white/50"></div>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full border-2 border-white/50"></div>
      <div className="absolute top-1/2 -translate-y-1/2 left-0 h-3/5 w-24 border-2 border-white/50"></div>
      <div className="absolute top-1/2 -translate-y-1/2 right-0 h-3/5 w-24 border-2 border-white/50"></div>
      <div className="absolute top-1/2 -translate-y-1/2 left-0 h-1/3 w-10 border-2 border-white/50"></div>
      <div className="absolute top-1/2 -translate-y-1/2 right-0 h-1/3 w-10 border-2 border-white/50"></div>
    </div>
);

const PlayerMarker = ({ player }: { player: PlayerPosition }) => (
    <div
      key={player.id}
      className="absolute w-8 h-8 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center bg-blue-500 text-white font-bold text-sm rounded-full border-2 border-white shadow-lg transition-all duration-500 ease-linear"
      style={{ left: `${player.x}%`, top: `${player.y}%` }}
    >
      {player.id}
    </div>
);


const MatchVisualization = ({ replayData }: { replayData: MatchReplayData }) => {
    const [currentTime, setCurrentTime] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);

    useEffect(() => {
        let timer: NodeJS.Timeout;
        if (isPlaying) {
            timer = setInterval(() => {
                setCurrentTime(prevTime => {
                    const nextTime = prevTime + 1;
                    if (nextTime >= replayData.totalDuration) {
                        setIsPlaying(false);
                        return replayData.totalDuration;
                    }
                    return nextTime;
                });
            }, 1000); // Update every second
        }
        return () => clearInterval(timer);
    }, [isPlaying, replayData.totalDuration]);

    const interpolatedPositions = useMemo(() => {
        const { frames } = replayData;
        const prevFrameIndex = frames.findLastIndex(f => f.timestamp <= currentTime);
        const nextFrameIndex = frames.findIndex(f => f.timestamp > currentTime);

        if (prevFrameIndex === -1) return frames[0]?.players || [];
        if (nextFrameIndex === -1) return frames[frames.length - 1]?.players || [];

        const prevFrame = frames[prevFrameIndex];
        const nextFrame = frames[nextFrameIndex];
        
        const timeDiff = nextFrame.timestamp - prevFrame.timestamp;
        const progress = timeDiff === 0 ? 1 : (currentTime - prevFrame.timestamp) / timeDiff;

        return prevFrame.players.map(prevPlayer => {
            const nextPlayer = nextFrame.players.find(p => p.id === prevPlayer.id);
            if (!nextPlayer) return prevPlayer;

            const interpolatedX = prevPlayer.x + (nextPlayer.x - prevPlayer.x) * progress;
            const interpolatedY = prevPlayer.y + (nextPlayer.y - prevPlayer.y) * progress;

            return { ...prevPlayer, x: interpolatedX, y: interpolatedY };
        });

    }, [currentTime, replayData]);


    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    };

    return (
        <div className="space-y-4">
            <div className="relative w-full aspect-[10/7] bg-green-200 dark:bg-green-800/50 rounded-lg p-4 border border-green-300 dark:border-green-700 overflow-hidden">
                <PitchBackground />
                {interpolatedPositions.map(player => (
                    <PlayerMarker key={player.id} player={player} />
                ))}
            </div>
            <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
                <Button onClick={() => setIsPlaying(!isPlaying)} size="icon" variant="outline">
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                </Button>
                <span className="font-mono text-sm">{formatTime(currentTime)}</span>
                <Slider
                    value={[currentTime]}
                    max={replayData.totalDuration}
                    step={1}
                    onValueChange={(value) => setCurrentTime(value[0])}
                />
                <span className="font-mono text-sm">{formatTime(replayData.totalDuration)}</span>
            </div>
        </div>
    );
};

export default MatchVisualization;
