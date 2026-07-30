
"use client";

import Link from 'next/link';
import { useState, useCallback, useEffect } from 'react';
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { FantasySelector } from './fantasy-selector';
import type { FantasyThemeParams } from './fantasy-selector';
import { useTheme } from '@/context/theme-context';
import { Share2, Hourglass, ChevronUp, ChevronDown, Palette } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CustomColorPickerBoard } from './custom-color-picker-board';


const ALL_ADJECTIVE_THEME_CLASSES = [
  'theme-engineering',
  'theme-world',
  'theme-maths',
  'theme-creative',
  'theme-independent',
  'theme-workaholic',
  'theme-night',
  'theme-hungry',
  'theme-motivated',
  'theme-minimal',
  'theme-minimal-deep',
  'theme-jira',
  'theme-coffee'
];

const ALL_BASIC_THEME_CLASSES = [
  'theme-basic-greyscale',
  'theme-basic-white',
  'theme-basic-light-blue',
  'theme-basic-pink',
  'theme-basic-green'
];

const ALL_BODY_THEME_CLASSES = [
  'body-theme-world'
];

const NOUN_FONT_OVERRIDE_CLASSES = ['font-override-code', 'font-override-title'];
const NOUN_BODY_EFFECT_CLASSES = ['coder-mode-active', 'foolish-mode-active', 'body-font-enlarged'];

const CREATIVE_FONT_EFFECT_CLASSES = [
  'font-effect-lobster',
  'font-effect-indie-flower',
  'font-effect-press-start',
  'font-effect-pacifico',
];


