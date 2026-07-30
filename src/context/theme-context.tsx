
'use client';

import type { ReactNode } from 'react';
import { createContext, useContext, useState, useCallback } from 'react';

type BasicThemeType = 'default' | 'greyscale' | 'white' | 'light-blue' | 'pink' | 'green';

interface ThemeContextType {
  showStudentBackground: boolean;
  setShowStudentBackgroundState: (show: boolean) => void;
  isFantasyMode: boolean;
  setIsFantasyModeState: (isFantasy: boolean) => void;
  isProgrammerModeActive: boolean;
  setIsProgrammerModeActiveState: (isActive: boolean) => void;
  isCoderModeActive: boolean;
  setIsCoderModeActiveState: (isActive: boolean) => void;
  isEnthusiastModeActive: boolean;
  setIsEnthusiastModeActiveState: (isActive: boolean) => void;
  isFoolishModeActive: boolean;
  setIsFoolishModeActiveState: (isActive: boolean) => void;
  isTeammateModeActive: boolean;
  setIsTeammateModeActiveState: (isActive: boolean) => void;
  isExplorerModeActive: boolean;
  setIsExplorerModeActiveState: (isActive: boolean) => void;
  isPageFontEnlarged: boolean;
  setIsPageFontEnlargedState: (isEnlarged: boolean) => void;
  isArtistModeActive: boolean;
  setIsArtistModeActiveState: (isActive: boolean) => void;
  isCreativeModeActive: boolean;
  setIsCreativeModeActiveState: (isActive: boolean) => void;
  isDreamerModeActive: boolean;
  setIsDreamerModeActiveState: (isActive: boolean) => void;
  isLoverModeActive: boolean;
  setIsLoverModeActiveState: (isActive: boolean) => void;
  currentAdjective: string | null;
  setCurrentAdjectiveState: (adjective: string | null) => void;
  currentNoun: string | null;
  setCurrentNounState: (noun: string | null) => void;
  basicTheme: BasicThemeType;
  setBasicThemeState: (theme: BasicThemeType) => void;
  lastFantasyAdjectiveIndex: number;
  setLastFantasyAdjectiveIndexState: (index: number) => void;
  lastFantasyNounIndex: number;
  setLastFantasyNounIndexState: (index: number) => void;
  fantasyTimerValue: string;
  setFantasyTimerValueState: (time: string) => void;
  discoveredEasterEggs: Set<string>;
  addDiscoveredEasterEgg: (eggId: string) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [showStudentBackground, setShowStudentBackground] = useState(false);
  const [isFantasyMode, setIsFantasyMode] = useState(false);
  const [isProgrammerModeActive, setIsProgrammerModeActive] = useState(false);
  const [isCoderModeActive, setIsCoderModeActive] = useState(false);
  const [isEnthusiastModeActive, setIsEnthusiastModeActive] = useState(false);
  const [isFoolishModeActive, setIsFoolishModeActive] = useState(false);
  const [isTeammateModeActive, setIsTeammateModeActive] = useState(false);
  const [isExplorerModeActive, setIsExplorerModeActive] = useState(false);
  const [isPageFontEnlarged, setIsPageFontEnlarged] = useState(false);
  const [isArtistModeActive, setIsArtistModeActive] = useState(false);
  const [isCreativeModeActive, setIsCreativeModeActive] = useState(false);
  const [isDreamerModeActive, setIsDreamerModeActive] = useState(false);
  const [isLoverModeActive, setIsLoverModeActive] = useState(false);
  const [currentAdjective, setCurrentAdjective] = useState<string | null>(null);
  const [currentNoun, setCurrentNoun] = useState<string | null>(null);
  const [basicTheme, setBasicTheme] = useState<BasicThemeType>('default');
  const [lastFantasyAdjectiveIndex, setLastFantasyAdjectiveIndex] = useState(0);
  const [lastFantasyNounIndex, setLastFantasyNounIndex] = useState(0);
  const [fantasyTimerValue, setFantasyTimerValue] = useState("00:00");
  const [discoveredEasterEggs, setDiscoveredEasterEggs] = useState<Set<string>>(new Set());


  const setShowStudentBackgroundState = useCallback((show: boolean) => {
    setShowStudentBackground(show);
  }, []);

