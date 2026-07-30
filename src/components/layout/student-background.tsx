
'use client';

import { GraduationCap } from 'lucide-react';
import { useTheme } from '@/context/theme-context';
import { cn } from '@/lib/utils';

export function StudentBackground() {
  const { showStudentBackground, currentAdjective, currentNoun } = useTheme();

  // Do not show if the specific Night + Student scene is active
  if (currentAdjective === 'Night' && currentNoun === 'Student') {
    return null;
  }

  if (!showStudentBackground) {
    return null;
  }

  const isNightTheme = currentAdjective === 'Night';

  const iconClass = cn(
    "h-80 w-80 transform",
    isNightTheme ? "text-primary-foreground opacity-20" : "text-primary opacity-5" // Increased opacity for Night theme
  );

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <GraduationCap className={`${iconClass} absolute top-[10%] left-[15%] -rotate-[25deg]`} />
      <GraduationCap className={`${iconClass} absolute top-[30%] right-[10%] rotate-[15deg]`} />
      <GraduationCap className={`${iconClass} absolute bottom-[25%] left-[20%] rotate-[5deg]`} />
      <GraduationCap className={`${iconClass} absolute bottom-[10%] right-[25%] -rotate-[35deg]`} />
    </div>
  );
}
