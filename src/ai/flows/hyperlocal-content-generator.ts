'use server';
/**
 * @fileOverview Generates culturally relevant stories in the local language.
 *
 * - generateHyperlocalContent - A function that handles the content generation process.
 * - GenerateHyperlocalContentInput - The input type for the generateHyperlocalContent function.
 * - GenerateHyperlocalContentOutput - The return type for the generateHyperlocalContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateHyperlocalContentInputSchema = z.object({
  prompt: z.string().describe('The prompt for the story in the local language.'),
  language: z.string().describe('The local language of the prompt.'),
});
export type GenerateHyperlocalContentInput = z.infer<typeof GenerateHyperlocalContentInputSchema>;

const GenerateHyperlocalContentOutputSchema = z.object({
  story: z.string().describe('The generated story in the local language.'),
});
export type GenerateHyperlocalContentOutput = z.infer<typeof GenerateHyperlocalContentOutputSchema>;

export async function generateHyperlocalContent(
  input: GenerateHyperlocalContentInput
): Promise<GenerateHyperlocalContentOutput> {
  return generateHyperlocalContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateHyperlocalContentPrompt',
  input: {schema: GenerateHyperlocalContentInputSchema},
  output: {schema: GenerateHyperlocalContentOutputSchema},
  prompt: `You are a storyteller specializing in creating culturally relevant stories for children in India.

  Please generate a story in the following language: {{{language}}}.
  The story should be based on the following prompt:
  {{{prompt}}}
  `,
});

const generateHyperlocalContentFlow = ai.defineFlow(
  {
    name: 'generateHyperlocalContentFlow',
    inputSchema: GenerateHyperlocalContentInputSchema,
    outputSchema: GenerateHyperlocalContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
