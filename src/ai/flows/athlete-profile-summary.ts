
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
  achievements: z.string().describe("A list of the athlete's key achievements."),
  skills: z.string().describe("A list of the athlete's skills."),
  recruitmentInformation: z.string().describe('Recruitment information for the athlete.'),
  currentClub: z.string().describe("The athlete's current club.").optional(),
  previousExperience: z.string().describe("A summary of the athlete's previous experience.").optional(),
});
export type AthleteProfileSummaryInput = z.infer<typeof AthleteProfileSummaryInputSchema>;

const AthleteProfileSummaryOutputSchema = z.object({
  summary: z.string().describe("A compelling summary of the athlete's profile."),
  profileScore: z.number().describe("A score from 0 to 100 representing the strength of the athlete's profile, based on achievements and skills."),
});
export type AthleteProfileSummaryOutput = z.infer<typeof AthleteProfileSummaryOutputSchema>;

export async function athleteProfileSummary(input: AthleteProfileSummaryInput): Promise<AthleteProfileSummaryOutput> {
  return athleteProfileSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'athleteProfileSummaryPrompt',
  input: {schema: AthleteProfileSummaryInputSchema},
  output: {schema: AthleteProfileSummaryOutputSchema},
  prompt: `You are a sports talent scout. Analyze the following athlete profile to generate a compelling summary and a profile score. The profile score should be a number between 0 and 100, where 100 is an exceptional, world-class athlete. Base the score on their achievements, skills, career history, and overall profile strength.

Athlete Name: {{{name}}}
Sport: {{{sport}}}
Current Club: {{{currentClub}}}
Previous Experience: {{{previousExperience}}}
Key Achievements: {{{achievements}}}
Skills: {{{skills}}}
Recruitment Information: {{{recruitmentInformation}}}
`,
});

const athleteProfileSummaryFlow = ai.defineFlow(
  {
    name: 'athleteProfileSummaryFlow',
    inputSchema: AthleteProfileSummaryInputSchema,
    outputSchema: AthleteProfileSummaryOutputSchema,
    retry: {
      // Add retry logic for transient errors like 503s
      maxAttempts: 3,
      backoff: {
        duration: '1s',
        multiplier: 2,
      },
    }
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