export function AppHeader() {
  const {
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
    setCurrentAdjectiveState,
    setCurrentNounState,
    basicTheme,
    setBasicThemeState,
    currentAdjective,
    currentNoun,
    lastFantasyAdjectiveIndex,
    setLastFantasyAdjectiveIndexState,
    lastFantasyNounIndex,
    setLastFantasyNounIndexState,
    fantasyTimerValue,
    setFantasyTimerValueState,
    addDiscoveredEasterEgg,
  } = useTheme();

  const { toast } = useToast();
  const appUrl = "https://studio--resume-sage-iw2hl.us-central1.hosted.app";

  const [isFantasySwitchOn, setIsFantasySwitchOn] = useState(isFantasyMode);
  const [fantasyParams, setFantasyParams] = useState<Pick<FantasyThemeParams, 'adjective' | 'noun' | 'adjectiveIndex' | 'nounIndex'> | null>(
    isFantasyMode && currentAdjective && currentNoun ?
    { adjective: currentAdjective, noun: currentNoun, adjectiveIndex: lastFantasyAdjectiveIndex, nounIndex: lastFantasyNounIndex }
    : null
  );
  const [currentNounEmoji, setCurrentNounEmoji] = useState<string | null>(null);
  const [isLightOn, setIsLightOn] = useState(true);
  const [isHandshaking, setIsHandshaking] = useState(false);

  const [totalFantasyTimeSec, setTotalFantasyTimeSec] = useState(0);
  const [fantasyTimerIntervalId, setFantasyTimerIntervalId] = useState<NodeJS.Timeout | null>(null);
  const [currentSessionStartTimeMs, setCurrentSessionStartTimeMs] = useState<number | null>(null);

  const [isMobileHeaderExpanded, setIsMobileHeaderExpanded] = useState(true);
  const isMobile = useIsMobile();

  const [customPickedColor, setCustomPickedColor] = useState('#FFDAB9'); // Default to PeachPuff
  const [isCustomColorPickerOpen, setIsCustomColorPickerOpen] = useState(false);


  const handleThemeToggle = (checked: boolean) => {
    setIsFantasySwitchOn(checked);
    setIsFantasyModeState(checked);
    if (!checked) {
      setIsPageFontEnlargedState(false);
    }
  };

  const handleFantasyParamsChange = useCallback((params: FantasyThemeParams) => {
    setFantasyParams(params);
    setCurrentAdjectiveState(params.adjective);
    setCurrentNounState(params.noun);
    setLastFantasyAdjectiveIndexState(params.adjectiveIndex);
    setLastFantasyNounIndexState(params.nounIndex);
  }, [setCurrentAdjectiveState, setCurrentNounState, setLastFantasyAdjectiveIndexState, setLastFantasyNounIndexState]);

  const handleEmojiClick = () => {
    if (fantasyParams?.noun === 'Teammate' && !isHandshaking) {
      setIsHandshaking(true);
      addDiscoveredEasterEgg('teammateHandshake');
    } else if (fantasyParams?.noun === 'Explorer') {
      setIsPageFontEnlargedState(!isPageFontEnlarged);
    } else if (fantasyParams?.adjective === 'Night' && fantasyParams?.noun === 'Student') {
      setIsLightOn(!isLightOn);
      addDiscoveredEasterEgg('nightStudentLightToggle');
    }
  };

  const handleAnimationEnd = () => {
    if (fantasyParams?.noun === 'Teammate') {
      setIsHandshaking(false);
    }
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(appUrl);
      toast({
        title: "Link Copied!",
        description: "Profile link copied to clipboard.",
      });
    } catch (err) {
      console.error("Failed to copy link: ", err);
      toast({
        variant: "destructive",
        title: "Copy Failed",
        description: "Could not copy link to clipboard.",
      });
    }
  };

  useEffect(() => {
    setIsFantasySwitchOn(isFantasyMode);
    if (isFantasyMode && currentAdjective && currentNoun && fantasyParams === null) {
        setFantasyParams({
            adjective: currentAdjective,
            noun: currentNoun,
            adjectiveIndex: lastFantasyAdjectiveIndex,
            nounIndex: lastFantasyNounIndex,
        });
    }
  }, [isFantasyMode, currentAdjective, currentNoun, lastFantasyAdjectiveIndex, lastFantasyNounIndex, fantasyParams]);


  useEffect(() => {
    const htmlElement = document.documentElement;
    const bodyElement = document.body;

    ALL_ADJECTIVE_THEME_CLASSES.forEach(theme => htmlElement.classList.remove(theme));
    ALL_BASIC_THEME_CLASSES.forEach(theme => htmlElement.classList.remove(theme));
    ALL_BODY_THEME_CLASSES.forEach(theme => bodyElement.classList.remove(theme));
    NOUN_FONT_OVERRIDE_CLASSES.forEach(fontClass => bodyElement.classList.remove(fontClass));
    NOUN_BODY_EFFECT_CLASSES.forEach(effectClass => bodyElement.classList.remove(effectClass));
    htmlElement.classList.remove('dreamer-header-active');


    setShowStudentBackgroundState(false);
    setIsProgrammerModeActiveState(false);
    setIsCoderModeActiveState(false);
    setIsEnthusiastModeActiveState(false);
    setIsFoolishModeActiveState(false);
    setIsTeammateModeActiveState(false);
    setIsExplorerModeActiveState(false);
    setIsArtistModeActiveState(false);
    setIsCreativeModeActiveState(false);
    setIsDreamerModeActiveState(false);
    setIsLoverModeActiveState(false);


    let adjectiveToReport: string | null = null;
    let nounForContext: string | null = null;
    let nounEmojiForEffect: string | null = null;

    const currentSelectedAdjective = fantasyParams?.adjective;
    const currentSelectedNoun = fantasyParams?.noun;
    const currentSelectedAdjIndex = fantasyParams?.adjectiveIndex;


    if (isFantasySwitchOn && currentSelectedAdjective && currentSelectedNoun) {
      adjectiveToReport = currentSelectedAdjective;
      nounForContext = currentSelectedNoun;

      let themeClassToApply: string | null = null;
      switch (currentSelectedAdjective) {
        case 'Engineering': themeClassToApply = 'theme-engineering'; break;
        case 'World': themeClassToApply = 'theme-world'; break;
        case 'Maths': themeClassToApply = 'theme-maths'; break;
        case 'Creative':
          themeClassToApply = 'theme-creative';
          addDiscoveredEasterEgg('creativeFontHover');
          break;
        case 'Independent': themeClassToApply = 'theme-independent'; break;
        case 'Workaholic': themeClassToApply = 'theme-workaholic'; break;
        case 'Night': themeClassToApply = 'theme-night'; break;
        case 'Hungry':
          themeClassToApply = 'theme-hungry';
          addDiscoveredEasterEgg('hungryFlyingFood');
          break;
        case 'Motivated': themeClassToApply = 'theme-motivated'; break;
        case 'A':
          if (currentSelectedAdjIndex === 8) themeClassToApply = 'theme-minimal';
          else if (currentSelectedAdjIndex === 9) themeClassToApply = 'theme-minimal-deep';
          break;
        case 'Jira': themeClassToApply = 'theme-jira'; break;
        case 'Caffeinated': themeClassToApply = 'theme-coffee'; break;
        default: break;
      }
      if (themeClassToApply) htmlElement.classList.add(themeClassToApply);

      if (currentSelectedAdjective === 'World') {
        bodyElement.classList.add('body-theme-world');
      }

      if (currentSelectedAdjective === 'Creative') {
        setIsCreativeModeActiveState(true);
      }

      if (currentSelectedNoun === 'Dreamer') {
        setIsDreamerModeActiveState(true);
        htmlElement.classList.add('dreamer-header-active');
        addDiscoveredEasterEgg('dreamerGradient');
      }


      let fontClassToApply: string | null = null;
      if (currentSelectedNoun === 'Programmer') {
        fontClassToApply = 'font-override-title';
        setIsProgrammerModeActiveState(true);
        nounEmojiForEffect = '⌨️';
      } else if (currentSelectedNoun === 'Coder') {
        fontClassToApply = 'font-override-code';
        setIsCoderModeActiveState(true);
        addDiscoveredEasterEgg('coderBlinkingCursor');
        nounEmojiForEffect = '💻';
        bodyElement.classList.add('coder-mode-active');
         if (currentSelectedAdjective === 'Night') {
          addDiscoveredEasterEgg('nightCoderShell');
        }
      }
      if (fontClassToApply) bodyElement.classList.add(fontClassToApply);

      if (currentSelectedNoun === 'Student') {
        setShowStudentBackgroundState(!(currentSelectedAdjective === 'Night'));
        nounEmojiForEffect = '🎓';
      } else if (currentSelectedNoun === 'Enthusiast') {
        setIsEnthusiastModeActiveState(true);
        addDiscoveredEasterEgg('enthusiastSparkles');
        nounEmojiForEffect = '✨';
      } else if (currentSelectedNoun === 'Artist') {
        setIsArtistModeActiveState(true);
        addDiscoveredEasterEgg('artistMediaPlayer');
        nounEmojiForEffect = '🎶';
      } else if (currentSelectedNoun === '\'n\' Foolish') {
        setIsFoolishModeActiveState(true);
        addDiscoveredEasterEgg('foolishShake');
        nounEmojiForEffect = '🤪';
        bodyElement.classList.add('foolish-mode-active');
      } else if (currentSelectedNoun === 'Teammate') {
        setIsTeammateModeActiveState(true);
        nounEmojiForEffect = '🤝';
      } else if (currentSelectedNoun === 'Person') {
        nounEmojiForEffect = '👤';
      } else if (currentSelectedNoun === 'Mind') {
        nounEmojiForEffect = '🌌';
      } else if (currentSelectedNoun === 'Marshall') {
        nounEmojiForEffect = '💂';
      } else if (currentSelectedNoun === 'Explorer') {
        setIsExplorerModeActiveState(true);
        nounEmojiForEffect = '🔍';
        if (isPageFontEnlarged) {
          bodyElement.classList.add('body-font-enlarged');
        }
      } else if (currentSelectedNoun === 'Lover') {
        setIsLoverModeActiveState(true);
        if (currentSelectedAdjective === 'Caffeinated') {
          nounEmojiForEffect = '☕️';
        } else {
          nounEmojiForEffect = '💖';
        }
      }


      if (currentSelectedAdjective === 'Night' && currentSelectedNoun === 'Student') {
        nounEmojiForEffect = null;
      }
    } else {
      if (basicTheme === 'greyscale') {
        htmlElement.classList.add('theme-basic-greyscale');
      } else if (basicTheme === 'white') {
        htmlElement.classList.add('theme-basic-white');
      } else if (basicTheme === 'light-blue') {
        htmlElement.classList.add('theme-basic-light-blue');
      } else if (basicTheme === 'pink') {
        htmlElement.classList.add('theme-basic-pink');
      } else if (basicTheme === 'green') {
        htmlElement.classList.add('theme-basic-green');
      } else { // Default
        htmlElement.classList.remove(...ALL_BASIC_THEME_CLASSES); // Ensure default (no basic class) is applied
      }
      setIsPageFontEnlargedState(false);
    }
    setCurrentAdjectiveState(adjectiveToReport);
    setCurrentNounState(nounForContext);
    setCurrentNounEmoji(nounEmojiForEffect);

  }, [
      isFantasySwitchOn, fantasyParams, basicTheme, isPageFontEnlarged, isLightOn,
      setShowStudentBackgroundState, setIsFantasyModeState,
      setIsProgrammerModeActiveState, setIsCoderModeActiveState,
      setIsEnthusiastModeActiveState, setIsFoolishModeActiveState,
      setIsTeammateModeActiveState, setIsExplorerModeActiveState,
      setIsPageFontEnlargedState,
      setIsArtistModeActiveState, setIsCreativeModeActiveState,
      setIsDreamerModeActiveState, setIsLoverModeActiveState,
      setCurrentAdjectiveState, setCurrentNounState,
      setBasicThemeState, addDiscoveredEasterEgg
  ]);


  useEffect(() => {
    let intervalId: NodeJS.Timeout | null = null;

    if (isFantasySwitchOn) {
      if (!currentSessionStartTimeMs) {
        setCurrentSessionStartTimeMs(Date.now());
      }

      if (fantasyTimerIntervalId) {
        clearInterval(fantasyTimerIntervalId);
      }

      intervalId = setInterval(() => {
        const elapsedInCurrentSession = Math.floor((Date.now() - (currentSessionStartTimeMs || Date.now())) / 1000);
        const currentTotalDisplaySeconds = totalFantasyTimeSec + elapsedInCurrentSession;
        const minutes = Math.floor(currentTotalDisplaySeconds / 60);
        const seconds = currentTotalDisplaySeconds % 60;
        setFantasyTimerValueState(`${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`);
      }, 1000);
      setFantasyTimerIntervalId(intervalId);

    } else {
      if (fantasyTimerIntervalId) {
        clearInterval(fantasyTimerIntervalId);
        setFantasyTimerIntervalId(null);
      }
      if (currentSessionStartTimeMs) {
        const sessionDuration = Math.floor((Date.now() - currentSessionStartTimeMs) / 1000);
        setTotalFantasyTimeSec(prevTotal => prevTotal + sessionDuration);
        setCurrentSessionStartTimeMs(null);
      }
    }

    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [isFantasySwitchOn, currentSessionStartTimeMs, totalFantasyTimeSec, setFantasyTimerValueState]);


  useEffect(() => {
    if (!isFantasySwitchOn) {
        setIsPageFontEnlargedState(false);
    }
  }, [isFantasySwitchOn, setIsPageFontEnlargedState]);

  useEffect(() => {
    if (!isCreativeModeActive) {
        document.querySelectorAll('[data-applied-creative-font]').forEach(el => {
            const htmlEl = el as HTMLElement;
            if (htmlEl.dataset.appliedCreativeFont) {
                htmlEl.classList.remove(htmlEl.dataset.appliedCreativeFont);
                delete htmlEl.dataset.appliedCreativeFont;
            }
        });
        return;
    }

    const handleMouseOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (target && target.classList) {
        const validTags = ['P', 'LI', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'SPAN', 'A', 'DIV'];
        let currentTarget: HTMLElement | null = target;
        let applyEffect = false;
        while(currentTarget && currentTarget !== document.body) {
          if (validTags.includes(currentTarget.tagName) && !currentTarget.closest('button') && !currentTarget.closest('.no-font-effect')) {
            applyEffect = true;
            break;
          }
          currentTarget = currentTarget.parentElement;
        }

        if (applyEffect && currentTarget) {
          if (currentTarget.dataset.appliedCreativeFont) {
            currentTarget.classList.remove(currentTarget.dataset.appliedCreativeFont);
          }
          const randomFontClass = CREATIVE_FONT_EFFECT_CLASSES[Math.floor(Math.random() * CREATIVE_FONT_EFFECT_CLASSES.length)];
          currentTarget.classList.add(randomFontClass);
          currentTarget.dataset.appliedCreativeFont = randomFontClass;
        }
      }
    };

    const handleMouseOut = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
       if (target && target.classList && target.dataset.appliedCreativeFont) {
        target.classList.remove(target.dataset.appliedCreativeFont);
        delete target.dataset.appliedCreativeFont;
      } else {
         let parentWithFont = target.closest<HTMLElement>('[data-applied-creative-font]');
         if(parentWithFont && parentWithFont.dataset.appliedCreativeFont){
            parentWithFont.classList.remove(parentWithFont.dataset.appliedCreativeFont);
            delete parentWithFont.dataset.appliedCreativeFont;
         }
      }
    };

    document.body.addEventListener('mouseover', handleMouseOver);
    document.body.addEventListener('mouseout', handleMouseOut);

    return () => {
      document.body.removeEventListener('mouseover', handleMouseOver);
      document.body.removeEventListener('mouseout', handleMouseOut);
      document.querySelectorAll('[data-applied-creative-font]').forEach(el => {
        const htmlEl = el as HTMLElement;
        if (htmlEl.dataset.appliedCreativeFont) {
            htmlEl.classList.remove(htmlEl.dataset.appliedCreativeFont);
            delete htmlEl.dataset.appliedCreativeFont;
        }
      });
    };
  }, [isCreativeModeActive]);

  const isWhiteBasicThemeActive = !isFantasyMode && basicTheme === 'white';

  return (
    <header className={cn(
        "bg-primary text-primary-foreground sticky top-0 z-40",
        "py-2 sm:py-2",
        isWhiteBasicThemeActive ? "border-b border-foreground shadow-none" : "shadow-md",
        isDreamerModeActive && "dreamer-header-active"
      )}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div className="flex items-center justify-between w-full md:w-auto mb-2 md:mb-0">
            <div className="flex items-center">
               <Button
                variant="ghost"
                size="icon"
                onClick={handleShare}
                className="mr-1 text-primary-foreground hover:bg-primary-foreground/10 no-font-effect no-shake h-6 w-6 sm:h-7 sm:w-7 p-0.5 sm:p-1"
                aria-label="Copy link"
                title="Copy link"
              >
                <Share2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </Button>
              <Link href="/" className={cn(
                  "font-title font-bold hover:opacity-90 transition-opacity app-header-title-text no-font-effect",
                  "text-base sm:text-lg"
                 )} passHref>
                Codex Orso
              </Link>
              {isFantasySwitchOn && (
                <div className={cn(
                    "ml-1.5 sm:ml-2 flex items-center text-primary-foreground/80 no-font-effect",
                    "text-xs"
                    )}>
                  <Hourglass className={cn(
                      "mr-0.5 sm:mr-1",
                      "h-2.5 w-2.5 sm:h-3 sm:w-3"
                      )} />
                  <span>{fantasyTimerValue}</span>
                </div>
              )}
            </div>
            {isMobile && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMobileHeaderExpanded(!isMobileHeaderExpanded)}
                className="text-primary-foreground hover:bg-primary-foreground/10 no-font-effect no-shake h-7 w-7 p-1 md:hidden"
                aria-label={isMobileHeaderExpanded ? "Collapse header controls" : "Expand header controls"}
              >
                {isMobileHeaderExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
              </Button>
            )}
          </div>

          {(!isMobile || isMobileHeaderExpanded) && (
            <div className={cn(
                "flex flex-col items-center md:flex-row md:items-center md:space-x-2 md:relative mt-2 md:mt-0",
                (isFantasySwitchOn && currentAdjective === 'Night' && currentNoun === 'Student') ? "md:pr-24" : "md:pr-16"
              )}>
              {!isFantasySwitchOn && (
                <div className="flex items-center space-x-1 mr-0 md:mr-2 mb-2 md:mb-0 no-font-effect">
                  {/* <Popover open={isCustomColorPickerOpen} onOpenChange={setIsCustomColorPickerOpen}>
                    <PopoverTrigger asChild>
                      <button
                        title="Custom Color Picker"
                        className={cn(
                          "h-5 w-5 rounded-full border-2 cursor-pointer transition-all",
                          // Add a distinct border if it's "active" or being configured
                          isCustomColorPickerOpen ? 'border-primary-foreground ring-2 ring-primary-foreground ring-offset-2 ring-offset-primary' : 'border-primary-foreground/50 hover:opacity-80'
                        )}
                        style={{ backgroundColor: customPickedColor }}
                        aria-label="Open custom color picker"
                      >
                        <Palette className="h-3 w-3 text-black/50 m-auto" />
                      </button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                       <CustomColorPickerBoard 
                          currentColor={customPickedColor}
                          onColorChange={setCustomPickedColor}
                       />
                    </PopoverContent>
                  </Popover> */}

                  <button
                    title="Default Theme"
                    onClick={() => setBasicThemeState('default')}
                    className={cn(
                      "h-5 w-5 rounded-full border-2 cursor-pointer transition-all bg-[#6495ED]", // Default Blue
                      basicTheme === 'default' ? 'border-primary-foreground ring-2 ring-primary-foreground ring-offset-2 ring-offset-primary' : 'border-transparent hover:opacity-80'
                    )}
                    aria-pressed={basicTheme === 'default'}
                  />
                   <button
                    title="Light Blue Theme"
                    onClick={() => setBasicThemeState('light-blue')}
                    className={cn(
                      "h-5 w-5 rounded-full border-2 cursor-pointer transition-all",
                      basicTheme === 'light-blue' ? 'border-primary-foreground ring-2 ring-primary-foreground ring-offset-2 ring-offset-primary' : 'border-transparent hover:opacity-80'
                    )}
                    style={{ backgroundColor: '#C1D9F7' }} // Light Blue
                    aria-pressed={basicTheme === 'light-blue'}
                  />
                  <button
                    title="Pink Theme"
                    onClick={() => setBasicThemeState('pink')}
                     className={cn(
                      "h-5 w-5 rounded-full border-2 cursor-pointer transition-all",
                      basicTheme === 'pink' ? 'border-primary-foreground ring-2 ring-primary-foreground ring-offset-2 ring-offset-primary' : 'border-transparent hover:opacity-80'
                    )}
                    style={{ backgroundColor: '#FFB6C1' }} // Light Pink
                    aria-pressed={basicTheme === 'pink'}
                  />
                  <button
                    title="Green Theme"
                    onClick={() => setBasicThemeState('green')}
                    className={cn(
                      "h-5 w-5 rounded-full border-2 cursor-pointer transition-all",
                      basicTheme === 'green' ? 'border-primary-foreground ring-2 ring-primary-foreground ring-offset-2 ring-offset-primary' : 'border-transparent hover:opacity-80'
                    )}
                    style={{ backgroundColor: '#90EE90' }} // Light Green
                    aria-pressed={basicTheme === 'green'}
                  />
                  <button
                    title="Greyscale Theme"
                    onClick={() => setBasicThemeState('greyscale')}
                    className={cn(
                      "h-5 w-5 rounded-full border-2 cursor-pointer transition-all",
                      basicTheme === 'greyscale' ? 'border-primary-foreground ring-2 ring-primary-foreground ring-offset-2 ring-offset-primary' : 'border-transparent hover:opacity-80',
                      "bg-neutral-500"
                    )}
                    aria-pressed={basicTheme === 'greyscale'}
                  />
                  <button
                    title="Newspaper Theme"
                    onClick={() => setBasicThemeState('white')}
                    className={cn(
                      "h-5 w-5 rounded-full border-2 cursor-pointer transition-all",
                      basicTheme === 'white' ? 'border-black ring-2 ring-black ring-offset-2 ring-offset-primary' : 'border-neutral-700 hover:opacity-80',
                      "bg-white"
                    )}
                    aria-pressed={basicTheme === 'white'}
                  />
                </div>
              )}
              <div className="flex items-center space-x-2 mb-2 md:mb-0">
                <Label
                  htmlFor="theme-toggle"
                  className={`text-sm font-medium cursor-pointer no-font-effect ${!isFantasySwitchOn ? 'opacity-100' : 'opacity-70'}`}
                >
                  Basic
                </Label>
                <Switch
                  id="theme-toggle"
                  checked={isFantasySwitchOn}
                  onCheckedChange={handleThemeToggle}
                  aria-label={isFantasySwitchOn ? "Switch to Basic mode" : "Switch to Fantasy mode"}
                  className="no-font-effect"
                />
                <Label
                  htmlFor="theme-toggle"
                  className={`text-sm font-medium cursor-pointer no-font-effect ${isFantasySwitchOn ? 'opacity-100' : 'opacity-70'}`}
                >
                  Fantasy
                </Label>
              </div>

              {isFantasySwitchOn && (
                <div className="flex flex-col items-center md:flex-row md:items-center md:space-x-2">
                  <div className="mt-2 md:mt-0">
                    <FantasySelector
                      onThemeParamsChange={handleFantasyParamsChange}
                      initialAdjectiveIndex={lastFantasyAdjectiveIndex}
                      initialNounIndex={lastFantasyNounIndex}
                    />
                  </div>
                  <div
                    className="mt-2 md:mt-0 md:absolute md:top-1/2 md:right-4 md:transform md:-translate-y-1/2 cursor-pointer no-font-effect"
                    title={fantasyParams?.noun || ""}
                    onClick={handleEmojiClick}
                    onAnimationEnd={handleAnimationEnd}
                  >
                    {currentAdjective === 'Night' && currentNoun === 'Student' ? (
                      <span className="flex items-center space-x-1">
                        <button
                          onClick={(e) => {
                              e.stopPropagation();
                              setIsLightOn(!isLightOn);
                              addDiscoveredEasterEgg('nightStudentLightToggle');
                          }}
                          className="text-3xl text-primary-foreground opacity-75 hover:opacity-100 transition-opacity focus:outline-none no-shake p-0 bg-transparent border-none no-font-effect"
                          aria-label={isLightOn ? "Turn light off" : "Turn light on"}
                        >
                          <span key={isLightOn ? 'light-on' : 'light-off'} className="animate-fade-in">
                            {isLightOn ? '💡' : '🕯️'}
                          </span>
                        </button>
                        <span
                          key={isLightOn ? 'books' : 'bed'}
                          className="text-3xl text-primary-foreground opacity-75 animate-fade-in"
                          aria-label={isLightOn ? 'Studying' : 'Sleeping'}
                        >
                          {isLightOn ? '📚' : '🛌'}
                        </span>
                      </span>
                    ) : currentNounEmoji ? (
                      <span
                        key={`${currentNounEmoji}-${fantasyParams?.noun || ''}-${isHandshaking}`}
                        className={`text-3xl text-primary-foreground opacity-75 animate-fade-in ${fantasyParams?.noun === 'Teammate' && isHandshaking ? 'animate-handshake' : ''}`}
                        aria-label={fantasyParams?.noun || ""}
                      >
                        {currentNounEmoji}
                      </span>
                    ) : null}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
