
'use client';

import { useEffect } from 'react';
import { useTheme } from '@/context/theme-context';

const SPARKLE_COUNT = 5;
const SPARKLE_DURATION = 700; // ms

export function SparkleOnClick() {
  const { isEnthusiastModeActive } = useTheme();

  useEffect(() => {
    if (!isEnthusiastModeActive) {
      return;
    }

    const handleClick = (event: MouseEvent) => {
      for (let i = 0; i < SPARKLE_COUNT; i++) {
        createSparkle(event.clientX, event.clientY);
      }
    };

    document.addEventListener('click', handleClick);
    return () => {
      document.removeEventListener('click', handleClick);
    };
  }, [isEnthusiastModeActive]);

  const createSparkle = (x: number, y: number) => {
    const sparkle = document.createElement('div');
    sparkle.classList.add('sparkle');
    sparkle.innerHTML = '✨'; // You can also use other characters or SVG

    // Randomize end position slightly for a more natural burst
    const angle = Math.random() * Math.PI * 2;
    const radius = Math.random() * 30 + 20; // 20-50px radius
    const endX = Math.cos(angle) * radius;
    const endY = Math.sin(angle) * radius;

    sparkle.style.left = `${x}px`;
    sparkle.style.top = `${y}px`;
    sparkle.style.setProperty('--sparkle-end-translate-x', `${endX}px`);
    sparkle.style.setProperty('--sparkle-end-translate-y', `${endY}px`);
    
    document.body.appendChild(sparkle);

    setTimeout(() => {
      sparkle.remove();
    }, SPARKLE_DURATION);
  };

  return null; // This component only handles side effects
}
