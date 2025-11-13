"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var ExpensesService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExpensesService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const Expenses_entity_1 = require("./Expenses.entity");
const mongoose_3 = require("@nestjs/mongoose");
const mongoose_4 = require("mongoose");
const mongodb_1 = require("mongodb");
const schedule = require("node-schedule");
let ExpensesService = ExpensesService_1 = class ExpensesService {
    constructor(expensesModel, connection) {
        this.expensesModel = expensesModel;
        this.connection = connection;
        this.logger = new common_1.Logger(ExpensesService_1.name);
        this.booksCollection = this.connection.collection('books_collection');
        this.scheduleMonthlyClear();
    }
    async create(_id_user, Value, name, Types) {
        if (!_id_user || _id_user === 'null') {
            throw new common_1.UnauthorizedException('Invalid user ID');
        }
        const newExpense = new this.expensesModel({ _id_user, Value, name, Types });
        console.log('Creating expense for user:', _id_user);
        await newExpense.save();
        return { message: 'Values added successfully' };
    }
    async calculateAmount(userId) {
        if (!userId) {
            throw new common_1.UnauthorizedException('Invalid user ID');
        }
        const totalExpenses = await this.expensesModel.aggregate([
            { $match: { _id_user: userId } },
            { $group: { _id: null, total: { $sum: "$Value" } } }
        ]);
        const totalValue = totalExpenses.length > 0 ? totalExpenses[0].total : 0;
        const book = await this.booksCollection.findOne({ _id: new mongodb_1.ObjectId(userId) });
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
    async calculateDailyAverage(userId) {
        if (!userId) {
            throw new common_1.UnauthorizedException('Invalid user ID');
        }
        const totalExpenses = await this.expensesModel.aggregate([
            { $match: { _id_user: userId } },
            { $group: { _id: null, total: { $sum: "$Value" } } }
        ]);
        const totalValue = totalExpenses.length > 0 ? totalExpenses[0].total : 0;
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
    async getExpensesByType(userId, type) {
        if (!userId) {
            throw new common_1.UnauthorizedException('Invalid user ID');
        }
        const expenses = await this.expensesModel.find({ _id_user: userId, Types: type });
        if (!expenses.length) {
            throw new common_1.NotFoundException(`No expenses found for type: ${type}`);
        }
        return expenses;
    }
    async clearExpensesMonthly() {
        const now = new Date();
        const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const result = await this.expensesModel.deleteMany({});
        this.logger.log(`All expenses have been deleted on ${firstDayOfMonth}. Deleted: ${result.deletedCount}`);
        return { message: `All expenses have been cleared for the new month.` };
    }
    scheduleMonthlyClear() {
        schedule.scheduleJob('0 0 1 * *', async () => {
            await this.clearExpensesMonthly();
        });
        this.logger.log('Scheduled task to clear expenses at the beginning of each month.');
    }
};
exports.ExpensesService = ExpensesService;
exports.ExpensesService = ExpensesService = ExpensesService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(Expenses_entity_1.ExpensesEntity.name)),
    __param(1, (0, mongoose_3.InjectConnection)()),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_4.Connection])
], ExpensesService);
//# sourceMappingURL=ExpensesService.js.map