// VisualAidGenerator.ts
'use server';

/**
 * @fileOverview Generates blackboard-friendly sketches from text prompts.
 *
 * - generateVisualAid - A function that generates a visual aid.
 * - GenerateVisualAidInput - The input type for the generateVisualAid function.
 * - GenerateVisualAidOutput - The return type for the generateVisualAid function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateVisualAidInputSchema = z.object({
  prompt: z.string().describe('A text prompt describing the item to draw, e.g., \'A simple house\'.'),
});
export type GenerateVisualAidInput = z.infer<typeof GenerateVisualAidInputSchema>;

const GenerateVisualAidOutputSchema = z.object({
  mediaUrl: z.string().describe('The data URI of the generated sketch image.'),
});
export type GenerateVisualAidOutput = z.infer<typeof GenerateVisualAidOutputSchema>;

export async function generateVisualAid(input: GenerateVisualAidInput): Promise<GenerateVisualAidOutput> {
  return generateVisualAidFlow(input);
}

const generateVisualAidFlow = ai.defineFlow(
  {
    name: 'generateVisualAidFlow',
    inputSchema: GenerateVisualAidInputSchema,
    outputSchema: GenerateVisualAidOutputSchema,
  },
  async input => {
    const sketchPrompt = `A simple, blackboard-friendly, minimalist line-art sketch for children of: '${input.prompt}'. The style should be extremely simple, like a sketch on a whiteboard, with clean lines and no color.`;
    
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.0-flash-preview-image-generation',
      prompt: sketchPrompt,
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });

    if (!media?.url) {
      throw new Error('No image was generated.');
    }

    return {
      mediaUrl: media.url,
    };
  }
);
