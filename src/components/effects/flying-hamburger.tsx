
'use client';

import { useEffect, useState, useRef } from 'react';
import { useTheme } from '@/context/theme-context';
import { cn } from '@/lib/utils';

const FOOD_EMOJIS = ['🍔', '🥗', '☕', '🍟', '🍵', '🍕', '🍝', '🍣', '🍍'];
const SPEED_CONFIGS = [
  { key: 'slow', flyClass: 'animate-fly-across-slow', spinClass: 'animate-spin-food-slow', sizeClass: 'text-3xl' },
  { key: 'medium', flyClass: 'animate-fly-across-medium', spinClass: 'animate-spin-food-medium', sizeClass: 'text-5xl' },
  { key: 'fast', flyClass: 'animate-fly-across-fast', spinClass: 'animate-spin-food-fast', sizeClass: 'text-6xl' },
];
const FOREGROUND_SIZE_CLASS = 'text-[14rem]'; // 3-4 times larger than text-6xl (3.75rem)
const FOREGROUND_Z_INDEX = 'z-30';
const BACKGROUND_Z_INDEX = 'z-0'; // Corrected to ensure visibility above body bg but below content


export function FlyingHamburger() {
  const { currentAdjective } = useTheme();
  const [isAnimating, setIsAnimating] = useState(false);
  const [topPosition, setTopPosition] = useState('50%');
  const [currentFood, setCurrentFood] = useState(FOOD_EMOJIS[0]);

  const [currentFlyClass, setCurrentFlyClass] = useState(SPEED_CONFIGS[0].flyClass);
  const [currentSpinClass, setCurrentSpinClass] = useState(SPEED_CONFIGS[0].spinClass);
  const [currentSizeClass, setCurrentSizeClass] = useState(SPEED_CONFIGS[0].sizeClass);
  const [currentZIndexClass, setCurrentZIndexClass] = useState(BACKGROUND_Z_INDEX);

  const animationRef = useRef<HTMLSpanElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const startNewAnimationCycle = () => {
      const randomFood = FOOD_EMOJIS[Math.floor(Math.random() * FOOD_EMOJIS.length)];
      const shouldBeForeground = Math.random() < 0.2; // 20% chance for foreground

      let selectedSpeedConfig = SPEED_CONFIGS[Math.floor(Math.random() * SPEED_CONFIGS.length)];

      if (shouldBeForeground) {
        setCurrentSizeClass(FOREGROUND_SIZE_CLASS);
        setCurrentZIndexClass(FOREGROUND_Z_INDEX);
        // Ensure foreground items are always fast
        selectedSpeedConfig = SPEED_CONFIGS.find(s => s.key === 'fast') || SPEED_CONFIGS[SPEED_CONFIGS.length - 1];
      } else {
        setCurrentSizeClass(selectedSpeedConfig.sizeClass);
        setCurrentZIndexClass(BACKGROUND_Z_INDEX);
      }

      setTopPosition(`${Math.random() * 70 + 15}%`); // Wider range: 15% to 85%
      setCurrentFlyClass(selectedSpeedConfig.flyClass);
      setCurrentSpinClass(selectedSpeedConfig.spinClass);
      setCurrentFood(randomFood);
      setIsAnimating(true);
    };

    if (currentAdjective === 'Hungry') {
      if (!isAnimating) {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        // Start new animation after a random delay (0 to 1.5 seconds)
        timeoutRef.current = setTimeout(startNewAnimationCycle, Math.random() * 1500);
      }
    } else {
      if (isAnimating) {
        setIsAnimating(false);
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [currentAdjective, isAnimating]);


  useEffect(() => {
    const node = animationRef.current;
    if (isAnimating && node) {
      const handleAnimationEnd = (event: AnimationEvent) => {
        // Ensure the event is from the flying animation and on the correct element
        if (event.target === node && event.animationName === 'fly-across-loop') {
          setIsAnimating(false); // Ready for a new cycle
        }
      };
      node.addEventListener('animationend', handleAnimationEnd);
      return () => {
        node.removeEventListener('animationend', handleAnimationEnd);
      };
    }
  }, [isAnimating, animationRef]);

  if (!isAnimating || currentAdjective !== 'Hungry') {
    return null;
  }

  const initialLeftPosition = currentSizeClass === FOREGROUND_SIZE_CLASS ? '-300px' : '-150px';

  return (
    <div className={cn("fixed inset-0 pointer-events-none overflow-hidden", currentZIndexClass)}>
      <span
        ref={animationRef}
        className={cn(
          "absolute",
          currentFlyClass // Handles translation and opacity
        )}
        style={{
          top: topPosition,
          left: initialLeftPosition,
        }}
        aria-hidden="true"
      >
        <span
          className={cn(
            "inline-block",
            currentSizeClass, // Handles font-size
            currentSpinClass  // Handles rotation
          )}
        >
          {currentFood}
        </span>
      </span>
    </div>
  );
}
