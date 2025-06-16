// MatchAthletesToOpportunities story
'use server';
/**
 * @fileOverview AI-powered tool to match athletes with relevant recruitment opportunities.
 *
 * - matchAthletesToOpportunities - A function that handles the athlete matching process.
 * - MatchAthletesToOpportunitiesInput - The input type for the matchAthletesToOpportunities function.
 * - MatchAthletesToOpportunitiesOutput - The return type for the matchAthletesToOpportunities function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MatchAthletesToOpportunitiesInputSchema = z.object({
  athleteProfile: z
    .string()
    .describe('JSON string of the athlete profile, including skills, stats, and preferences.'),
  opportunityDetails: z
    .string()
    .describe('JSON string of the recruitment opportunity details, including requirements and location.'),
});
export type MatchAthletesToOpportunitiesInput = z.infer<typeof MatchAthletesToOpportunitiesInputSchema>;

const MatchAthletesToOpportunitiesOutputSchema = z.object({
  matchScore: z
    .number()
    .describe('A score indicating the fit between the athlete and the opportunity (0-100).'),
  justification: z
    .string()
    .describe('Explanation of why the athlete is a good or bad fit for the opportunity.'),
});
export type MatchAthletesToOpportunitiesOutput = z.infer<typeof MatchAthletesToOpportunitiesOutputSchema>;

export async function matchAthletesToOpportunities(
  input: MatchAthletesToOpportunitiesInput
): Promise<MatchAthletesToOpportunitiesOutput> {
  return matchAthletesToOpportunitiesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'matchAthletesToOpportunitiesPrompt',
  input: {
    schema: MatchAthletesToOpportunitiesInputSchema,
  },
  output: {
    schema: MatchAthletesToOpportunitiesOutputSchema,
  },
  prompt: `You are an AI assistant designed to match athletes with recruitment opportunities.

  Analyze the athlete profile and the opportunity details to determine the fit.
  Provide a match score (0-100) and a justification for your assessment.

  Athlete Profile: {{{athleteProfile}}}
  Opportunity Details: {{{opportunityDetails}}}

  Consider factors like skills, experience, location, and preferences.
`,
});

const matchAthletesToOpportunitiesFlow = ai.defineFlow(
  {
    name: 'matchAthletesToOpportunitiesFlow',
    inputSchema: MatchAthletesToOpportunitiesInputSchema,
    outputSchema: MatchAthletesToOpportunitiesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
