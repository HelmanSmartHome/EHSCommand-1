'use server';
/**
 * @fileOverview AI-powered tool to scan and extract training records.
 *
 * - scanAndExtractTrainingRecords - A function that handles the scanning and extraction of training records.
 * - ScanAndExtractTrainingRecordsInput - The input type for the scanAndExtractTrainingRecords function.
 * - ScanAndExtractTrainingRecordsOutput - The return type for the scanAndExtractTrainingRecords function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ScanAndExtractTrainingRecordsInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a training record, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ScanAndExtractTrainingRecordsInput = z.infer<typeof ScanAndExtractTrainingRecordsInputSchema>;

const ScanAndExtractTrainingRecordsOutputSchema = z.object({
  employeeName: z.string().describe('The name of the employee.'),
  courseName: z.string().describe('The name of the course.'),
  completionDate: z.string().describe('The completion date of the course.'),
  expirationDate: z.string().describe('The expiration date of the course.'),
  confidenceScore: z.number().describe('The confidence score of the extracted information.'),
});
export type ScanAndExtractTrainingRecordsOutput = z.infer<typeof ScanAndExtractTrainingRecordsOutputSchema>;

export async function scanAndExtractTrainingRecords(input: ScanAndExtractTrainingRecordsInput): Promise<ScanAndExtractTrainingRecordsOutput> {
  return scanAndExtractTrainingRecordsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'scanAndExtractTrainingRecordsPrompt',
  input: {schema: ScanAndExtractTrainingRecordsInputSchema},
  output: {schema: ScanAndExtractTrainingRecordsOutputSchema},
  prompt: `You are an expert EHS assistant specializing in extracting information from training records.\n\nYou will use this information to extract the employee name, course name, completion date, and expiration date from the training record.\n\nReturn a confidence score between 0 and 1 representing the accuracy of the extracted information.\n\nUse the following as the primary source of information about the training record.\n\nPhoto: {{media url=photoDataUri}}`,
});

const scanAndExtractTrainingRecordsFlow = ai.defineFlow(
  {
    name: 'scanAndExtractTrainingRecordsFlow',
    inputSchema: ScanAndExtractTrainingRecordsInputSchema,
    outputSchema: ScanAndExtractTrainingRecordsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
