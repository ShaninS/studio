import { AppLayout } from "@/components/app-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { user } from "@/lib/data";
import { CheckCircle, Coins, Gift, Video } from "lucide-react";

const premiumFeatures = [
    "Unlimited savings goals",
    "Ad-free experience",
    "Advanced AI insights (Coming Soon)",
    "Group savings goals (Coming Soon)"
];

const subscriptionTiers = [
    { name: "Basic Subscriber", coins: 5000, duration: "1 year" },
    { name: "Advanced Subscriber", coins: 10000, duration: "3 years" },
    { name: "Premium Subscriber", coins: 20000, duration: "5 years" },
]

export default function SubscriptionPage() {
    return (
        <AppLayout>
            <div className="flex flex-col gap-8">
                <div>
                    <h1 className="text-2xl font-bold font-headline">Go Premium</h1>
                    <p className="text-muted-foreground">Unlock powerful features and support the app.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 items-start">
                    <Card className="border-primary border-2 shadow-lg">
                        <CardHeader>
                            <CardTitle>Yearly Plan</CardTitle>
                            <CardDescription>Save more with our best value plan.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="text-4xl font-bold">BDT 999 <span className="text-lg font-normal text-muted-foreground">/ year</span></div>
                            <ul className="space-y-2">
                                {premiumFeatures.map(feat => (
                                    <li key={feat} className="flex items-center gap-2">
                                        <CheckCircle className="h-4 w-4 text-primary" />
                                        <span>{feat}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full">Upgrade to Yearly</Button>
                        </CardFooter>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Monthly Plan</CardTitle>
                            <CardDescription>Flexible monthly subscription.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                             <div className="text-4xl font-bold">BDT 99 <span className="text-lg font-normal text-muted-foreground">/ month</span></div>
                             <ul className="space-y-2">
                                {premiumFeatures.slice(0,2).map(feat => (
                                    <li key={feat} className="flex items-center gap-2">
                                        <CheckCircle className="h-4 w-4 text-primary" />
                                        <span>{feat}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button variant="outline" className="w-full">Upgrade to Monthly</Button>
                        </CardFooter>
                    </Card>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Gift className="text-accent"/>Redeem with Coins</CardTitle>
                        <CardDescription>Use your hard-earned coins to get a premium subscription for free! You currently have <span className="font-bold text-foreground">{user.coins.toLocaleString()}</span> coins.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid sm:grid-cols-3 gap-4">
                        {subscriptionTiers.map(tier => (
                             <Card key={tier.name} className="flex flex-col">
                                 <CardHeader>
                                     <CardTitle className="text-lg">{tier.name}</CardTitle>
                                     <CardDescription>{tier.duration} of Premium</CardDescription>
                                 </CardHeader>
                                 <CardContent className="flex-1">
                                    <div className="flex items-center gap-2 font-bold text-xl">
                                        <Coins className="text-yellow-500"/>
                                        <span>{tier.coins.toLocaleString()}</span>
                                    </div>
                                 </CardContent>
                                 <CardFooter>
                                     <Button variant="secondary" className="w-full" disabled={user.coins < tier.coins}>Redeem</Button>
                                 </CardFooter>
                             </Card>
                        ))}
                    </CardContent>
                </Card>

                 <Card className="bg-accent/10">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Video className="text-accent" />Earn More Coins</CardTitle>
                        <CardDescription>Need more coins? Watch a short ad to earn a bonus!</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button variant="secondary" size="lg">
                            Watch Ad for 100 Coins
                        </Button>
                    </CardContent>
                </Card>

            </div>
        </AppLayout>
    );
}
