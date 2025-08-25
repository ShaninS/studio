import { getDailyMotivation } from "@/app/dashboard/actions";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Lightbulb, Sparkles } from "lucide-react";

export async function MotivationCard() {
    const motivation = await getDailyMotivation({
        currentSavings: 155500,
        goalAmount: 250000,
    });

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
            </CardContent>
        </Card>
    );
}
