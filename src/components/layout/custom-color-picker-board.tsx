
"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface CustomColorPickerBoardProps {
  currentColor: string;
  onColorChange: (color: string) => void;
  className?: string;
}

export function CustomColorPickerBoard({ 
  currentColor, 
  onColorChange,
  className 
}: CustomColorPickerBoardProps) {
  return (
    <div className={cn("p-4 bg-popover border shadow-md rounded-lg space-y-2", className)}>
      <Label htmlFor="customColorInput" className="text-sm font-medium text-popover-foreground">
        Pick a Color:
      </Label>
      <Input
        id="customColorInput"
        type="color"
        value={currentColor}
        onChange={(e) => onColorChange(e.target.value)}
        className="w-full h-10 p-1 border-input rounded cursor-pointer"
        aria-label="Custom color input"
      />
    </div>
  );
}
