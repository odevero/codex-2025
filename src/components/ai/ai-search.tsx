
"use client";

import { useState, FormEvent, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Search, AlertTriangle, Wand2, Lightbulb, ClipboardCheck, ChevronUp, ChevronDown, Percent } from 'lucide-react';
import { answerResumeQuestions, AnswerResumeQuestionsOutput } from '@/ai/flows/answer-resume-questions';
import { analyzeJobMatch, AnalyzeJobMatchOutput } from '@/ai/flows/analyze-job-match';
import { generateResumeTextContent } from '@/lib/resume-data';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from '@/components/ui/textarea';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useTheme } from '@/context/theme-context';
import { cn } from '@/lib/utils';
import { useResume } from '@/context/resume-context';

const problematicFantasyAdjectives = ['Independent', 'Workaholic', 'Hungry', 'Motivated', 'Caffeinated'];

export function AISearch() {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState<AnswerResumeQuestionsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [jobAdText, setJobAdText] = useState('');
  const [jobAdAnalysisResult, setJobAdAnalysisResult] = useState<AnalyzeJobMatchOutput | null>(null);
  const [isAnalyzingJobAd, setIsAnalyzingJobAd] = useState(false);
  const [jobAdError, setJobAdError] = useState<string | null>(null);
  const [jobAdSubmitted, setJobAdSubmitted] = useState(false);
  
  const [activeTab, setActiveTab] = useState("ask");
  const [isOracleContentVisible, setIsOracleContentVisible] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

  const { toast } = useToast();
  const { isFantasyMode, currentAdjective, currentNoun } = useTheme();
  const { resumeData } = useResume(); 

  // Derived variables must be declared after the hooks that provide their dependencies.
  const isNightThemeActive = isFantasyMode && currentAdjective === 'Night';
  const isNightCoderMode = isNightThemeActive && currentNoun === 'Coder';

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleQuestionSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!question.trim()) {
      setError("Please enter a question.");
      return;
    }
    if (!resumeData) {
      setError("Resume data is not available yet. Please wait a moment.");
      return;
    }

    setIsLoading(true);
    setAnswer(null);
    setError(null);

    const currentResumeText = generateResumeTextContent(resumeData);

    try {
      const result = await answerResumeQuestions({
        question,
        resumeContent: currentResumeText,
      });
      setAnswer(result);
      setQuestion(''); // Clear question input after successful submission
    } catch (err) {
      console.error("AI search error:", err);
      setError("Sorry, I couldn't answer that question. Please try again.");
      toast({
        variant: "destructive",
        title: "Search Error",
        description: "An error occurred while trying to answer your question.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleJobAdSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!jobAdText.trim()) {
      setJobAdError("Please paste a job advertisement.");
      return;
    }
    if (!resumeData) {
      setJobAdError("Resume data is not available yet. Please wait a moment.");
      return;
    }

    setIsAnalyzingJobAd(true);
    setJobAdAnalysisResult(null);
    setJobAdError(null);

    const currentResumeText = generateResumeTextContent(resumeData);

    try {
      const result = await analyzeJobMatch({
        jobAdText,
        resumeText: currentResumeText,
      });
      setJobAdAnalysisResult(result);
      setJobAdSubmitted(true); 
    } catch (err) {
      console.error("Job ad analysis error:", err);
      setJobAdError("Sorry, I couldn't analyze the job ad. Please try again.");
      toast({
        variant: "destructive",
        title: "Analysis Error",
        description: "An error occurred while trying to analyze the job advertisement.",
      });
      setJobAdSubmitted(false);
    } finally {
      setIsAnalyzingJobAd(false);
    }
  };
  
  // Base classes for the oracle box, padding is removed for NightCoder mode and handled internally.
  let oracleBoxBaseClasses = "profile-oracle-box w-full max-w-3xl mx-auto shadow-xl transition-opacity duration-700 ease-out sticky top-20 z-30 flex flex-col overflow-hidden";
  if (!isNightCoderMode) {
    oracleBoxBaseClasses = cn(oracleBoxBaseClasses, "p-6 rounded-lg border");
  } else {
    oracleBoxBaseClasses = cn(oracleBoxBaseClasses, "bg-black border-2 border-accent font-mono max-h-[70vh] rounded-md");
  }
  
  let oracleBoxBgClass = 'bg-primary'; 
  let oracleTitleClass = 'text-primary-foreground';
  let oracleDescriptionClass = 'text-primary-foreground opacity-90';
  let oracleToggleButtonClass = 'text-primary-foreground hover:bg-primary-foreground/10 no-shake';
  let askButtonVariant: "secondary" | "outline" | "default" | "ghost" | "link" = "secondary";
  let askButtonExtraClass = "";
  let inputBaseClass = "bg-card text-card-foreground placeholder:text-muted-foreground";
  let tabsListClass = "bg-muted tabs-list-class";
  let tabsTriggerClass = "tabs-trigger-class";
  let resultCardClass = "bg-muted animate-fade-in";
  let resultCardTitleClass = "font-headline text-xl";
  let resultMarkdownClass = "text-foreground/90 prose dark:prose-invert prose-sm sm:prose-base";
  let percentMatchClass = "text-primary";


  if (isFantasyMode && !isNightCoderMode) { // Apply general fantasy styles if not NightCoder
    if (isNightThemeActive) { // Night theme, but not Coder
        oracleBoxBgClass = 'bg-muted';
        oracleTitleClass = 'text-muted-foreground';
        oracleDescriptionClass = 'text-muted-foreground opacity-80'; 
        oracleToggleButtonClass = 'text-muted-foreground hover:bg-muted-foreground/10 no-shake';
        askButtonVariant = "outline";
        askButtonExtraClass = "border-muted-foreground/50 hover:bg-muted-foreground/10 text-muted-foreground";
    } else { // Fantasy mode, but not Night theme
      oracleBoxBgClass = 'bg-accent';
      oracleTitleClass = 'text-accent-foreground';
      oracleDescriptionClass = 'text-accent-foreground opacity-90';
      oracleToggleButtonClass = 'text-accent-foreground hover:bg-accent-foreground/10 no-shake';
      
      const isProblematicAdj = currentAdjective && problematicFantasyAdjectives.includes(currentAdjective);
      if (isProblematicAdj) {
        askButtonVariant = "secondary";
        askButtonExtraClass = ""; // Secondary variant has its own contrast, clear extra class
      } else {
        askButtonVariant = "outline";
        askButtonExtraClass = "border-accent-foreground/50 hover:bg-accent-foreground/10 text-accent-foreground";
      }
    }
  }
  
  const oracleBoxVisibilityClass = isVisible ? 'opacity-100' : 'opacity-0';

  if (isNightCoderMode) {
    return (
      <div className={cn(oracleBoxBaseClasses, oracleBoxVisibilityClass)}>
        {/* Terminal Title Bar */}
        <div className="bg-accent/80 text-black px-3 py-1.5 flex items-center justify-between select-none shrink-0">
          <div className="flex items-center">
            <Wand2 className="mr-2 h-4 w-4" />
            <span className="font-semibold text-sm">Profile Oracle</span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOracleContentVisible(!isOracleContentVisible)}
            className="text-black hover:bg-black/20 h-6 w-6 no-shake p-0"
            aria-label={isOracleContentVisible ? "Collapse Oracle content" : "Expand Oracle content"}
          >
            {isOracleContentVisible ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </Button>
        </div>

        {/* Status Bar */}
        <div className="bg-accent/10 text-accent px-3 py-1 text-xs border-b border-accent/30 shrink-0">
          AI-powered assistant for profile insights and job matching: <span className="text-green-400 font-bold status-ready-blink">READY</span>
        </div>

        {isOracleContentVisible && (
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full flex flex-col overflow-hidden flex-grow">
            {/* Terminal Tabs */}
            <TabsList className="bg-transparent justify-start rounded-none border-b border-accent/30 p-0 shrink-0">
              <TabsTrigger value="ask" className="data-[state=active]:bg-accent data-[state=active]:text-black text-accent/80 rounded-none px-4 py-2 text-xs sm:text-sm data-[state=active]:border-b-2 data-[state=active]:border-b-accent focus-visible:ring-0 focus-visible:ring-offset-0">
                <Lightbulb className="mr-1.5 h-3.5 w-3.5 sm:h-4 sm:w-4" /> Query
              </TabsTrigger>
              <TabsTrigger value="analyzeJobAd" className="data-[state=active]:bg-accent data-[state=active]:text-black text-accent/80 rounded-none px-4 py-2 text-xs sm:text-sm data-[state=active]:border-b-2 data-[state=active]:border-b-accent focus-visible:ring-0 focus-visible:ring-offset-0">
                <ClipboardCheck className="mr-1.5 h-3.5 w-3.5 sm:h-4 sm:w-4" /> Analyze
              </TabsTrigger>
            </TabsList>

            {/* Scrollable Content Area */}
            <div className="flex-grow overflow-y-auto p-3">
              <TabsContent value="ask" className="mt-0 space-y-3">
                <form onSubmit={handleQuestionSubmit} className="flex items-center space-x-2">
                  <span className="text-accent font-semibold text-sm sm:text-base">$ &gt;</span>
                  <Input
                    type="text"
                    value={question}
                    onChange={(e) => { setQuestion(e.target.value); if (error) setError(null); }}
                    placeholder="What are Orso's top skills?"
                    className="flex-grow bg-transparent border-none text-accent placeholder:text-accent/60 focus:ring-0 focus-visible:ring-0 p-0 h-auto text-sm sm:text-base"
                    aria-label="Ask a question about the profile"
                    disabled={isLoading}
                  />
                  <Button type="submit" variant="ghost" size="sm" disabled={isLoading} className="text-accent hover:bg-accent hover:text-black p-1 h-auto no-shake">
                    {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                    <span className="sr-only">Ask</span>
                  </Button>
                </form>

                {error && (
                  <div className="text-red-400 flex items-center text-xs sm:text-sm">
                    <AlertTriangle className="h-3.5 w-3.5 sm:h-4 sm:w-4 mr-2" />
                    <p>{error}</p>
                  </div>
                )}

                {answer && (
                  <div className="text-xs sm:text-sm leading-relaxed">
                    <ReactMarkdown className="prose prose-sm prose-nightcoder max-w-none" remarkPlugins={[remarkGfm]}>
                      {answer.answer}
                    </ReactMarkdown>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="analyzeJobAd" className="mt-0 space-y-3">
                <form onSubmit={handleJobAdSubmit} className="space-y-3">
                  <div>
                    <Textarea
                      value={jobAdText}
                      onChange={(e) => {
                        setJobAdText(e.target.value);
                        if (jobAdError) setJobAdError(null);
                        if (jobAdSubmitted) { setJobAdSubmitted(false); setJobAdAnalysisResult(null); }
                      }}
                      placeholder="Paste job ad text here, then press Ctrl+Enter or click Analyze."
                      className={cn(
                        "bg-black/50 border border-accent/30 text-accent placeholder:text-accent/60 focus:ring-1 focus:ring-accent focus-visible:ring-1 focus-visible:ring-accent p-2 text-xs sm:text-sm rounded-sm",
                        jobAdSubmitted ? "h-16" : "min-h-[100px]"
                      )}
                      aria-label="Job advertisement text"
                      disabled={isAnalyzingJobAd}
                      onKeyDown={(e) => { if (e.ctrlKey && e.key === 'Enter') { e.preventDefault(); handleJobAdSubmit(e as any);}}}
                    />
                  </div>
                  <Button type="submit" variant="outline" disabled={isAnalyzingJobAd} className="border-accent text-accent hover:bg-accent hover:text-black w-full sm:w-auto no-shake text-xs sm:text-sm h-8 sm:h-9">
                    {isAnalyzingJobAd ? <Loader2 className="h-4 w-4 animate-spin" /> : <ClipboardCheck className="h-4 w-4" />}
                    <span className="ml-1.5">Analyze Match (Ctrl+Enter)</span>
                  </Button>
                </form>

                {jobAdError && (
                  <div className="text-red-400 flex items-center text-xs sm:text-sm">
                    <AlertTriangle className="h-3.5 w-3.5 sm:h-4 sm:w-4 mr-2" />
                    <p>{jobAdError}</p>
                  </div>
                )}

                {jobAdAnalysisResult && (
                  <div className="text-xs sm:text-sm leading-relaxed">
                     <div className="flex justify-between items-center mb-1">
                        <p className="text-accent font-semibold">Analysis Result:</p>
                        <div className="flex items-center text-accent font-semibold">
                          <Percent className="h-3.5 w-3.5 sm:h-4 sm:w-4 mr-1"/>
                          {jobAdAnalysisResult.matchPercentage}% Match
                        </div>
                      </div>
                    <ReactMarkdown className="prose prose-sm prose-nightcoder max-w-none" remarkPlugins={[remarkGfm]}>
                      {jobAdAnalysisResult.analysisText}
                    </ReactMarkdown>
                  </div>
                )}
              </TabsContent>
            </div>
          </Tabs>
        )}
      </div>
    );
  }

  // Default rendering for non-NightCoder modes
  return (
    <div className={cn(oracleBoxBaseClasses, oracleBoxBgClass, oracleBoxVisibilityClass)}>
      <div className="mb-4 shrink-0 flex justify-between items-start">
        <div>
          <h2 className={cn(`font-headline text-2xl flex items-center`, oracleTitleClass)}>
            <Wand2 className="mr-2 h-6 w-6" />
            Profile Oracle
          </h2>
          <p className={cn(`text-sm mt-1`, oracleDescriptionClass)}>
            Your AI-powered assistant for profile insights and job matching.
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsOracleContentVisible(!isOracleContentVisible)}
          className={oracleToggleButtonClass}
          aria-label={isOracleContentVisible ? "Collapse Oracle content" : "Expand Oracle content"}
        >
          {isOracleContentVisible ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
        </Button>
      </div>
      
      {isOracleContentVisible && (
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full flex flex-col overflow-hidden flex-grow mt-4">
          <TabsList className={cn("grid w-full grid-cols-2 mb-4 shrink-0", tabsListClass)}>
            <TabsTrigger value="ask" className={cn("text-sm", tabsTriggerClass)}>
              <Lightbulb className="mr-2 h-4 w-4" /> Ask the Profile Oracle
            </TabsTrigger>
            <TabsTrigger value="analyzeJobAd" className={cn("text-sm", tabsTriggerClass)}>
              <ClipboardCheck className="mr-2 h-4 w-4" /> Job Match Analysis
            </TabsTrigger>
          </TabsList>

          <TabsContent value="ask" className="flex-grow overflow-y-auto">
            <form onSubmit={handleQuestionSubmit} className="space-y-4">
              <div className="flex space-x-2">
                <Input
                  type="text"
                  value={question}
                  onChange={(e) => {
                    setQuestion(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="e.g., What are Orso's top skills?"
                  className={cn("flex-grow text-base", inputBaseClass)}
                  aria-label="Ask a question about the profile"
                  disabled={isLoading}
                />
                <Button type="submit" variant={askButtonVariant} disabled={isLoading} className={cn(askButtonExtraClass, "no-shake")}>
                  {isLoading ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <Search className="h-5 w-5" />
                  )}
                  <span className="ml-2 hidden sm:inline">Ask</span>
                </Button>
              </div>
            </form>

            {error && (
              <div className="mt-4 p-3 rounded-md bg-destructive/20 text-destructive-foreground flex items-center">
                <AlertTriangle className="h-5 w-5 mr-2" />
                <p>{error}</p>
              </div>
            )}

            {answer && (
              <Card className={cn("mt-6", resultCardClass)}>
                <CardHeader>
                  <CardTitle className={resultCardTitleClass}>Answer:</CardTitle>
                </CardHeader>
                <CardContent className="max-h-72 overflow-y-auto">
                  <ReactMarkdown className={resultMarkdownClass} remarkPlugins={[remarkGfm]}>
                    {answer.answer}
                  </ReactMarkdown>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="analyzeJobAd" className="flex-grow overflow-y-auto">
            <form onSubmit={handleJobAdSubmit} className="space-y-4">
              <div>
                <Textarea
                  value={jobAdText}
                  onChange={(e) => {
                    setJobAdText(e.target.value);
                    if (jobAdError) setJobAdError(null);
                    if (jobAdSubmitted) {
                      setJobAdSubmitted(false);
                      setJobAdAnalysisResult(null);
                    }
                  }}
                  placeholder="Paste the full job advertisement text here..."
                  className={cn(
                    "text-base transition-all duration-300 ease-in-out",
                    inputBaseClass,
                    jobAdSubmitted ? "h-20" : "min-h-[150px]"
                  )}
                  aria-label="Job advertisement text"
                  disabled={isAnalyzingJobAd}
                />
              </div>
              <Button type="submit" variant={askButtonVariant} disabled={isAnalyzingJobAd} className={cn("w-full sm:w-auto no-shake", askButtonExtraClass)}>
                {isAnalyzingJobAd ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <ClipboardCheck className="h-5 w-5" />
                )}
                <span className="ml-2">Analyze Match</span>
              </Button>
            </form>

            {jobAdError && (
              <div className="mt-4 p-3 rounded-md bg-destructive/20 text-destructive-foreground flex items-center">
                <AlertTriangle className="h-5 w-5 mr-2" />
                <p>{jobAdError}</p>
              </div>
            )}

            {jobAdAnalysisResult && (
              <Card className={cn("mt-6", resultCardClass)}>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle className={resultCardTitleClass}>Analysis Result:</CardTitle>
                    <div className={cn("flex items-center text-lg font-semibold", percentMatchClass)}>
                      <Percent className="h-5 w-5 mr-1.5"/>
                      {jobAdAnalysisResult.matchPercentage}% Match
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="max-h-72 overflow-y-auto">
                   <ReactMarkdown className={resultMarkdownClass} remarkPlugins={[remarkGfm]}>
                    {jobAdAnalysisResult.analysisText}
                  </ReactMarkdown>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}
