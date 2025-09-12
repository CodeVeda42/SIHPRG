'use server';
/**
 * @fileOverview A stream and career path recommendation AI agent.
 *
 * - streamCareerRecommendation - A function that handles the stream and career recommendation process.
 * - StreamCareerRecommendationInput - The input type for the streamCareerRecommendation function.
 * - StreamCareerRecommendationOutput - The return type for the streamCareerRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StreamCareerRecommendationInputSchema = z.object({
  quizResults: z.string().describe('The results of the aptitude quiz.'),
  profileInformation: z.string().describe('The profile information of the student, including age, gender, class, academic interests, and career goals.'),
});
export type StreamCareerRecommendationInput = z.infer<typeof StreamCareerRecommendationInputSchema>;

const StreamCareerRecommendationOutputSchema = z.object({
  streamRecommendations: z.array(z.string()).describe('Recommended academic streams (Arts, Science, Commerce, Vocational) based on the quiz results and profile information.'),
  careerPathRecommendations: z.array(z.string()).describe('Recommended career paths based on the quiz results, profile information, and stream recommendations.'),
  justification: z.string().describe('A justification for the stream and career path recommendations.'),
});
export type StreamCareerRecommendationOutput = z.infer<typeof StreamCareerRecommendationOutputSchema>;

export async function streamCareerRecommendation(input: StreamCareerRecommendationInput): Promise<StreamCareerRecommendationOutput> {
  return streamCareerRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'streamCareerRecommendationPrompt',
  input: {schema: StreamCareerRecommendationInputSchema},
  output: {schema: StreamCareerRecommendationOutputSchema},
  prompt: `You are an expert career advisor specializing in helping students choose suitable academic streams and career paths.

You will use the student's aptitude quiz results and profile information to recommend suitable academic streams (Arts, Science, Commerce, Vocational) and career paths.

Aptitude Quiz Results: {{{quizResults}}}
Profile Information: {{{profileInformation}}}

Based on this information, provide stream and career path recommendations, along with a justification for your recommendations.

Format your response as a JSON object with the following keys:
- streamRecommendations: An array of recommended academic streams.
- careerPathRecommendations: An array of recommended career paths.
- justification: A justification for the recommendations.
`, 
});

const streamCareerRecommendationFlow = ai.defineFlow(
  {
    name: 'streamCareerRecommendationFlow',
    inputSchema: StreamCareerRecommendationInputSchema,
    outputSchema: StreamCareerRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
