
'use server';
/**
 * @fileOverview Generates role-play scripts for educational purposes.
 *
 * - generateRolePlayScript - A function that generates a script.
 * - GenerateRolePlayScriptInput - The input type for the function.
 * - GenerateRolePlayScriptOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRolePlayScriptInputSchema = z.object({
  topic: z.string().describe('The main topic or learning objective of the role-play.'),
  characters: z.string().optional().describe('An optional comma-separated list of characters (e.g., "Cashier, Customer").'),
  setting: z.string().optional().describe('The optional setting or context for the role-play (e.g., "At a grocery store").'),
  language: z.string().describe('The language for the script.'),
});
export type GenerateRolePlayScriptInput = z.infer<typeof GenerateRolePlayScriptInputSchema>;

export type GenerateRolePlayScriptOutput = string;

export async function generateRolePlayScript(
  input: GenerateRolePlayScriptInput
): Promise<GenerateRolePlayScriptOutput> {
  return generateRolePlayScriptFlow(input);
}

const scriptPrompt = ai.definePrompt({
  name: 'generateRolePlayScriptPrompt',
  input: {schema: GenerateRolePlayScriptInputSchema},
  prompt: `You are an expert scriptwriter for educational content. Create a short, simple, and clear role-play script for students based on the following details. The script should be easy to perform in a classroom setting.

Topic/Learning Objective: {{{topic}}}
Language: {{{language}}}

{{#if characters}}
Characters: {{{characters}}}
{{/if}}

{{#if setting}}
Setting: {{{setting}}}
{{/if}}

{{#unless characters}}
If characters are not provided, invent a simple and relevant set of characters for the topic.
{{/unless}}

{{#unless setting}}
If a setting is not provided, create an appropriate setting for the topic and characters.
{{/unless}}

The script should have clear dialogue for each character and simple stage directions. Format the output in Markdown.
`,
});

const generateRolePlayScriptFlow = ai.defineFlow(
  {
    name: 'generateRolePlayScriptFlow',
    inputSchema: GenerateRolePlayScriptInputSchema,
    outputSchema: z.string(),
  },
  async (input) => {
    try {
      const response = await scriptPrompt(input);
      return response.text;
    } catch (error) {
      console.error('Role-play script generation failed:', error);
      if (
        error instanceof Error &&
        (error.message.includes('503') || error.message.includes('overloaded'))
      ) {
        throw new Error(
          'The AI model is currently busy. Please try again in a moment.'
        );
      }
      throw new Error(
        'An unexpected error occurred while generating the script. Please try again.'
      );
    }
  }
);
