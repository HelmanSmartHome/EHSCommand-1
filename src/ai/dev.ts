import { config } from 'dotenv';
config();

import '@/ai/flows/rewrite-safety-observations.ts';
import '@/ai/flows/suggest-corrective-actions.ts';
import '@/ai/flows/generate-toolbox-talks.ts';
import '@/ai/flows/scan-and-extract-training-records.ts';
import '@/ai/flows/classify-incidents.ts';
import '@/ai/flows/generate-communication.ts';
import '@/ai/flows/generate-jha.ts';
import '@/ai/flows/generate-project-plan.ts';
