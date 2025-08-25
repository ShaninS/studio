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
  } catch (e: any) {
    console.error("Error fetching daily motivation:", e);
    // Let's rethrow the error to be handled by the client
    throw new Error(e.message || 'Failed to fetch daily motivation.');
  }
}
