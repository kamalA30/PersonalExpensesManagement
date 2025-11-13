import { Injectable, UnauthorizedException, NotFoundException, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ExpensesEntity } from './Expenses.entity';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';
import { ObjectId } from 'mongodb';
import * as schedule from 'node-schedule'; 

@Injectable()
export class ExpensesService {
    private booksCollection;
    private readonly logger = new Logger(ExpensesService.name);

    constructor(
        @InjectModel(ExpensesEntity.name) private expensesModel: Model<ExpensesEntity>,
        @InjectConnection() private readonly connection: Connection
    ) {
        this.booksCollection = this.connection.collection('books_collection'); 
        this.scheduleMonthlyClear(); 
    }

    // 🔹 1️⃣ إنشاء نفقة جديدة
    async create(_id_user: string, Value: number, name: string, Types: string): Promise<any> {
        if (!_id_user || _id_user === 'null') {
            throw new UnauthorizedException('Invalid user ID');
        }

        const newExpense = new this.expensesModel({ _id_user, Value, name, Types });

        console.log('Creating expense for user:', _id_user);

        await newExpense.save();
        return { message: 'Values added successfully' };
    }

    // 🔹 2️⃣ حساب `amount` بعد طرح إجمالي `Value` بدون تعديل البيانات
    async calculateAmount(userId: string) {
        if (!userId) {
            throw new UnauthorizedException('Invalid user ID');
        }

        // 🟢 جمع جميع قيم `Value` الخاصة بالمستخدم
        const totalExpenses = await this.expensesModel.aggregate([
            { $match: { _id_user: userId } },
            { $group: { _id: null, total: { $sum: "$Value" } } }
        ]);

        const totalValue = totalExpenses.length > 0 ? totalExpenses[0].total : 0;

        // 🟢 جلب `amount` من `books_collection`
        const book = await this.booksCollection.findOne({ _id: new ObjectId(userId) });

        if (!book) {
            console.warn(`User ID ${userId} not found in books_collection, returning default values.`);
            return {
                userId,
                originalAmount: 0,
                totalExpenses: totalValue,
                finalAmount: -totalValue
            };
        }

        const finalAmount = book.amount - totalValue;

        return {
            userId,
            originalAmount: book.amount,
            totalExpenses: totalValue,
            finalAmount
        };
    }

    // 🔹 3️⃣ حساب متوسط الصرف اليومي
    async calculateDailyAverage(userId: string) {
        if (!userId) {
            throw new UnauthorizedException('Invalid user ID');
        }

        const totalExpenses = await this.expensesModel.aggregate([
            { $match: { _id_user: userId } },
            { $group: { _id: null, total: { $sum: "$Value" } } }
        ]);

        const totalValue = totalExpenses.length > 0 ? totalExpenses[0].total : 0;

        // حساب عدد الأيام منذ بداية الشهر
        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const daysPassed = Math.max(Math.ceil((now.getTime() - startOfMonth.getTime()) / (1000 * 60 * 60 * 24)), 1);

        const dailyAverage = totalValue / daysPassed;

        return {
            userId,
            totalExpenses: totalValue,
            daysPassed,
            dailyAverage
        };
    }

    // 🔹 4️⃣ جلب جميع النفقات بناءً على `Types`
    async getExpensesByType(userId: string, type: string) {
        if (!userId) {
            throw new UnauthorizedException('Invalid user ID');
        }

        const expenses = await this.expensesModel.find({ _id_user: userId, Types: type });

        if (!expenses.length) {
            throw new NotFoundException(`No expenses found for type: ${type}`);
        }

        return expenses;
    }

    // 🔹 5️⃣ حذف جميع النفقات في بداية كل شهر تلقائيًا
    async clearExpensesMonthly() {
        const now = new Date();
        const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

        const result = await this.expensesModel.deleteMany({});

        this.logger.log(`All expenses have been deleted on ${firstDayOfMonth}. Deleted: ${result.deletedCount}`);
        return { message: `All expenses have been cleared for the new month.` };
    }

    // 🔹 6️⃣⏰ جدولة الحذف التلقائي في بداية كل شهر
    private scheduleMonthlyClear() {
        schedule.scheduleJob('0 0 1 * *', async () => {
            await this.clearExpensesMonthly();
        });

        this.logger.log('Scheduled task to clear expenses at the beginning of each month.');
    }
}
