
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from '@/lib/utils';


interface ResumeSectionProps {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
  animationDelay?: string;
}

export function ResumeSection({ title, icon, children, defaultOpen = true, animationDelay = '0s' }: ResumeSectionProps) {
  return (
    <Card 
      className={cn(
        "mb-6 shadow-lg animate-slide-in-up card-in-section", // Added card-in-section class
      )}
      style={{ animationDelay }}
    >
       <Accordion 
          type="single" 
          collapsible 
          defaultValue={defaultOpen ? "item-1" : undefined}
          key={defaultOpen ? 'all-open' : 'all-closed'} // Force re-render when global state changes
        >
        <AccordionItem value="item-1" className="border-b-0">
          <AccordionTrigger className="p-6 hover:no-underline">
            <div className="flex items-center">
              {icon && <span className="mr-3 text-primary">{icon}</span>}
              <CardTitle className="font-headline text-2xl text-primary resume-section-title">{title}</CardTitle>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-6 pb-6 pt-0">
            {children}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </Card>
  );
}

