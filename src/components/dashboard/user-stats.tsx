import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Coins, Star } from "lucide-react";

export function UserStats() {
    const coins = 4500;
    const level = 'Free User';

    return (
      <Card className="col-span-1">
        <CardHeader>
          <CardTitle>Your Stats</CardTitle>
          <CardDescription>Coins earned and current level.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
                <Coins className="h-6 w-6 text-yellow-500" />
                <span className="font-medium">Total Coins</span>
            </div>
            <span className="font-bold text-lg">{coins.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
                <Star className="h-6 w-6 text-primary" />
                <span className="font-medium">Subscription</span>
            </div>
            <span className="font-semibold text-primary">{level}</span>
          </div>
        </CardContent>
      </Card>
    );
}
