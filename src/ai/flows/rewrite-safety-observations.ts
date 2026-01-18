'use server';

/**
 * @fileOverview This flow rewrites safety observations to be clear and professional.
 *
 * - rewriteSafetyObservation - A function that rewrites the safety observation.
 * - RewriteSafetyObservationInput - The input type for the rewriteSafetyObservation function.
 * - RewriteSafetyObservationOutput - The return type for the rewriteSafetyObservation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RewriteSafetyObservationInputSchema = z.object({
  observation: z
    .string()
    .describe('The raw safety observation notes to be rewritten.'),
});
export type RewriteSafetyObservationInput = z.infer<
  typeof RewriteSafetyObservationInputSchema
>;

const RewriteSafetyObservationOutputSchema = z.object({
  rewrittenObservation: z
    .string()
    .describe('The rewritten, professional safety observation.'),
});
export type RewriteSafetyObservationOutput = z.infer<
  typeof RewriteSafetyObservationOutputSchema
>;

export async function rewriteSafetyObservation(
  input: RewriteSafetyObservationInput
): Promise<RewriteSafetyObservationOutput> {
  return rewriteSafetyObservationFlow(input);
}

const rewriteSafetyObservationPrompt = ai.definePrompt({
  name: 'rewriteSafetyObservationPrompt',
  input: {schema: RewriteSafetyObservationInputSchema},
  output: {schema: RewriteSafetyObservationOutputSchema},
  prompt: `You are an experienced EHS professional. Rewrite the following safety observation to be clear, accurate, and suitable for official EHS documentation:

Original Observation: {{{observation}}}`,
});

const rewriteSafetyObservationFlow = ai.defineFlow(
  {
    name: 'rewriteSafetyObservationFlow',
    inputSchema: RewriteSafetyObservationInputSchema,
    outputSchema: RewriteSafetyObservationOutputSchema,
  },
  async input => {
    const {output} = await rewriteSafetyObservationPrompt(input);
    return output!;
  }
);
