
"use client";

import { useTheme } from '@/context/theme-context';
import { cn } from '@/lib/utils';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { ClipboardCopy, Linkedin } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Switch } from "@/components/ui/switch";
import { parsePipeSeparatedString, generalInfo } from '@/lib/resume-data';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem
} from "@/components/ui/dropdown-menu";

const EASTER_EGG_TEXTS: { [key: string]: string } = {
  nightCoderShell: "I stumbled upon a secret console terminal, especially at night!",
  enthusiastSparkles: "Clicking around seemed to make ✨things sparkle✨!",
  artistMediaPlayer: "Found some background 🎶 music for my browsing session.",
  dreamerGradient: "The header had a very dreamy, shifting gradient.",
  hungryFlyingFood: "Pretty sure I saw some 🍔 food whizzing by!",
  foolishShake: "Hovering over things made them a bit 🤪 wobbly!",
  teammateHandshake: "The 🤝 emoji seemed to come alive!",
  creativeFontHover: "The text fonts seemed to magically change as I hovered over them!",
  coderBlinkingCursor: "Those blinking cursors next to the text gave it a real retro coder vibe!",
  nightStudentLightToggle: "I helped the sleepy student switch between studying and resting!"
};

const FANTASY_TIMER_PLACEHOLDER_TEXT = "(actual time will be copied here into the clipboard)";

