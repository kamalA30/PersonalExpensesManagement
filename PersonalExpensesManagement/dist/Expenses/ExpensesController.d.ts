import { ExpensesService } from './ExpensesService';
declare class AddExpenseDto {
    Value: number;
    name: string;
    Types: string;
}
export declare class ExpensesController {
    private readonly expensesService;
    constructor(expensesService: ExpensesService);
    addExpense(_id_user: string, signUpDto: AddExpenseDto): Promise<any>;
    getCalculatedAmount(_id_user: string): Promise<{
        userId: string;
        originalAmount: any;
        totalExpenses: any;
        finalAmount: number;
    }>;
    getDailyAverage(_id_user: string): Promise<{
        userId: string;
        totalExpenses: any;
        daysPassed: number;
        dailyAverage: number;
    }>;
    getExpensesByType(_id_user: string, type: string): Promise<(import("mongoose").Document<unknown, {}, import("./Expenses.entity").ExpensesEntity> & import("./Expenses.entity").ExpensesEntity & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    clearExpenses(): Promise<{
        message: string;
    }>;
}
export {};
