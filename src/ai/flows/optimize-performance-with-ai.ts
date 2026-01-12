'use server';

/**
 * @fileOverview A flow that optimizes device performance using AI by identifying and suggesting
 * closing background apps to improve gaming framerates.
 *
 * - optimizePerformance - A function that optimizes performance.
 * - OptimizePerformanceInput - The input type for the optimizePerformance function.
 * - OptimizePerformanceOutput - The return type for the optimizePerformance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizePerformanceInputSchema = z.object({
  currentRunningApps: z
    .string()
    .describe('A list of currently running apps on the user device.'),
});
export type OptimizePerformanceInput = z.infer<
  typeof OptimizePerformanceInputSchema
>;

const OptimizePerformanceOutputSchema = z.object({
  suggestedAppsToClose: z
    .string()
    .describe(
      'A list of apps suggested to close to improve performance during gaming sessions.'
    ),
  estimatedPerformanceBoost: z
    .string()
    .describe('An estimate of the performance boost after closing the apps.'),
});
export type OptimizePerformanceOutput = z.infer<
  typeof OptimizePerformanceOutputSchema
>;

export async function optimizePerformance(
  input: OptimizePerformanceInput
): Promise<OptimizePerformanceOutput> {
  return optimizePerformanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizePerformancePrompt',
  input: {schema: OptimizePerformanceInputSchema},
  output: {schema: OptimizePerformanceOutputSchema},
  prompt: `You are an AI assistant that helps users optimize their device performance for gaming.

  Based on the list of currently running apps on the user's device, suggest which apps to close to improve performance during gaming sessions.

  Also, provide an estimate of the performance boost after closing the apps.

Current Running Apps: {{{currentRunningApps}}}

Output:
Suggested Apps to Close: 
Estimated Performance Boost: `,
});

const optimizePerformanceFlow = ai.defineFlow(
  {
    name: 'optimizePerformanceFlow',
    inputSchema: OptimizePerformanceInputSchema,
    outputSchema: OptimizePerformanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
