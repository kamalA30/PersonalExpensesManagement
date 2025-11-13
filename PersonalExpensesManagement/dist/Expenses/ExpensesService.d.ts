import { Model } from 'mongoose';
import { ExpensesEntity } from './Expenses.entity';
import { Connection } from 'mongoose';
export declare class ExpensesService {
    private expensesModel;
    private readonly connection;
    private booksCollection;
    private readonly logger;
    constructor(expensesModel: Model<ExpensesEntity>, connection: Connection);
    create(_id_user: string, Value: number, name: string, Types: string): Promise<any>;
    calculateAmount(userId: string): Promise<{
        userId: string;
        originalAmount: any;
        totalExpenses: any;
        finalAmount: number;
    }>;
    calculateDailyAverage(userId: string): Promise<{
        userId: string;
        totalExpenses: any;
        daysPassed: number;
        dailyAverage: number;
    }>;
    getExpensesByType(userId: string, type: string): Promise<(import("mongoose").Document<unknown, {}, ExpensesEntity> & ExpensesEntity & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    clearExpensesMonthly(): Promise<{
        message: string;
    }>;
    private scheduleMonthlyClear;
}
