
'use client';

import { Button } from '@/components/ui/button';
import { PanelTopClose, PanelBottomClose } from 'lucide-react';
import { cn } from '@/lib/utils';

interface GlobalAccordionControlProps {
  areAllOpen: boolean;
  onToggle: () => void;
}

export function GlobalAccordionControl({ areAllOpen, onToggle }: GlobalAccordionControlProps) {
  return (
    <Button
      variant="secondary"
      size="icon"
      className={cn(
        "fixed bottom-6 right-6 h-12 w-12 rounded-full shadow-lg z-50 flex items-center justify-center no-shake"
      )}
      onClick={onToggle}
      title={areAllOpen ? "Collapse All Sections" : "Expand All Sections"}
      aria-label={areAllOpen ? "Collapse All Sections" : "Expand All Sections"}
    >
      {areAllOpen ? <PanelTopClose className="h-6 w-6" /> : <PanelBottomClose className="h-6 w-6" />}
    </Button>
  );
}

