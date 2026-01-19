'use server';
/**
 * @fileOverview A project plan generation AI agent.
 *
 * - generateProjectPlan - A function that handles the project plan generation process.
 * - GenerateProjectPlanInput - The input type for the generateProjectPlan function.
 * - GenerateProjectPlanOutput - The return type for the generateProjectPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProjectPlanInputSchema = z.object({
  goal: z.string().describe('The high-level goal of the project.'),
});
export type GenerateProjectPlanInput = z.infer<typeof GenerateProjectPlanInputSchema>;

const ProjectTaskSchema = z.object({
    title: z.string().describe("A concise title for the project task."),
    description: z.string().describe("A brief description of what the task involves."),
});

const GenerateProjectPlanOutputSchema = z.object({
  projectName: z.string().describe("A suggested, concise name for the project."),
  projectDescription: z.string().describe("A suggested, one-paragraph summary of the project."),
  tasks: z.array(ProjectTaskSchema).describe("An array of suggested tasks to achieve the project goal."),
});
export type GenerateProjectPlanOutput = z.infer<typeof GenerateProjectPlanOutputSchema>;

export async function generateProjectPlan(input: GenerateProjectPlanInput): Promise<GenerateProjectPlanOutput> {
  return generateProjectPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProjectPlanPrompt',
  input: {schema: GenerateProjectPlanInputSchema},
  output: {schema: GenerateProjectPlanOutputSchema},
  prompt: `You are an expert EHS project manager. Based on the user's project goal, create a comprehensive project plan.

  Your response should include:
  1. A short, clear project name.
  2. A concise, one-paragraph project description.
  3. A list of actionable tasks to achieve the goal. Each task should have a title and a brief description.

  Project Goal: {{{goal}}}

  Generate a structured project plan based on this goal.
  `,
});

const generateProjectPlanFlow = ai.defineFlow(
  {
    name: 'generateProjectPlanFlow',
    inputSchema: GenerateProjectPlanInputSchema,
    outputSchema: GenerateProjectPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
