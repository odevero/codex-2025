
'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a summary of a resume.
 *
 * The flow takes resume text as input and returns a concise summary of the resume.
 * - generateResumeSummary - A function that calls the generateResumeSummaryFlow with the input.
 * - GenerateResumeSummaryInput - The input type for the generateResumeSummary function.
 * - GenerateResumeSummaryOutput - The return type for the generateResumeSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateResumeSummaryInputSchema = z.object({
  resumeText: z.string().describe('The text content of the resume.'),
});

export type GenerateResumeSummaryInput = z.infer<
  typeof GenerateResumeSummaryInputSchema
>;

const GenerateResumeSummaryOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the resume.'),
});

export type GenerateResumeSummaryOutput = z.infer<
  typeof GenerateResumeSummaryOutputSchema
>;

export async function generateResumeSummary(
  input: GenerateResumeSummaryInput
): Promise<GenerateResumeSummaryOutput> {
  return generateResumeSummaryFlow(input);
}

const generateResumeSummaryPrompt = ai.definePrompt({
  name: 'generateResumeSummaryPrompt',
  input: {schema: GenerateResumeSummaryInputSchema},
  output: {schema: GenerateResumeSummaryOutputSchema},
  prompt: `You are an expert resume summarizer. Please provide a concise summary of the following resume text:\n\n{{{resumeText}}}`,
});

const generateResumeSummaryFlow = ai.defineFlow(
  {
    name: 'generateResumeSummaryFlow',
    inputSchema: GenerateResumeSummaryInputSchema,
    outputSchema: GenerateResumeSummaryOutputSchema,
  },
  async input => {
    try {
      const {output} = await generateResumeSummaryPrompt(input);
      if (output) {
        return output;
      }
    } catch (error) {
      console.error('Error in generateResumeSummaryFlow:', error);
    }
    // Return a default response matching the schema if output is null/undefined or an error occurs
    return { summary: "I encountered an issue trying to generate the summary. Please try again." };
  }
);
