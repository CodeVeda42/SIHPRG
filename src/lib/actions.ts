"use server";

import { streamCareerRecommendation, StreamCareerRecommendationInput } from "@/ai/flows/stream-career-recommendation";
import { personalizedLearningRecommendations, PersonalizedLearningRecommendationsInput } from "@/ai/flows/personalized-learning-recommendations";

export async function getStreamAndCareerRecommendations(
  input: StreamCareerRecommendationInput
) {
  try {
    const result = await streamCareerRecommendation(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to get recommendations." };
  }
}

export async function getPersonalizedLearningRecommendations(
  input: PersonalizedLearningRecommendationsInput
) {
    try {
        const result = await personalizedLearningRecommendations(input);
        return { success: true, data: result };
    } catch (error) {
        console.error(error);
        return { success: false, error: "Failed to get learning recommendations." };
    }
}
