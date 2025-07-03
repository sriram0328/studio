// VisualAidGenerator.ts
'use server';

/**
 * @fileOverview Generates blackboard-friendly, 4-step drawing guides from text prompts.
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
  mediaUrl: z.string().describe('The data URI of the generated image, which contains the 4-step guide.'),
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
    const guidePrompt = `A simple, 4-step, blackboard-friendly, minimalist line-art drawing tutorial for children on how to draw: '${input.prompt}'. The output must be a single image containing four distinct panels, clearly numbered 1 to 4. Each panel should show a progressive step in the drawing process, starting from basic shapes and ending with the final drawing. The style should be extremely simple, like a sketch on a whiteboard.`;
    
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.0-flash-preview-image-generation',
      prompt: guidePrompt,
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
