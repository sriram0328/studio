
'use server';
/**
 * @fileOverview AI agents for providing curriculum information for various educational boards.
 *
 * - generateSyllabus - Generates the syllabus for a given class, subject, and board.
 * - searchTexasrtbook - Searches for a topic within a specific textbook for a given board.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// 1. Syllabus Generation
// -----------------------

const SyllabusInputSchema = z.object({
  board: z.string().describe('The educational board (e.g., "NCERT", "AP SCERT").'),
  className: z.string().describe('The class for the syllabus (e.g., "Class 9").'),
  subject: z.string().describe('The subject for the syllabus (e.g., "Science").'),
});
export type SyllabusInput = z.infer<typeof SyllabusInputSchema>;

export type SyllabusOutput = string;

export async function generateSyllabus(input: SyllabusInput): Promise<SyllabusOutput> {
  return generateSyllabusFlow(input);
}

const syllabusPrompt = ai.definePrompt({
    name: 'generateSyllabusPrompt',
    input: {schema: SyllabusInputSchema},
    prompt: `You are an expert on Indian education systems. Your task is to provide the detailed and accurate syllabus for the specified board.
    
    Generate the syllabus for:
    - Board: {{{board}}}
    - Class: {{{className}}}
    - Subject: {{{subject}}}
    
    Structure the output clearly using Markdown formatting. Use headings for units and bullet points for topics within each unit. Base your answer only on the official, published curriculum for the specified board.`,
});

const generateSyllabusFlow = ai.defineFlow(
  {
    name: 'generateSyllabusFlow',
    inputSchema: SyllabusInputSchema,
    outputSchema: z.string(),
  },
  async (input) => {
    try {
      const response = await syllabusPrompt(input);
      return response.text;
    } catch (error) {
      console.error('Syllabus generation failed:', error);
      if (error instanceof Error && (error.message.includes('503') || error.message.includes('overloaded'))) {
        throw new Error('The AI model is currently busy. Please try again in a moment.');
      }
      throw new Error('An unexpected error occurred while generating the syllabus.');
    }
  }
);


// 2. Textbook Search
// --------------------

const TextbookSearchInputSchema = z.object({
  board: z.string().describe('The educational board (e.g., "NCERT", "AP SCERT").'),
  className: z.string().describe('The class of the textbook (e.g., "Class 10").'),
  subject: z.string().describe('The subject of the textbook (e.g., "Social Science").'),
  query: z.string().describe('The user\'s question or topic to search for (e.g., "What was the Non-Cooperation Movement?").'),
});
export type TextbookSearchInput = z.infer<typeof TextbookSearchInputSchema>;

export type TextbookSearchOutput = string;

export async function searchNcertTextbook(input: TextbookSearchInput): Promise<TextbookSearchOutput> {
  return searchTextbookFlow(input);
}

const textbookSearchPrompt = ai.definePrompt({
    name: 'searchTextbookPrompt',
    input: {schema: TextbookSearchInputSchema},
    prompt: `You are an AI assistant with expert knowledge of all official textbooks for the specified Indian educational board. Your role is to answer user questions as if you are looking up the information directly from the specified textbook. Your answers must be based *only* on the content found within that book.

    Reference Textbook Board:
    - Board: {{{board}}}
    - Class: {{{className}}}
    - Subject: {{{subject}}}
    
    User's Query:
    "{{{query}}}"
    
    Based *only* on the content of the specified textbook for the given board, provide a clear, accurate, and detailed explanation that answers the user's query. The explanation should be easy for a student of that class level to understand. Format the answer using Markdown.`,
});

const searchTextbookFlow = ai.defineFlow(
  {
    name: 'searchTextbookFlow',
    inputSchema: TextbookSearchInputSchema,
    outputSchema: z.string(),
  },
  async (input) => {
    try {
      const response = await textbookSearchPrompt(input);
      return response.text;
    } catch (error) {
      console.error('Textbook search failed:', error);
      if (error instanceof Error && (error.message.includes('503') || error.message.includes('overloaded'))) {
        throw new Error('The AI model is currently busy. Please try again in a moment.');
      }
      throw new Error('An unexpected error occurred while searching the textbook.');
    }
  }
);
