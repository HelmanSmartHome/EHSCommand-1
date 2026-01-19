'use server';

/**
 * @fileOverview A communication generation AI agent.
 *
 * - generateCommunication - A function that handles the communication generation process.
 * - GenerateCommunicationInput - The input type for the generateCommunication function.
 * - GenerateCommunicationOutput - The return type for the generateCommunication function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { commsTemplatesData } from '@/lib/mock-data';

const GenerateCommunicationInputSchema = z.object({
  templateId: z.string().describe('The ID of the communication template to use.'),
  context: z.string().optional().describe('Additional context for the communication.'),
});
export type GenerateCommunicationInput = z.infer<typeof GenerateCommunicationInputSchema>;

const GenerateCommunicationOutputSchema = z.object({
  title: z.string().describe('The title of the communication.'),
  content: z.string().describe('The generated content of the communication in markdown format.'),
});
export type GenerateCommunicationOutput = z.infer<typeof GenerateCommunicationOutputSchema>;

export async function generateCommunication(input: GenerateCommunicationInput): Promise<GenerateCommunicationOutput> {
  return generateCommunicationFlow(input);
}

// Augment the input schema for the prompt to include template details
const PromptInputSchema = GenerateCommunicationInputSchema.extend({
    templateTitle: z.string(),
    templateDescription: z.string(),
});

const prompt = ai.definePrompt({
  name: 'generateCommunicationPrompt',
  input: {schema: PromptInputSchema},
  output: {schema: GenerateCommunicationOutputSchema},
  prompt: `You are a corporate communications expert specializing in Environment, Health, and Safety (EHS).
  Generate a communication based on the specified template and context.

  The user selected the '{{templateTitle}}' template.

  Template Description: '{{templateDescription}}'
  
  Additional Context from user: {{{context}}}

  The output should be a professional communication with a clear title and content. The content should be in markdown format.
  `,
});

const generateCommunicationFlow = ai.defineFlow(
  {
    name: 'generateCommunicationFlow',
    inputSchema: GenerateCommunicationInputSchema,
    outputSchema: GenerateCommunicationOutputSchema,
  },
  async input => {
    const template = commsTemplatesData.find(t => t.id === input.templateId);
    
    if (!template) {
        throw new Error(`Template with id '${input.templateId}' not found.`);
    }

    const {output} = await prompt({
        ...input,
        templateTitle: template.title,
        templateDescription: template.description,
    });
    return output!;
  }
);
