'use server';
/**
 * @fileOverview A Job Hazard Analysis (JHA) generation AI agent.
 *
 * - generateJha - A function that handles the JHA generation process.
 * - GenerateJhaInput - The input type for the generateJha function.
 * - GenerateJhaOutput - The return type for the generateJha function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateJhaInputSchema = z.object({
  task: z.string().describe('The task for which to generate a Job Hazard Analysis.'),
});
export type GenerateJhaInput = z.infer<typeof GenerateJhaInputSchema>;

const JhaStepSchema = z.object({
    step: z.string().describe("A single, discrete step required to perform the task."),
    hazards: z.array(z.string()).describe("A list of potential hazards associated with this step."),
    controls: z.array(z.string()).describe("A list of control measures to mitigate the identified hazards for this step."),
});

const GenerateJhaOutputSchema = z.object({
  taskTitle: z.string().describe("The title of the task for the JHA."),
  steps: z.array(JhaStepSchema).describe("An array of the sequential steps to complete the task, including their hazards and controls."),
});
export type GenerateJhaOutput = z.infer<typeof GenerateJhaOutputSchema>;

export async function generateJha(input: GenerateJhaInput): Promise<GenerateJhaOutput> {
  return generateJhaFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateJhaPrompt',
  input: {schema: GenerateJhaInputSchema},
  output: {schema: GenerateJhaOutputSchema},
  prompt: `You are an expert EHS professional with extensive experience in creating Job Hazard Analysis (JHA) documents.

  Your task is to develop a detailed JHA for the following job: {{{task}}}.

  Break down the job into its basic, sequential steps. For each step, identify all potential hazards and then recommend specific, actionable control measures to eliminate or mitigate those hazards. Follow the hierarchy of controls (Elimination, Substitution, Engineering, Administrative, PPE) where possible.

  The output must be a structured JHA.`,
});

const generateJhaFlow = ai.defineFlow(
  {
    name: 'generateJhaFlow',
    inputSchema: GenerateJhaInputSchema,
    outputSchema: GenerateJhaOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
