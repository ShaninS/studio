import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { GoalCard } from "./goal-card";
import { goals } from "@/lib/data";

export function GoalsList() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>My Savings Goals</CardTitle>
                <CardDescription>Track your progress towards your dreams. You can do it!</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {goals.map((goal) => (
                        <GoalCard key={goal.id} goal={goal} />
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
