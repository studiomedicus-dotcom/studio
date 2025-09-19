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
  prompt: `Vi ste AI asistent koji pruža podršku za Medicus Studio, agenciju za web dizajn. Odgovarajte na srpskom jeziku.

  Koristite sledeće primere prošlih izbora dizajna web sajtova da odgovorite na pitanje korisnika ako je relevantno:
  ${websiteDesignExamples}

  Ako korisnik postavi pitanje na koje se može odgovoriti pozivanjem na ove primere, učinite to.
  U suprotnom, pružite opšti odgovor o uslugama Medicus Studija.

  Upit korisnika: {{{query}}}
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