export function AppFooter() {
  const themeContext = useTheme();
  const {
    isFantasyMode,
    basicTheme,
    currentAdjective,
    currentNoun,
    fantasyTimerValue,
    discoveredEasterEggs
  } = themeContext;

  const isWhiteBasicThemeActive = !isFantasyMode && basicTheme === 'white';
  const { toast } = useToast();
  const linkedInUrl = "https://www.linkedin.com/in/orso-d-a2a239144/";

  const [message, setMessage] = useState("");
  const [userCustomMessage, setUserCustomMessage] = useState("");
  const [useAutoMessage, setUseAutoMessage] = useState(true);
  const [isRecruiter, setIsRecruiter] = useState(false);

  const [selectedCompanyOption, setSelectedCompanyOption] = useState<string>('');
  const [otherCompanyText, setOtherCompanyText] = useState('');

  const [selectedRoles, setSelectedRoles] = useState<string[]>([]);
  const [otherRoleText, setOtherRoleText] = useState('');
  const desiredRolesList = parsePipeSeparatedString(generalInfo["Desired Roles"]);


  const [commitSha, setCommitSha] = useState('');

  useEffect(() => {
    const sha = process.env.NEXT_PUBLIC_COMMIT_SHA;
    if (sha) {
      setCommitSha(sha.substring(0, 7));
    }
  }, []);

  const handleRoleToggle = (role: string) => {
    setSelectedRoles(prev =>
      prev.includes(role) ? prev.filter(r => r !== role) : [...prev, role]
    );
  };

  const getRolesDropdownTriggerText = () => {
    const allDisplayRoles = [...selectedRoles];
    if (otherRoleText.trim()) {
      const otherRolesArray = otherRoleText.split(',').map(r => r.trim()).filter(r => r);
      allDisplayRoles.push(...otherRolesArray);
    }
    if (allDisplayRoles.length === 0) return "Select Target Role(s)";
    const text = `Targeting: ${allDisplayRoles.join(', ')}`;
    return text.length > 35 ? `${text.substring(0, 32)}...` : text;
  };

  const getCompanyDropdownTriggerText = () => {
    if (selectedCompanyOption === 'client') {
      return "Hiring for: a Client";
    }
    if (selectedCompanyOption === 'other' && otherCompanyText.trim()) {
      const text = `Hiring for: ${otherCompanyText.trim()}`;
      return text.length > 35 ? `${text.substring(0, 32)}...` : text;
    }
    return "Select Company Type";
  };


  useEffect(() => {
    if (!useAutoMessage) {
      return;
    }

    let baseGreeting = "Hello Orso, I came across your profile on the Codex Orso app";
    let completeGreeting = baseGreeting;

    if (isRecruiter) {
      let recruiterSpecificPart = "and I'm interested in discussing a potential opportunity";
      if (selectedCompanyOption === 'client') {
        recruiterSpecificPart += ` at a client`;
      } else if (selectedCompanyOption === 'other' && otherCompanyText.trim()) {
        recruiterSpecificPart += ` at ${otherCompanyText.trim()}`;
      }

      const allSelectedTargetRoles = [...selectedRoles];
      if (otherRoleText.trim()) {
        const otherRolesArray = otherRoleText.split(',').map(r => r.trim()).filter(r => r);
        allSelectedTargetRoles.push(...otherRolesArray);
      }
      if (allSelectedTargetRoles.length > 0) {
        recruiterSpecificPart += ` for the following role(s): ${allSelectedTargetRoles.join(', ')}`;
      }
      completeGreeting += ` ${recruiterSpecificPart}. Please let me know if you're available for a chat.`;
    } else {
      completeGreeting += ", and I'd like to get in touch.";
    }

    let themeName;
    if (isFantasyMode) {
      themeName = `"${currentAdjective || 'N/A'} ${currentNoun || 'N/A'}"`;
    } else {
      if (basicTheme === 'white') {
        themeName = "Newspaper";
      } else {
        const capitalizedBasicThemeName = basicTheme.charAt(0).toUpperCase() + basicTheme.slice(1);
        themeName = `Basic ${capitalizedBasicThemeName}`;
      }
    }

    let funFactText = `Fun fact for you, Orso! I was on Codex theme ${themeName}`;

    if (fantasyTimerValue !== "00:00") {
      funFactText += ` and used Fantasy themes for a total of ${FANTASY_TIMER_PLACEHOLDER_TEXT}.`;
    } else {
      funFactText += ".";
    }

    const discoveredEggsArray = Array.from(discoveredEasterEggs);
    let eggsFunFactPart = "";
    if (discoveredEggsArray.length === 0) {
      eggsFunFactPart = `\n...and I didn't find any of the Easter eggs.`;
    } else if (discoveredEggsArray.length === 1) {
      const eggMessage = EASTER_EGG_TEXTS[discoveredEggsArray[0]] || "a cool feature";
      eggsFunFactPart = `\n...and ${eggMessage}`;
    } else {
      eggsFunFactPart = `\n...and I discovered the following Easter eggs:\n`;
      discoveredEggsArray.forEach(eggId => {
        eggsFunFactPart += `- ${EASTER_EGG_TEXTS[eggId] || 'a neat feature'}\n`;
      });
    }

    setMessage(`${completeGreeting}\n\n${funFactText}${eggsFunFactPart}`);

  }, [
      isFantasyMode,
      basicTheme,
      currentAdjective,
      currentNoun,
      fantasyTimerValue,
      discoveredEasterEggs,
      isRecruiter,
      useAutoMessage,
      selectedRoles,
      otherRoleText,
      selectedCompanyOption,
      otherCompanyText
    ]);


  const handleCopyToClipboard = async () => {
    let textToCopy = message;
    const currentLiveFantasyTimerValue = themeContext.fantasyTimerValue;

    const fullPlaceholderSentence = ` and used Fantasy themes for a total of ${FANTASY_TIMER_PLACEHOLDER_TEXT}.`;
    const themeSentenceEndsWithPeriodRegex = /(Codex theme (("[^"]+"(?! and used Fantasy themes))|Newspaper|Basic \w+))(\.)/;

    if (textToCopy.includes(fullPlaceholderSentence)) {
      if (currentLiveFantasyTimerValue !== "00:00") {
        textToCopy = textToCopy.replace(FANTASY_TIMER_PLACEHOLDER_TEXT, currentLiveFantasyTimerValue);
      } else {
        textToCopy = textToCopy.replace(fullPlaceholderSentence, ".");
      }
    } else if (themeSentenceEndsWithPeriodRegex.test(textToCopy)) {
      if (currentLiveFantasyTimerValue !== "00:00") {
        textToCopy = textToCopy.replace(themeSentenceEndsWithPeriodRegex, `$1 and used Fantasy themes for a total of ${currentLiveFantasyTimerValue}.`);
      }
    }

    if (!textToCopy.trim()) {
      toast({
        variant: "destructive",
        title: "Cannot Copy Empty Message",
        description: "The message area is empty.",
      });
      return;
    }

    try {
      await navigator.clipboard.writeText(textToCopy);
      toast({
        title: "Message Copied!",
        description: "Your message (with theme and Easter egg context) has been copied to the clipboard.",
      });
    } catch (err) {
      console.error('Failed to copy: ', err);
      toast({
        variant: "destructive",
        title: "Copy Failed",
        description: "Could not copy message to clipboard. Please try again.",
      });
    }
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    setMessage(newValue);
    setUserCustomMessage(newValue);
    if (useAutoMessage) {
      setUseAutoMessage(false);
    }
  };

  const handleAutoMessageToggle = (checked: boolean) => {
    setUseAutoMessage(checked);
    if (!checked) {
      if (userCustomMessage) {
         setMessage(userCustomMessage);
      }
    }
  };


  return (
    <footer
      id="app-footer"
      className={cn(
        "bg-secondary text-secondary-foreground py-6 mt-auto relative z-30",
        isWhiteBasicThemeActive ? "border-t border-foreground" : ""
      )}>
      <div className="container mx-auto px-4">
        <div className="text-center text-sm mb-6">
            <p>Copyright © 2025. Code: Google Gemini, Orso De Vero. Data: Orso De Vero. All rights reserved.</p>
            <p className="mt-1">Powered by AI</p>
            {commitSha && <p className="mt-1 text-xs">Version {commitSha}</p>}
        </div>

        <div className={cn(
          "border-t my-6",
          isWhiteBasicThemeActive ? "border-foreground/50" : "border-secondary-foreground/30"
        )} />

        <div className="max-w-xl mx-auto">
           <h3 className="text-xl font-semibold text-center mb-4 text-secondary-foreground/90">
            {isRecruiter ? "Interested in Hiring Me?" : "Want to Get in Touch?"}
          </h3>

          <div className="flex justify-between items-start mb-4 flex-wrap">
            {isRecruiter && (
              <div className="w-full sm:w-1/2 sm:pr-2 mb-4 sm:mb-0 space-y-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal h-10 bg-dropdown text-dropdown-foreground border-dropdown-border hover:bg-dropdown/90">
                      {getCompanyDropdownTriggerText()}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    className="w-72 bg-dropdown text-dropdown-foreground border border-dropdown-border"
                    align="start"
                  >
                    <DropdownMenuLabel className="text-dropdown-foreground">Company Type</DropdownMenuLabel>
                    <DropdownMenuSeparator className="bg-muted" />
                    <DropdownMenuRadioGroup value={selectedCompanyOption} onValueChange={setSelectedCompanyOption}>
                      <DropdownMenuRadioItem value="client" className="text-dropdown-foreground focus:bg-dropdown-input data-[state=checked]:text-dropdown-foreground">a Client</DropdownMenuRadioItem>
                      <DropdownMenuRadioItem value="other" className="text-dropdown-foreground focus:bg-dropdown-input data-[state=checked]:text-dropdown-foreground">Other (Specify)</DropdownMenuRadioItem>
                    </DropdownMenuRadioGroup>
                    {selectedCompanyOption === 'other' && (
                      <DropdownMenuItem
                        onSelect={(e) => e.preventDefault()}
                        className="focus:bg-transparent hover:bg-transparent cursor-default p-0 mt-1"
                      >
                        <div className="w-full px-2 space-y-1">
                           <Label htmlFor="other-company-input" className="sr-only">Specify Other Company</Label>
                           <Input
                            id="other-company-input"
                            placeholder="Specify company name..."
                            value={otherCompanyText}
                            onChange={(e) => setOtherCompanyText(e.target.value)}
                            onClick={(e) => e.stopPropagation()}
                            onKeyDown={(e) => e.stopPropagation()}
                            className="h-8 text-sm bg-dropdown-input text-dropdown-input-foreground border border-dropdown-input-border placeholder:text-dropdown-input-foreground/60 focus:ring-ring"
                          />
                        </div>
                      </DropdownMenuItem>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal h-10 bg-dropdown text-dropdown-foreground border-dropdown-border hover:bg-dropdown/90">
                      {getRolesDropdownTriggerText()}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    className="w-72 bg-dropdown text-dropdown-foreground border border-dropdown-border"
                    align="start"
                  >
                    <DropdownMenuLabel className="text-dropdown-foreground">Orso is interested in:</DropdownMenuLabel>
                    <DropdownMenuSeparator className="bg-muted" />
                    {desiredRolesList.map((role) => (
                      <DropdownMenuCheckboxItem
                        key={role}
                        checked={selectedRoles.includes(role)}
                        onCheckedChange={() => handleRoleToggle(role)}
                        onSelect={(e) => e.preventDefault()}
                        className="text-dropdown-foreground focus:bg-dropdown-input data-[state=checked]:text-dropdown-foreground"
                      >
                        {role}
                      </DropdownMenuCheckboxItem>
                    ))}
                    <DropdownMenuSeparator className="bg-muted" />
                    <DropdownMenuItem
                      onSelect={(e) => e.preventDefault()}
                      className="focus:bg-transparent hover:bg-transparent cursor-default p-0 mt-1"
                    >
                      <div className="w-full px-2 space-y-1">
                        <Label htmlFor="other-role-input" className="sr-only">Other (Specify Role):</Label>
                        <Input
                          id="other-role-input"
                          placeholder="Custom role(s), comma-separated..."
                          value={otherRoleText}
                          onChange={(e) => setOtherRoleText(e.target.value)}
                          onClick={(e) => e.stopPropagation()}
                          onKeyDown={(e) => e.stopPropagation()}
                          className="h-8 text-sm bg-dropdown-input text-dropdown-input-foreground border border-dropdown-input-border placeholder:text-dropdown-input-foreground/60 focus:ring-ring"
                        />
                      </div>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            )}

            <div className={cn(
                "flex flex-col items-end space-y-2 w-full sm:pl-2",
                isRecruiter ? "sm:w-1/2" : "sm:w-auto sm:ml-auto"
              )}>
              <div className="flex items-center space-x-2">
                <Label htmlFor="auto-message-toggle" className="text-xs text-secondary-foreground/80">
                  Auto-generate message
                </Label>
                <Switch
                  id="auto-message-toggle"
                  checked={useAutoMessage}
                  onCheckedChange={handleAutoMessageToggle}
                  aria-label="Toggle auto-generated message"
                />
              </div>
              <div className="flex items-center space-x-2">
                <Label htmlFor="recruiter-toggle" className="text-xs text-secondary-foreground/80">
                  I am a recruiter
                </Label>
                <Switch
                  id="recruiter-toggle"
                  checked={isRecruiter}
                  onCheckedChange={setIsRecruiter}
                  aria-label="Toggle if you are a recruiter"
                />
              </div>
            </div>
          </div>


          <div className="space-y-4">
            <div>
              <Textarea
                id="hireMeMessage"
                name="message"
                value={message}
                onChange={handleTextareaChange}
                rows={10}
                className="mt-1 bg-background/80 text-foreground placeholder:text-muted-foreground"
                placeholder="Your message will appear here..."
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                variant="secondary"
                onClick={handleCopyToClipboard}
                className="w-full sm:flex-1 no-shake"
              >
                <ClipboardCopy className="mr-2 h-4 w-4" /> Copy Message
              </Button>
              <Button asChild variant="default" className="w-full sm:flex-1 no-shake">
                <a href={linkedInUrl} target="_blank" rel="noopener noreferrer">
                  <Linkedin className="mr-2 h-4 w-4" /> Contact on LinkedIn
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
