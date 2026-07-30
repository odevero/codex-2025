
'use client';

import type { Dispatch, SetStateAction } from 'react';
import { useState } from 'react';
import { AppHeader } from '@/components/layout/app-header';
import { AppFooter } from '@/components/layout/app-footer';
import { AISearch } from '@/components/ai/ai-search';
import { ResumeDisplay } from '@/components/resume/resume-display';
import { resumeData as initialResumeData, type ResumeData } from '@/lib/resume-data';
import { ResumeProvider } from '@/context/resume-context';
import { GlobalAccordionControl } from '@/components/layout/global-accordion-control';

export default function Home() {
  const [currentResumeData, setCurrentResumeData] = useState<ResumeData>(initialResumeData);
  const [areAllSectionsOpen, setAreAllSectionsOpen] = useState(true);

  const toggleAllSections = () => {
    setAreAllSectionsOpen(prev => !prev);
  };

  return (
    <ResumeProvider value={{ resumeData: currentResumeData }}>
      <div className="flex flex-col min-h-screen">
        <AppHeader />
        <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <AISearch />
          <ResumeDisplay
            currentData={currentResumeData}
            onResumeDataChange={setCurrentResumeData}
            areAllSectionsOpen={areAllSectionsOpen}
          />
          <GlobalAccordionControl 
            areAllOpen={areAllSectionsOpen} 
            onToggle={toggleAllSections} 
          />
        </main>
        <AppFooter />
      </div>
    </ResumeProvider>
  );
}
