'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating SEO-friendly page metadata (title and description) using AI.
 *
 * - generatePageMetadata - A function that accepts page content and returns SEO-friendly metadata.
 * - GeneratePageMetadataInput - The input type for the generatePageMetadata function.
 * - GeneratePageMetadataOutput - The return type for the generatePageMetadata function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePageMetadataInputSchema = z.object({
  pageContent: z
    .string()
    .describe('The main content of the page, used to generate metadata.'),
});
export type GeneratePageMetadataInput = z.infer<typeof GeneratePageMetadataInputSchema>;

const GeneratePageMetadataOutputSchema = z.object({
  title: z
    .string()
    .describe('The SEO-friendly title for the page, no more than 60 characters.'),
  description: z
    .string()
    .describe(
      'The SEO-friendly description for the page, no more than 160 characters.'
    ),
});
export type GeneratePageMetadataOutput = z.infer<typeof GeneratePageMetadataOutputSchema>;

export async function generatePageMetadata(
  input: GeneratePageMetadataInput
): Promise<GeneratePageMetadataOutput> {
  return generatePageMetadataFlow(input);
}

const generateMetadataPrompt = ai.definePrompt({
  name: 'generateMetadataPrompt',
  input: {schema: GeneratePageMetadataInputSchema},
  output: {schema: GeneratePageMetadataOutputSchema},
  prompt: `You are an SEO expert who generates page titles and descriptions.

  Given the following page content, generate an SEO-friendly title and description.

  Page Content: {{{pageContent}}}

  The title should be no more than 60 characters, and the description should be no more than 160 characters.
  The title and description should be engaging and accurately reflect the page content.
  `,
});

const generatePageMetadataFlow = ai.defineFlow(
  {
    name: 'generatePageMetadataFlow',
    inputSchema: GeneratePageMetadataInputSchema,
    outputSchema: GeneratePageMetadataOutputSchema,
  },
  async input => {
    const {output} = await generateMetadataPrompt(input);
    return output!;
  }
);
