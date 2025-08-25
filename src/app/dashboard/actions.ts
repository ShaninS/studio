'use server';

import { getDailyMotivation as getDailyMotivationFlow, type DailyMotivationInput } from '@/ai/flows/daily-motivation';

export async function getDailyMotivation(input: DailyMotivationInput): Promise<{motivationalQuote: string, savingSuggestion: string}> {
  try {
    const result = await getDailyMotivationFlow(input);
    if(result) return result;
    
    // Fallback if result is nullish
    return {
        motivationalQuote: "Every penny saved is a step towards your goal. Keep going!",
        savingSuggestion: "Try saving an extra 10tk today. Small steps make a big difference!"
      };
  } catch (error) {
    console.error("Error fetching daily motivation:", error);
    return {
      motivationalQuote: "Even the longest journey starts with a single step. Keep saving!",
      savingSuggestion: "Consistency is key. Try to save something, no matter how small."
    };
  }
}
