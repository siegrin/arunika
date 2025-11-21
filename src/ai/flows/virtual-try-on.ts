'use server';

/**
 * @fileOverview AI flow for virtual try-on functionality.
 *
 * - virtualTryOn - A function that enables users to virtually try on products using AI.
 * - VirtualTryOnInput - The input type for the virtualTryOn function.
 * - VirtualTryOnOutput - The return type for the virtualTryOn function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VirtualTryOnInputSchema = z.object({
  productImage: z
    .string()
    .describe(
      'A product image as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'  
    ),
  userImage: z
    .string()
    .describe(
      'A user image as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'  
    ),
});
export type VirtualTryOnInput = z.infer<typeof VirtualTryOnInputSchema>;

const VirtualTryOnOutputSchema = z.object({
  tryOnImage: z
    .string()
    .describe(
      'The generated image with the product virtually tried on the user, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'    
    ),
});
export type VirtualTryOnOutput = z.infer<typeof VirtualTryOnOutputSchema>;

export async function virtualTryOn(input: VirtualTryOnInput): Promise<VirtualTryOnOutput> {
  return virtualTryOnFlow(input);
}

const virtualTryOnPrompt = ai.definePrompt({
  name: 'virtualTryOnPrompt',
  input: {schema: VirtualTryOnInputSchema},
  output: {schema: VirtualTryOnOutputSchema},
  prompt: [
    {
      media: {url: '{{userImage}}'},
    },
    {
      text: 'Generate an image of this person virtually trying on the following product. Overlay the following product onto the person in the image, making it look as realistic as possible.',
    },
    {
      media: {url: '{{productImage}}'},
    },
  ],
  config: {
    responseModalities: ['TEXT', 'IMAGE'],
  },
});

const virtualTryOnFlow = ai.defineFlow(
  {
    name: 'virtualTryOnFlow',
    inputSchema: VirtualTryOnInputSchema,
    outputSchema: VirtualTryOnOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.5-flash-image-preview',
      prompt: [
        {media: {url: input.userImage}},
        {text: 'Generate an image of this person virtually trying on the following product. Overlay the following product onto the person in the image, making it look as realistic as possible.'},
        {media: {url: input.productImage}},
      ],
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });
    return {tryOnImage: media!.url};
  }
);
