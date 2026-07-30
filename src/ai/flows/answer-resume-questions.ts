
'use server';

/**
 * @fileOverview This file defines a Genkit flow for answering questions about a resume.
 *
 * - answerResumeQuestions - A function that accepts a question and resume content and returns an answer.
 * - AnswerResumeQuestionsInput - The input type for the answerResumeQuestions function.
 * - AnswerResumeQuestionsOutput - The return type for the answerResumeQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerResumeQuestionsInputSchema = z.object({
  question: z.string().describe('The question to be answered about the resume.'),
  resumeContent: z.string().describe('The content of the resume.'),
});
export type AnswerResumeQuestionsInput = z.infer<
  typeof AnswerResumeQuestionsInputSchema
>;

const AnswerResumeQuestionsOutputSchema = z.object({
  answer: z.string().describe('The answer to the question about the resume.'),
});
export type AnswerResumeQuestionsOutput = z.infer<
  typeof AnswerResumeQuestionsOutputSchema
>;

export async function answerResumeQuestions(
  input: AnswerResumeQuestionsInput
): Promise<AnswerResumeQuestionsOutput> {
  return answerResumeQuestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerResumeQuestionsPrompt',
  input: {schema: AnswerResumeQuestionsInputSchema},
  output: {schema: AnswerResumeQuestionsOutputSchema},
  prompt: `You are an AI assistant that answers questions about a resume.

  Use the following resume content to answer the question.

  Resume Content:
  {{resumeContent}}

  Question: {{question}}

  Answer: `,
});

const answerResumeQuestionsFlow = ai.defineFlow(
  {
    name: 'answerResumeQuestionsFlow',
    inputSchema: AnswerResumeQuestionsInputSchema,
    outputSchema: AnswerResumeQuestionsOutputSchema,
  },
  async input => {
    try {
      const {output} = await prompt(input);
      if (output) {
        return output;
      }
    } catch (error) {
      console.error('Error in answerResumeQuestionsFlow:', error);
    }
    // Return a default response matching the schema if output is null/undefined or an error occurs
    return { answer: "I encountered an issue trying to answer that question. Please try again." };
  }
);
