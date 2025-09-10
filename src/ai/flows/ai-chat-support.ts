'use server';

/**
 * @fileOverview This file implements the AI-powered chat support flow for Medicus Studio.
 *
 * It allows potential clients to ask questions about Medicus Studio's services and
 * receive immediate answers, with the LLM deciding if a user query can be addressed
 * adequately by reference to past website design choices.
 *
 * - aiChatSupport - A function that handles the chat support process.
 * - AiChatSupportInput - The input type for the aiChatSupport function.
 * - AiChatSupportOutput - The return type for the aiChatSupport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiChatSupportInputSchema = z.object({
  query: z.string().describe('The user query about Medicus Studio services.'),
});
export type AiChatSupportInput = z.infer<typeof AiChatSupportInputSchema>;

const AiChatSupportOutputSchema = z.object({
  response: z.string().describe('The AI response to the user query.'),
});
export type AiChatSupportOutput = z.infer<typeof AiChatSupportOutputSchema>;

export async function aiChatSupport(input: AiChatSupportInput): Promise<AiChatSupportOutput> {
  return aiChatSupportFlow(input);
}

const websiteDesignExamples = `
Medicare Clinic: https://medicareturkey.net
Apollo Pharmacy: https://www.apollopharmacy.in/?srsltid=AfmBOopPIpGlT9LKOUdOMG7PpPHUB2jXL0KiWBg5mBSDu12qQ-XkUt_N
Bushwick Tea: https://bushwicktea.com
Corporate Solutions Group: https://corporatesolutionsgroupinc.com
The Modern Clinic: https://www.themodern.clinic
Turkish Towels: https://rivieratowel.com
Tech Startups: https://techstartups.com
`;

const prompt = ai.definePrompt({
  name: 'aiChatSupportPrompt',
  input: {schema: AiChatSupportInputSchema},
  output: {schema: AiChatSupportOutputSchema},
  prompt: `You are an AI assistant providing support for Medicus Studio, a web design agency. 

  Use the following examples of past website design choices to answer the user's question if relevant:
  ${websiteDesignExamples}

  If the user asks a question that can be answered by referencing these examples, do so.
  Otherwise, provide a general answer about Medicus Studio's services.

  User query: {{{query}}}
  `,
});

const aiChatSupportFlow = ai.defineFlow(
  {
    name: 'aiChatSupportFlow',
    inputSchema: AiChatSupportInputSchema,
    outputSchema: AiChatSupportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
