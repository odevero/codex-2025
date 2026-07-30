
'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing a job match.
 *
 * The flow takes job ad text and resume text as input, and returns a match
 * percentage and a detailed analysis of the match.
 * - analyzeJobMatch - A function that calls the analyzeJobMatchFlow with the input.
 * - AnalyzeJobMatchInput - The input type for the analyzeJobMatch function.
 * - AnalyzeJobMatchOutput - The return type for the analyzeJobMatch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeJobMatchInputSchema = z.object({
  jobAdText: z.string().describe('The full text of the job advertisement.'),
  resumeText: z.string().describe('The full text content of the resume.'),
});

export type AnalyzeJobMatchInput = z.infer<
  typeof AnalyzeJobMatchInputSchema
>;

const AnalyzeJobMatchOutputSchema = z.object({
  matchPercentage: z
    .number()
    .min(0)
    .max(100)
    .describe(
      'A percentage (0-100) indicating how well the resume matches the job advertisement.'
    ),
  analysisText: z
    .string()
    .describe(
      'A detailed analysis of the job match, including strengths, weaknesses, and key areas of alignment or misalignment. This should be formatted in Markdown.'
    ),
});

export type AnalyzeJobMatchOutput = z.infer<
  typeof AnalyzeJobMatchOutputSchema
>;

export async function analyzeJobMatch(
  input: AnalyzeJobMatchInput
): Promise<AnalyzeJobMatchOutput> {
  return analyzeJobMatchFlow(input);
}

const analyzeJobMatchPrompt = ai.definePrompt({
  name: 'analyzeJobMatchPrompt',
  input: {schema: AnalyzeJobMatchInputSchema},
  output: {schema: AnalyzeJobMatchOutputSchema},
  prompt: `You are an expert HR analyst and resume screener.
Your task is to compare the provided resume with the job advertisement and determine the suitability of the candidate.

Based on your analysis, provide:
1.  A 'matchPercentage' (an integer between 0 and 100) representing how well the resume matches the job requirements.
2.  A detailed 'analysisText' in Markdown format. This analysis should:
    *   Start with a brief overall summary.
    *   Highlight key skills, experiences, and qualifications from the resume that align with the job ad.
    *   Point out any significant gaps, missing qualifications, or areas where the candidate might not fully meet the requirements.
    *   Conclude with an overall assessment.

Be objective and base your analysis strictly on the provided texts.

Job Advertisement:
\`\`\`
{{{jobAdText}}}
\`\`\`

Resume Content:
\`\`\`
{{{resumeText}}}
\`\`\`
`,
});

const analyzeJobMatchFlow = ai.defineFlow(
  {
    name: 'analyzeJobMatchFlow',
    inputSchema: AnalyzeJobMatchInputSchema,
    outputSchema: AnalyzeJobMatchOutputSchema,
  },
  async input => {
    try {
      const {output} = await analyzeJobMatchPrompt(input);
      if (output) {
        return output;
      }
    } catch (error) {
      console.error('Error in analyzeJobMatchFlow:', error);
    }
    // Return a default response matching the schema if output is null/undefined or an error occurs
    return {
      matchPercentage: 0,
      analysisText:
        "I encountered an issue trying to analyze the job match. Please try again. Ensure the job advertisement text is complete and clear.",
    };
  }
);
