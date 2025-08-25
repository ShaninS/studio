export type Transaction = {
    date: string;
    amount: number;
};

export type Goal = {
    id: string;
    name: string;
    targetAmount: number;
    currentAmount: number;
    category: string;
    transactions: Transaction[];
};

export let goals: Goal[] = [
    {
        id: '1',
        name: 'New Laptop',
        targetAmount: 50000,
        currentAmount: 12500,
        category: 'Electronics',
        transactions: [
            { date: '2024-01-15', amount: 5000 },
            { date: '2024-02-20', amount: 3000 },
            { date: '2024-03-10', amount: 4500 },
        ],
    },
    {
        id: '2',
        name: 'Trip to Cox\'s Bazar',
        targetAmount: 20000,
        currentAmount: 18000,
        category: 'Travel',
        transactions: [
            { date: '2024-01-05', amount: 10000 },
            { date: '2024-02-10', amount: 5000 },
            { date: '2024-03-01', amount: 3000 },
        ],
    },
    {
        id: '3',
        name: 'University Fees',
        targetAmount: 75000,
        currentAmount: 30000,
        category: 'Education',
        transactions: [
            { date: '2024-01-25', amount: 15000 },
            { date: '2024-03-25', amount: 15000 },
        ],
    },
    {
        id: '4',
        name: 'Emergency Fund',
        targetAmount: 100000,
        currentAmount: 95000,
        category: 'Savings',
        transactions: [
            { date: '2023-01-01', amount: 50000 },
            { date: '2023-06-01', amount: 25000 },
            { date: '2024-01-01', amount: 20000 },
        ],
    },
];

export let user = {
    name: "A. Rahman",
    age: 21,
    tag: "Student",
    qrPayId: "ARAHMAN-EKTK-2024",
    coins: 4500,
    level: "Free User",
    goals: goals,
};

export const addGoal = (goal: Omit<Goal, 'id' | 'currentAmount' | 'transactions'>) => {
    const newGoal: Goal = {
        ...goal,
        id: (goals.length + 1).toString(),
        currentAmount: 0,
        transactions: [],
    };
    goals.push(newGoal);
    return newGoal;
}
