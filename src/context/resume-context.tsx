
'use client';

import type { ResumeData } from '@/lib/resume-data';
import type { ReactNode } from 'react';
import { createContext, useContext } from 'react';

interface ResumeContextType {
  resumeData: ResumeData | null;
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export function ResumeProvider({ children, value }: { children: ReactNode; value: ResumeContextType }) {
  return <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>;
}

export function useResume() {
  const context = useContext(ResumeContext);
  if (context === undefined) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
}
