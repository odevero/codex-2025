
"use client";

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronUp, ChevronDown } from 'lucide-react';

const adjectives = [
  'Engineering', 
  'Maths', 
  'Independent', 
  'Creative', 
  'Workaholic', 
  'Night', 
  'Hungry', 
  'Motivated', 
  'A', // Index 8, pairs with Person (theme-minimal)
  'A', // Index 9, pairs with Mind (theme-minimal-deep)
  'Jira', 
  'Caffeinated', // Index 11, was Coffee
  'World'   // Index 12
];
const nouns = [
  'Student', 
  'Enthusiast', 
  'Artist', 
  'Programmer', 
  'Dreamer', 
  'Coder', 
  '\'n\' Foolish', 
  'Teammate', 
  'Person', 
  'Mind', 
  'Marshall',
  'Lover',   // Index 11
  'Explorer' // Index 12
];

export interface FantasyThemeParams {
  adjective: string;
  noun: string;
  adjectiveIndex: number;
  nounIndex: number;
}

interface FantasySelectorProps {
  onThemeParamsChange: (params: FantasyThemeParams) => void;
  initialAdjectiveIndex?: number;
  initialNounIndex?: number;
}

export function FantasySelector({ 
  onThemeParamsChange, 
  initialAdjectiveIndex = 0, 
  initialNounIndex = 0 
}: FantasySelectorProps) {
  const [currentAdjectiveIndex, setCurrentAdjectiveIndex] = useState(initialAdjectiveIndex);
  const [currentNounIndex, setCurrentNounIndex] = useState(initialNounIndex);

  const cycleIndex = useCallback((currentIndex: number, listLength: number, direction: 'up' | 'down') => {
    if (direction === 'up') {
      return (currentIndex - 1 + listLength) % listLength;
    }
    return (currentIndex + 1) % listLength;
  }, []);

  const handleAdjectiveScroll = (direction: 'up' | 'down') => {
    setCurrentAdjectiveIndex(prevIndex => cycleIndex(prevIndex, adjectives.length, direction));
  };

  const handleNounScroll = (direction: 'up' | 'down') => {
    setCurrentNounIndex(prevIndex => cycleIndex(prevIndex, nouns.length, direction));
  };

  useEffect(() => {
    const validAdjIndex = Math.max(0, Math.min(adjectives.length - 1, currentAdjectiveIndex));
    const validNounIndex = Math.max(0, Math.min(nouns.length - 1, currentNounIndex));

    if (validAdjIndex !== currentAdjectiveIndex) setCurrentAdjectiveIndex(validAdjIndex);
    if (validNounIndex !== currentNounIndex) setCurrentNounIndex(validNounIndex);
    
    onThemeParamsChange({
      adjective: adjectives[validAdjIndex],
      noun: nouns[validNounIndex],
      adjectiveIndex: validAdjIndex,
      nounIndex: validNounIndex,
    });
  }, [currentAdjectiveIndex, currentNounIndex, onThemeParamsChange]);
  
  useEffect(() => {
    setCurrentAdjectiveIndex(initialAdjectiveIndex);
  }, [initialAdjectiveIndex]);

  useEffect(() => {
    setCurrentNounIndex(initialNounIndex);
  }, [initialNounIndex]);


  return (
    <div className="flex items-center space-x-2 bg-primary-foreground/10 p-1 rounded-md no-font-effect">
      <div className="flex flex-col items-center">
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 text-primary-foreground hover:bg-primary-foreground/20 no-font-effect"
          onClick={() => handleAdjectiveScroll('up')}
          aria-label="Previous adjective"
        >
          <ChevronUp className="h-4 w-4" />
        </Button>
        <span 
          key={`adj-${adjectives[currentAdjectiveIndex]}-${currentAdjectiveIndex}`}
          className="text-xs font-medium text-primary-foreground select-none h-5 flex items-center min-w-[70px] justify-center text-center animate-fade-in no-font-effect"
        >
          {adjectives[currentAdjectiveIndex]}
        </span>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 text-primary-foreground hover:bg-primary-foreground/20 no-font-effect"
          onClick={() => handleAdjectiveScroll('down')}
          aria-label="Next adjective"
        >
          <ChevronDown className="h-4 w-4" />
        </Button>
      </div>
      <div className="flex flex-col items-center">
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 text-primary-foreground hover:bg-primary-foreground/20 no-font-effect"
          onClick={() => handleNounScroll('up')}
          aria-label="Previous noun"
        >
          <ChevronUp className="h-4 w-4" />
        </Button>
        <span 
          key={`noun-${nouns[currentNounIndex]}-${currentNounIndex}`}
          className="text-xs font-medium text-primary-foreground select-none h-5 flex items-center min-w-[70px] justify-center text-center animate-fade-in no-font-effect"
        >
          {nouns[currentNounIndex]}
        </span>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 text-primary-foreground hover:bg-primary-foreground/20 no-font-effect"
          onClick={() => handleNounScroll('down')}
          aria-label="Next noun"
        >
          <ChevronDown className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
