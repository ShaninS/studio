import type { Goal } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { MoreVertical } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { GoalDetailsDialog } from "./goal-details-dialog";

interface GoalCardProps {
    goal: Goal;
}

export function GoalCard({ goal }: GoalCardProps) {
    const progress = (goal.currentAmount / goal.targetAmount) * 100;

    return (
        <Card>
            <CardHeader>
                <div className="flex items-start justify-between">
                    <div>
                        <CardTitle>{goal.name}</CardTitle>
                        <CardDescription>{goal.category}</CardDescription>
                    </div>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreVertical className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem>Edit</DropdownMenuItem>
                            <DropdownMenuItem>Pause</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </CardHeader>
            <CardContent>
                <div className="space-y-2">
                    <Progress value={progress} />
                    <div className="text-sm text-muted-foreground">
                        <span className="font-bold text-foreground">BDT {goal.currentAmount.toLocaleString()}</span> / {goal.targetAmount.toLocaleString()}
                    </div>
                </div>
            </CardContent>
            <CardFooter>
                 <GoalDetailsDialog goal={goal}>
                    <Button variant="outline" size="sm" className="w-full">View Details</Button>
                 </GoalDetailsDialog>
            </CardFooter>
        </Card>
    );
}
