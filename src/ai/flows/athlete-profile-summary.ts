'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a summary of an athlete's profile.
 *
 * - athleteProfileSummary - A function that generates an athlete profile summary.
 * - AthleteProfileSummaryInput - The input type for the athleteProfileSummary function.
 * - AthleteProfileSummaryOutput - The output type for the athleteProfileSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AthleteProfileSummaryInputSchema = z.object({
  name: z.string().describe('The name of the athlete.'),
  sport: z.string().describe('The sport the athlete plays.'),
  achievements: z.string().describe('A list of the athlete\'s key achievements.'),
  skills: z.string().describe('A list of the athlete\'s skills.'),
  recruitmentInformation: z.string().describe('Recruitment information for the athlete.'),
});
export type AthleteProfileSummaryInput = z.infer<typeof AthleteProfileSummaryInputSchema>;

const AthleteProfileSummaryOutputSchema = z.object({
  summary: z.string().describe('A compelling summary of the athlete\'s profile.'),
});
export type AthleteProfileSummaryOutput = z.infer<typeof AthleteProfileSummaryOutputSchema>;

export async function athleteProfileSummary(input: AthleteProfileSummaryInput): Promise<AthleteProfileSummaryOutput> {
  return athleteProfileSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'athleteProfileSummaryPrompt',
  input: {schema: AthleteProfileSummaryInputSchema},
  output: {schema: AthleteProfileSummaryOutputSchema},
  prompt: `You are a sports talent scout. Generate a compelling summary of the following athlete profile to attract coaches and recruiters. 

Athlete Name: {{{name}}}
Sport: {{{sport}}}
Key Achievements: {{{achievements}}}
Skills: {{{skills}}}
Recruitment Information: {{{recruitmentInformation}}}

Summary: `,
});

const athleteProfileSummaryFlow = ai.defineFlow(
  {
    name: 'athleteProfileSummaryFlow',
    inputSchema: AthleteProfileSummaryInputSchema,
    outputSchema: AthleteProfileSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