  const setIsFantasyModeState = useCallback((isFantasy: boolean) => {
    setIsFantasyMode(isFantasy);
    if (!isFantasy) { 
      setIsProgrammerModeActive(false);
      setIsCoderModeActive(false);
      setIsEnthusiastModeActive(false);
      setIsFoolishModeActive(false);
      setIsTeammateModeActive(false);
      setIsExplorerModeActive(false);
      setIsArtistModeActive(false);
      setIsCreativeModeActive(false);
      setIsDreamerModeActive(false);
      setIsLoverModeActive(false);
    }
  }, []);

  const setIsProgrammerModeActiveState = useCallback((isActive: boolean) => {
    setIsProgrammerModeActive(isActive);
  }, []);

  const setIsCoderModeActiveState = useCallback((isActive: boolean) => {
    setIsCoderModeActive(isActive);
  }, []);

  const setIsEnthusiastModeActiveState = useCallback((isActive: boolean) => {
    setIsEnthusiastModeActive(isActive);
  }, []);

  const setIsFoolishModeActiveState = useCallback((isActive: boolean) => {
    setIsFoolishModeActive(isActive);
  }, []);
  
  const setIsTeammateModeActiveState = useCallback((isActive: boolean) => {
    setIsTeammateModeActive(isActive);
  }, []);

  const setIsExplorerModeActiveState = useCallback((isActive: boolean) => {
    setIsExplorerModeActive(isActive);
    if (!isActive) {
      setIsPageFontEnlarged(false); 
    }
  }, []);

  const setIsPageFontEnlargedState = useCallback((isEnlarged: boolean) => {
    setIsPageFontEnlarged(isEnlarged);
  }, []);

  const setIsArtistModeActiveState = useCallback((isActive: boolean) => {
    setIsArtistModeActive(isActive);
  }, []);

  const setIsCreativeModeActiveState = useCallback((isActive: boolean) => {
    setIsCreativeModeActive(isActive);
  }, []);
  
  const setIsDreamerModeActiveState = useCallback((isActive: boolean) => {
    setIsDreamerModeActive(isActive);
  }, []);

  const setIsLoverModeActiveState = useCallback((isActive: boolean) => {
    setIsLoverModeActive(isActive);
  }, []);

  const setCurrentAdjectiveState = useCallback((adjective: string | null) => {
    setCurrentAdjective(adjective);
  }, []);

  const setCurrentNounState = useCallback((noun: string | null) => {
    setCurrentNoun(noun);
  }, []);

  const setBasicThemeState = useCallback((theme: BasicThemeType) => {
    setBasicTheme(theme);
  }, []);

  const setLastFantasyAdjectiveIndexState = useCallback((index: number) => {
    setLastFantasyAdjectiveIndex(index);
  }, []);

  const setLastFantasyNounIndexState = useCallback((index: number) => {
    setLastFantasyNounIndex(index);
  }, []);

  const setFantasyTimerValueState = useCallback((time: string) => {
    setFantasyTimerValue(time);
  }, []);

  const addDiscoveredEasterEgg = useCallback((eggId: string) => {
    setDiscoveredEasterEggs(prev => new Set(prev).add(eggId));
  }, []);

  return (
    <ThemeContext.Provider value={{ 
      showStudentBackground, 
      setShowStudentBackgroundState,
      isFantasyMode,
      setIsFantasyModeState,
      isProgrammerModeActive,
      setIsProgrammerModeActiveState,
      isCoderModeActive,
      setIsCoderModeActiveState,
      isEnthusiastModeActive,
      setIsEnthusiastModeActiveState,
      isFoolishModeActive,
      setIsFoolishModeActiveState,
      isTeammateModeActive,
      setIsTeammateModeActiveState,
      isExplorerModeActive,
      setIsExplorerModeActiveState,
      isPageFontEnlarged,
      setIsPageFontEnlargedState,
      isArtistModeActive,
      setIsArtistModeActiveState,
      isCreativeModeActive,
      setIsCreativeModeActiveState,
      isDreamerModeActive,
      setIsDreamerModeActiveState,
      isLoverModeActive,
      setIsLoverModeActiveState,
      currentAdjective,
      setCurrentAdjectiveState,
      currentNoun,
      setCurrentNounState,
      basicTheme,
      setBasicThemeState,
      lastFantasyAdjectiveIndex,
      setLastFantasyAdjectiveIndexState,
      lastFantasyNounIndex,
      setLastFantasyNounIndexState,
      fantasyTimerValue,
      setFantasyTimerValueState,
      discoveredEasterEggs,
      addDiscoveredEasterEgg
      }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
