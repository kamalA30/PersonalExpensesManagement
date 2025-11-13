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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExpensesController = void 0;
const common_1 = require("@nestjs/common");
const ExpensesService_1 = require("./ExpensesService");
const Expenses_decorator_1 = require("./Expenses.decorator");
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const swagger_2 = require("@nestjs/swagger");
class AddExpenseDto {
}
__decorate([
    (0, swagger_2.ApiProperty)({ example: 100, description: 'قيمة النفقات' }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], AddExpenseDto.prototype, "Value", void 0);
__decorate([
    (0, swagger_2.ApiProperty)({ example: 'طعام', description: 'اسم النفقات' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AddExpenseDto.prototype, "name", void 0);
__decorate([
    (0, swagger_2.ApiProperty)({ example: 'ضروري', description: 'نوع النفقات (ضروري، كمالي، ...)' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AddExpenseDto.prototype, "Types", void 0);
let ExpensesController = class ExpensesController {
    constructor(expensesService) {
        this.expensesService = expensesService;
    }
    async addExpense(_id_user, signUpDto) {
        if (!_id_user || _id_user === 'null') {
            throw new common_1.UnauthorizedException('Invalid user ID in token');
        }
        const { Value, name, Types } = signUpDto;
        return await this.expensesService.create(_id_user, Value, name, Types);
    }
    async getCalculatedAmount(_id_user) {
        if (!_id_user || _id_user === 'null') {
            throw new common_1.UnauthorizedException('Invalid user ID in token');
        }
        return await this.expensesService.calculateAmount(_id_user);
    }
    async getDailyAverage(_id_user) {
        if (!_id_user || _id_user === 'null') {
            throw new common_1.UnauthorizedException('Invalid user ID in token');
        }
        return await this.expensesService.calculateDailyAverage(_id_user);
    }
    async getExpensesByType(_id_user, type) {
        if (!_id_user || _id_user === 'null') {
            throw new common_1.UnauthorizedException('Invalid user ID in token');
        }
        return await this.expensesService.getExpensesByType(_id_user, type);
    }
    async clearExpenses() {
        return await this.expensesService.clearExpensesMonthly();
    }
};
exports.ExpensesController = ExpensesController;
__decorate([
    (0, common_1.Post)('user'),
    (0, swagger_1.ApiOperation)({ summary: 'إضافة نفقات جديدة للمستخدم' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'تمت إضافة النفقات بنجاح' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'مستخدم غير مصرح' }),
    (0, swagger_1.ApiBody)({ type: AddExpenseDto }),
    __param(0, (0, Expenses_decorator_1.User)('_id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, AddExpenseDto]),
    __metadata("design:returntype", Promise)
], ExpensesController.prototype, "addExpense", null);
__decorate([
    (0, common_1.Get)('calculate-amount'),
    (0, swagger_1.ApiOperation)({ summary: 'حساب المبلغ المتبقي' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'المبلغ بعد الطرح' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'مستخدم غير مصرح' }),
    __param(0, (0, Expenses_decorator_1.User)('_id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ExpensesController.prototype, "getCalculatedAmount", null);
__decorate([
    (0, common_1.Get)('daily-average'),
    (0, swagger_1.ApiOperation)({ summary: 'حساب متوسط الصرف اليومي' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'متوسط الصرف اليومي' }),
    __param(0, (0, Expenses_decorator_1.User)('_id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ExpensesController.prototype, "getDailyAverage", null);
__decorate([
    (0, common_1.Get)('by-type/:type'),
    (0, swagger_1.ApiOperation)({ summary: 'عرض النفقات حسب النوع' }),
    (0, swagger_1.ApiParam)({ name: 'type', example: 'ضروري', description: 'نوع النفقات' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'قائمة النفقات حسب النوع' }),
    __param(0, (0, Expenses_decorator_1.User)('_id')),
    __param(1, (0, common_1.Param)('type')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], ExpensesController.prototype, "getExpensesByType", null);
__decorate([
    (0, common_1.Delete)('clear'),
    (0, swagger_1.ApiOperation)({ summary: 'حذف جميع النفقات الشهرية' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'تم حذف جميع النفقات' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ExpensesController.prototype, "clearExpenses", null);
exports.ExpensesController = ExpensesController = __decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiTags)('Expenses'),
    (0, common_1.Controller)('expenses'),
    __metadata("design:paramtypes", [ExpensesService_1.ExpensesService])
], ExpensesController);
//# sourceMappingURL=ExpensesController.js.map