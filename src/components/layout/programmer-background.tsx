
'use client';

import { useTheme } from '@/context/theme-context';
import { cn } from '@/lib/utils';

export function ProgrammerBackground() {
  const { isProgrammerModeActive, currentAdjective } = useTheme();

  if (!isProgrammerModeActive) {
    return null;
  }

  const isNightTheme = currentAdjective === 'Night';

  const commands = [
    { text: "# rm -rf /", top: "15%", left: "10%", rotate: "-rotate-[25deg]", size: "text-5xl" },
    { text: "DROP TABLE users;", top: "30%", right: "12%", rotate: "rotate-[15deg]", size: "text-4xl" },
    { text: "git push --force", top: "60%", left: "20%", rotate: "rotate-[10deg]", size: "text-6xl" },
    { text: "SELECT * FROM secrets;", top: "75%", right: "15%", rotate: "-rotate-[30deg]", size: "text-5xl" },
    { text: "while(true) { eat(); sleep(); code(); }", top: "5%", right: "5%", rotate: "rotate-[5deg]", size: "text-3xl" },
    { text: "// TODO: Fix this later", top: "85%", left: "5%", rotate: "-rotate-[5deg]", size: "text-4xl" },
  ];

  const commandTextColorClass = isNightTheme 
    ? "text-primary-foreground/10" 
    : "text-primary/10 dark:text-primary/5";

  return (
    <div className="fixed inset-0 -z-20 overflow-hidden pointer-events-none">
      {commands.map((cmd, index) => (
        <span
          key={index}
          className={cn(
            `absolute font-mono whitespace-nowrap ${cmd.size} ${cmd.rotate} transform`,
            commandTextColorClass
          )}
          style={{ top: cmd.top, left: cmd.left, right: cmd.right }}
        >
          {cmd.text}
        </span>
      ))}
    </div>
  );
}
