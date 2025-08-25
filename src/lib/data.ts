export type Goal = {
    id: string;
    name: string;
    targetAmount: number;
    currentAmount: number;
    category: string;
};
  
export const goals: Goal[] = [
    {
        id: '1',
        name: 'New Laptop',
        targetAmount: 50000,
        currentAmount: 12500,
        category: 'Electronics',
    },
    {
        id: '2',
        name: 'Trip to Cox\'s Bazar',
        targetAmount: 20000,
        currentAmount: 18000,
        category: 'Travel',
    },
    {
        id: '3',
        name: 'University Fees',
        targetAmount: 75000,
        currentAmount: 30000,
        category: 'Education',
    },
    {
        id: '4',
        name: 'Emergency Fund',
        targetAmount: 100000,
        currentAmount: 95000,
        category: 'Savings',
    },
];

export const user = {
    name: "A. Rahman",
    age: 21,
    tag: "Student",
    qrPayId: "ARAHMAN-EKTK-2024",
    coins: 4500,
    level: "Free User",
    goals: goals,
};
