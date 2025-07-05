'use server';
/**
 * @fileOverview A Genkit flow for generating a unique connection request message.
 *
 * - generateConnectionRequest - A function that generates a personalized connection request message.
 * - GenerateConnectionRequestInput - The input type for the generateConnectionRequest function.
 * - GenerateConnectionRequestOutput - The output type for the generateConnectionRequest function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateConnectionRequestInputSchema = z.object({
  userName: z.string().describe('The name of the person to connect with.'),
});
export type GenerateConnectionRequestInput = z.infer<typeof GenerateConnectionRequestInputSchema>;

const GenerateConnectionRequestOutputSchema = z.object({
  message: z.string().describe('A unique, friendly, and personalized connection request message.'),
});
export type GenerateConnectionRequestOutput = z.infer<typeof GenerateConnectionRequestOutputSchema>;

export async function generateConnectionRequest(input: GenerateConnectionRequestInput): Promise<GenerateConnectionRequestOutput> {
  return generateConnectionRequestFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateConnectionRequestPrompt',
  input: {schema: GenerateConnectionRequestInputSchema},
  output: {schema: GenerateConnectionRequestOutputSchema},
  prompt: `You are a friendly networking assistant for a sports platform called SpotIn.
Generate a short, personalized, and unique connection request message to send to {{userName}}.
Make the message sound genuine and mention that you saw their inspiring post on the SpotIn newsfeed. Keep it concise and friendly.
`,
});

const generateConnectionRequestFlow = ai.defineFlow(
  {
    name: 'generateConnectionRequestFlow',
    inputSchema: GenerateConnectionRequestInputSchema,
    outputSchema: GenerateConnectionRequestOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
