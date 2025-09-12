'use server';
/**
 * @fileOverview This file defines a Genkit flow for providing personalized learning recommendations to students.
 *
 * The flow takes student's academic interests and career goals as input and recommends relevant open-source e-books and skill-building courses.
 *
 * @param {PersonalizedLearningRecommendationsInput} input - The input to the flow.
 * @returns {Promise<PersonalizedLearningRecommendationsOutput>} - The output of the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedLearningRecommendationsInputSchema = z.object({
  academicInterests: z
    .string()
    .describe('The academic interests of the student.'),
  careerGoals: z.string().describe('The career goals of the student.'),
});
export type PersonalizedLearningRecommendationsInput = z.infer<
  typeof PersonalizedLearningRecommendationsInputSchema
>;

const PersonalizedLearningRecommendationsOutputSchema = z.object({
  eBooks: z
    .array(z.string())
    .describe('A list of recommended open-source e-books.'),
  skillBuildingCourses: z
    .array(z.string())
    .describe('A list of recommended skill-building courses.'),
});
export type PersonalizedLearningRecommendationsOutput = z.infer<
  typeof PersonalizedLearningRecommendationsOutputSchema
>;

export async function personalizedLearningRecommendations(
  input: PersonalizedLearningRecommendationsInput
): Promise<PersonalizedLearningRecommendationsOutput> {
  return personalizedLearningRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedLearningRecommendationsPrompt',
  input: {schema: PersonalizedLearningRecommendationsInputSchema},
  output: {schema: PersonalizedLearningRecommendationsOutputSchema},
  prompt: `You are an AI learning advisor who suggests open-source e-books and skill-building courses based on a student's academic interests and career goals.

  Academic Interests: {{{academicInterests}}}
  Career Goals: {{{careerGoals}}}

  Suggest a list of relevant open-source e-books and skill-building courses that align with the student's interests and goals. Provide specific names of courses and books.

  e-Books:
  {{#each eBooks}}- {{this}}
  {{/each}}

  Skill-Building Courses:
  {{#each skillBuildingCourses}}- {{this}}
  {{/each}}`,
});

const personalizedLearningRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedLearningRecommendationsFlow',
    inputSchema: PersonalizedLearningRecommendationsInputSchema,
    outputSchema: PersonalizedLearningRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
