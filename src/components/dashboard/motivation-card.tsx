'use client';

import { getDailyMotivation } from "@/app/dashboard/actions";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Lightbulb, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { user } from "@/lib/data";

export function MotivationCard() {
    const [motivation, setMotivation] = useState<{motivationalQuote: string, savingSuggestion: string} | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchMotivation() {
            setLoading(true);
            setError(null);
            try {
                // Let's find a 'Savings' goal to make the motivation more relevant
                const savingsGoal = user.goals.find(g => g.category === 'Savings');
                const result = await getDailyMotivation({
                    currentSavings: savingsGoal?.currentAmount || 0,
                    goalAmount: savingsGoal?.targetAmount || 100000, // Default goal if none found
                });
                setMotivation(result);
            } catch (err: any) {
                setError(err.message || "An unexpected error occurred.");
                setMotivation({
                    motivationalQuote: "Even the longest journey starts with a single step. Keep saving!",
                    savingSuggestion: "Consistency is key. Try to save something, no matter how small."
                });
            } finally {
                setLoading(false);
            }
        }
        fetchMotivation();
    }, []);

    return (
        <Card className="col-span-1 md:col-span-1 lg:col-span-2 bg-accent/20 border-accent/30">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Lightbulb className="h-6 w-6 text-accent" />
                    <span>Daily Motivation</span>
                </CardTitle>
                <CardDescription>Your daily dose of inspiration to keep you going!</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {loading ? (
                    <div className="space-y-4">
                        <Skeleton className="h-6 w-3/4" />
                        <div className="flex items-start gap-3 rounded-lg bg-background p-3">
                            <Skeleton className="h-5 w-5 mt-1" />
                            <div className="w-full space-y-2">
                                <Skeleton className="h-4 w-1/4" />
                                <Skeleton className="h-4 w-full" />
                            </div>
                        </div>
                    </div>
                ) : motivation ? (
                    <>
                        <blockquote className="border-l-4 border-accent/50 pl-4 italic">
                            "{motivation.motivationalQuote}"
                        </blockquote>
                        <div className="flex items-start gap-3 rounded-lg bg-background p-3">
                            <Sparkles className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                            <div>
                                <p className="font-semibold">Smart Suggestion</p>
                                <p className="text-sm text-muted-foreground">{motivation.savingSuggestion}</p>
                            </div>
                        </div>
                    </>
                ) : null}
                 {error && <p className="text-sm text-destructive">Error: {error}</p>}
            </CardContent>
        </Card>
    );
}
