
'use client';

import { Heart } from 'lucide-react';
import { useTheme } from '@/context/theme-context';
import { cn } from '@/lib/utils';

export function LoverBackground() {
  const { isLoverModeActive } = useTheme();

  if (!isLoverModeActive) {
    return null;
  }

  const iconClass = cn(
    "h-60 w-60 md:h-80 md:w-80 transform text-pink-400 opacity-10" 
  );

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <Heart className={`${iconClass} absolute top-[10%] left-[15%] -rotate-[25deg] fill-pink-300/50`} />
      <Heart className={`${iconClass} absolute top-[30%] right-[10%] rotate-[15deg] fill-pink-300/50`} />
      <Heart className={`${iconClass} absolute bottom-[25%] left-[20%] rotate-[5deg] fill-pink-300/50`} />
      <Heart className={`${iconClass} absolute bottom-[10%] right-[25%] -rotate-[35deg] fill-pink-300/50`} />
    </div>
  );
}
