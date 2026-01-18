'use server';
/**
 * @fileOverview A tool talk generation AI agent.
 *
 * - generateToolboxTalk - A function that handles the tool talk generation process.
 * - GenerateToolboxTalkInput - The input type for the generateToolboxTalk function.
 * - GenerateToolboxTalkOutput - The return type for the generateToolboxTalk function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateToolboxTalkInputSchema = z.object({
  topic: z.string().describe('The specific topic or theme for the toolbox talk.'),
  context: z.string().describe('Additional context or details related to the topic, such as recent incidents or seasonal considerations.'),
});
export type GenerateToolboxTalkInput = z.infer<typeof GenerateToolboxTalkInputSchema>;

const GenerateToolboxTalkOutputSchema = z.object({
  title: z.string().describe('The title of the toolbox talk.'),
  content: z.string().describe('The generated content of the toolbox talk, ready for presentation.'),
});
export type GenerateToolboxTalkOutput = z.infer<typeof GenerateToolboxTalkOutputSchema>;

export async function generateToolboxTalk(input: GenerateToolboxTalkInput): Promise<GenerateToolboxTalkOutput> {
  return generateToolboxTalkFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateToolboxTalkPrompt',
  input: {schema: GenerateToolboxTalkInputSchema},
  output: {schema: GenerateToolboxTalkOutputSchema},
  prompt: `You are an experienced safety professional tasked with creating a concise and impactful toolbox talk.

  Based on the provided topic and context, generate a toolbox talk that is informative, engaging, and actionable for the team.

  Topic: {{{topic}}}
  Context: {{{context}}}

  The toolbox talk should include a clear title and well-structured content that covers key safety points and encourages active participation from the team.
  `,
});

const generateToolboxTalkFlow = ai.defineFlow(
  {
    name: 'generateToolboxTalkFlow',
    inputSchema: GenerateToolboxTalkInputSchema,
    outputSchema: GenerateToolboxTalkOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
