'use client';

import type { Goal } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { type ReactNode } from "react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

interface GoalDetailsDialogProps {
    goal: Goal;
    children: ReactNode;
}

export function GoalDetailsDialog({ goal, children }: GoalDetailsDialogProps) {
    const progress = (goal.currentAmount / goal.targetAmount) * 100;
    
    const chartData = goal.transactions.map(t => ({...t, date: new Date(t.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}));
    const chartConfig = {
      amount: {
        label: "Amount",
        color: "hsl(var(--primary))",
      },
    }

    return (
        <Dialog>
            <DialogTrigger asChild>{children}</DialogTrigger>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>{goal.name}</DialogTitle>
                    <DialogDescription>Category: {goal.category}</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                    <div>
                        <div className="flex justify-between items-center mb-1">
                            <span className="text-sm font-medium text-muted-foreground">Progress</span>
                             <span className="text-sm font-bold">
                                {Math.round(progress)}%
                            </span>
                        </div>
                        <Progress value={progress} />
                        <div className="text-sm text-muted-foreground mt-1 text-right">
                            <span className="font-bold text-foreground">BDT {goal.currentAmount.toLocaleString()}</span> / {goal.targetAmount.toLocaleString()}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <h4 className="font-medium">Contribution History</h4>
                        <ChartContainer config={chartConfig} className="h-[200px] w-full">
                            <BarChart accessibilityLayer data={chartData}>
                                <CartesianGrid vertical={false} />
                                <XAxis
                                    dataKey="date"
                                    tickLine={false}
                                    tickMargin={10}
                                    axisLine={false}
                                />
                                 <YAxis
                                    tickLine={false}
                                    axisLine={false}
                                    tickMargin={10}
                                    tickFormatter={(value) => `৳${value / 1000}k`}
                                />
                                <ChartTooltip content={<ChartTooltipContent />} />
                                <Bar dataKey="amount" fill="var(--color-amount)" radius={4} />
                            </BarChart>
                        </ChartContainer>
                    </div>

                    <div className="flex gap-2">
                        <Button className="flex-1">Add Contribution</Button>
                        <Button variant="outline">Withdraw</Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
