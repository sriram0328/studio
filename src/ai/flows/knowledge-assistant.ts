'use server';

/**
 * @fileOverview An AI agent that answers student questions in their local language with analogies.
 *
 * - knowledgeAssistant - A function that answers student questions.
 * - KnowledgeAssistantInput - The input type for the knowledgeAssistant function.
 * - KnowledgeAssistantOutput - The return type for the knowledgeAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const KnowledgeAssistantInputSchema = z.object({
  question: z.string().describe('The question asked by the student.'),
  language: z.string().describe('The language of the question and desired answer.'),
});
export type KnowledgeAssistantInput = z.infer<typeof KnowledgeAssistantInputSchema>;

const KnowledgeAssistantOutputSchema = z.object({
  answer: z.string().describe('The answer to the question, with an analogy.'),
});
export type KnowledgeAssistantOutput = z.infer<typeof KnowledgeAssistantOutputSchema>;

export async function knowledgeAssistant(input: KnowledgeAssistantInput): Promise<KnowledgeAssistantOutput> {
  return knowledgeAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'knowledgeAssistantPrompt',
  input: {schema: KnowledgeAssistantInputSchema},
  output: {schema: KnowledgeAssistantOutputSchema},
  prompt: `You are Sriha, a friendly and helpful AI co-teacher. You answer questions from students in their local language.  You should always provide a simple answer with an analogy to help the student understand the concept.

Question: {{{question}}}
Language: {{{language}}}

Answer:
`,
});

const knowledgeAssistantFlow = ai.defineFlow(
  {
    name: 'knowledgeAssistantFlow',
    inputSchema: KnowledgeAssistantInputSchema,
    outputSchema: KnowledgeAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
