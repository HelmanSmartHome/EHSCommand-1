'use server';

/**
 * @fileOverview A corrective action suggestion AI agent.
 *
 * - suggestCorrectiveActions - A function that handles the suggestion of corrective actions.
 * - SuggestCorrectiveActionsInput - The input type for the suggestCorrectiveActions function.
 * - SuggestCorrectiveActionsOutput - The return type for the suggestCorrectiveActions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestCorrectiveActionsInputSchema = z.object({
  hazardDescription: z
    .string()
    .describe('A description of the hazard or incident.'),
});
export type SuggestCorrectiveActionsInput = z.infer<typeof SuggestCorrectiveActionsInputSchema>;

const SuggestCorrectiveActionsOutputSchema = z.object({
  engineeringControls: z.array(z.string()).describe('Suggested engineering controls.'),
  administrativeControls: z.array(z.string()).describe('Suggested administrative controls.'),
  ppeControls: z.array(z.string()).describe('Suggested PPE controls.'),
});
export type SuggestCorrectiveActionsOutput = z.infer<typeof SuggestCorrectiveActionsOutputSchema>;

export async function suggestCorrectiveActions(
  input: SuggestCorrectiveActionsInput
): Promise<SuggestCorrectiveActionsOutput> {
  return suggestCorrectiveActionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestCorrectiveActionsPrompt',
  input: {schema: SuggestCorrectiveActionsInputSchema},
  output: {schema: SuggestCorrectiveActionsOutputSchema},
  prompt: `You are an experienced EHS professional providing corrective action suggestions for workplace hazards and incidents. Consider the hierarchy of controls (engineering, administrative, PPE) when making suggestions.

  Provide specific and actionable suggestions for each category of control based on the hazard description provided.

Hazard Description: {{{hazardDescription}}}
`,
});

const suggestCorrectiveActionsFlow = ai.defineFlow(
  {
    name: 'suggestCorrectiveActionsFlow',
    inputSchema: SuggestCorrectiveActionsInputSchema,
    outputSchema: SuggestCorrectiveActionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
