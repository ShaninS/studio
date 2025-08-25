
'use client';

import { useState } from "react";
import { AppLayout } from "@/components/app-layout";
import { UserStats } from "@/components/dashboard/user-stats";
import { MotivationCard } from "@/components/dashboard/motivation-card";
import { GoalsList } from "@/components/dashboard/goals-list";
import { AddGoalDialog } from "@/components/dashboard/add-goal-dialog";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { goals as initialGoals, type Goal } from "@/lib/data";

export default function DashboardPage() {
  const [goals, setGoals] = useState<Goal[]>(initialGoals);

  const handleGoalAdded = (newGoal: Goal) => {
    setGoals(prev => [...prev, newGoal]);
  };

  return (
    <AppLayout>
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold font-headline">Dashboard</h1>
            <p className="text-muted-foreground">Welcome back! Here's your savings overview.</p>
          </div>
          <AddGoalDialog onGoalAdded={handleGoalAdded}>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Add New Goal
            </Button>
          </AddGoalDialog>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <UserStats />
          <MotivationCard />
        </div>
        
        <GoalsList goals={goals} />
      </div>
    </AppLayout>
  );
}
