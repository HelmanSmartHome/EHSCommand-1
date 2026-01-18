'use server';

/**
 * @fileOverview This file defines a Genkit flow for classifying incidents based on OSHA classification, recordability likelihood, and SIFp potential.
 *
 * - classifyIncident - An async function that takes incident details as input and returns the classification results.
 * - ClassifyIncidentInput - The input type for the classifyIncident function, defining the structure of incident data.
 * - ClassifyIncidentOutput - The output type for the classifyIncident function, defining the structure of classification results.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ClassifyIncidentInputSchema = z.object({
  description: z.string().describe('A detailed description of the incident.'),
  incidentType: z.string().describe('The type of incident (e.g., injury, near miss, property damage).'),
  location: z.string().describe('The location where the incident occurred.'),
  date: z.string().describe('The date of the incident (YYYY-MM-DD).'),
  involvedParties: z.string().describe('List of parties involved in the incident.'),
});
export type ClassifyIncidentInput = z.infer<typeof ClassifyIncidentInputSchema>;

const ClassifyIncidentOutputSchema = z.object({
  oshaClassification: z.string().describe('Suggested OSHA classification for the incident.'),
  recordabilityLikelihood: z.string().describe('Likelihood of the incident being recordable (High, Medium, Low).'),
  sifpPotential: z.string().describe('Potential for Serious Injury or Fatality (Yes, No, Possible).'),
  reasoning: z.string().describe('Explanation for the suggested classifications.'),
});
export type ClassifyIncidentOutput = z.infer<typeof ClassifyIncidentOutputSchema>;

export async function classifyIncident(input: ClassifyIncidentInput): Promise<ClassifyIncidentOutput> {
  return classifyIncidentFlow(input);
}

const classifyIncidentPrompt = ai.definePrompt({
  name: 'classifyIncidentPrompt',
  input: {schema: ClassifyIncidentInputSchema},
  output: {schema: ClassifyIncidentOutputSchema},
  prompt: `You are an experienced EHS professional responsible for classifying workplace incidents.
  Based on the incident details provided, determine the appropriate OSHA classification, the likelihood of the incident being recordable, and the potential for serious injury or fatality (SIFp).
  Provide a clear explanation for your classifications.

  Incident Description: {{{description}}}
  Incident Type: {{{incidentType}}}
  Location: {{{location}}}
  Date: {{{date}}}
  Involved Parties: {{{involvedParties}}}

  Format your response as follows:
  OSHA Classification: [Suggested classification]
  Recordability Likelihood: [High, Medium, or Low]
  SIFp Potential: [Yes, No, or Possible]
  Reasoning: [Explanation for the classifications]`,
});

const classifyIncidentFlow = ai.defineFlow(
  {
    name: 'classifyIncidentFlow',
    inputSchema: ClassifyIncidentInputSchema,
    outputSchema: ClassifyIncidentOutputSchema,
  },
  async input => {
    const {output} = await classifyIncidentPrompt(input);
    return output!;
  }
);
