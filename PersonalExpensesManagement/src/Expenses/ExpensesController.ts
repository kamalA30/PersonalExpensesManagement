import { Controller, Post, Get, Delete, Body, UnauthorizedException, Param } from '@nestjs/common';
import { ExpensesService } from './ExpensesService';
import { User } from './Expenses.decorator';
import { ApiBearerAuth, ApiTags, ApiOperation, ApiResponse, ApiBody, ApiParam } from '@nestjs/swagger';
import { IsNumber, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

// ✅ DTO لتمثيل بيانات إضافة النفقات
class AddExpenseDto {
    @ApiProperty({ example: 100, description: 'قيمة النفقات' })
    @IsNumber()
    Value: number;

    @ApiProperty({ example: 'طعام', description: 'اسم النفقات' })
    @IsString()
    name: string;

    @ApiProperty({ example: 'ضروري', description: 'نوع النفقات (ضروري، كمالي، ...)' })
    @IsString()
    Types: string;
}

@ApiBearerAuth()
@ApiTags('Expenses')
@Controller('expenses')
export class ExpensesController {
    constructor(private readonly expensesService: ExpensesService) { }

    // 🔹 1️⃣ إضافة نفقات جديدة للمستخدم
    @Post('user')
    @ApiOperation({ summary: 'إضافة نفقات جديدة للمستخدم' })
    @ApiResponse({ status: 201, description: 'تمت إضافة النفقات بنجاح' })
    @ApiResponse({ status: 401, description: 'مستخدم غير مصرح' })
    @ApiBody({ type: AddExpenseDto })
    async addExpense(
        @User('_id') _id_user: string,
        @Body() signUpDto: AddExpenseDto
    ) {
        if (!_id_user || _id_user === 'null') {
            throw new UnauthorizedException('Invalid user ID in token');
        }

        const { Value, name, Types } = signUpDto;
        return await this.expensesService.create(_id_user, Value, name, Types);
    }

    // 🔹 2️⃣ حساب المبلغ بعد الطرح بدون تعديل البيانات
    @Get('calculate-amount')
    @ApiOperation({ summary: 'حساب المبلغ المتبقي' })
    @ApiResponse({ status: 200, description: 'المبلغ بعد الطرح' })
    @ApiResponse({ status: 401, description: 'مستخدم غير مصرح' })
    async getCalculatedAmount(@User('_id') _id_user: string) {
        if (!_id_user || _id_user === 'null') {
            throw new UnauthorizedException('Invalid user ID in token');
        }

        return await this.expensesService.calculateAmount(_id_user);
    }

    // 🔹 3️⃣ حساب متوسط الصرف اليومي
    @Get('daily-average')
    @ApiOperation({ summary: 'حساب متوسط الصرف اليومي' })
    @ApiResponse({ status: 200, description: 'متوسط الصرف اليومي' })
    async getDailyAverage(@User('_id') _id_user: string) {
        if (!_id_user || _id_user === 'null') {
            throw new UnauthorizedException('Invalid user ID in token');
        }

        return await this.expensesService.calculateDailyAverage(_id_user);
    }

    // 🔹 4️⃣ عرض جميع القيم بناءً على النوع
    @Get('by-type/:type')
    @ApiOperation({ summary: 'عرض النفقات حسب النوع' })
    @ApiParam({ name: 'type', example: 'ضروري', description: 'نوع النفقات' })
    @ApiResponse({ status: 200, description: 'قائمة النفقات حسب النوع' })
    async getExpensesByType(@User('_id') _id_user: string, @Param('type') type: string) {
        if (!_id_user || _id_user === 'null') {
            throw new UnauthorizedException('Invalid user ID in token');
        }

        return await this.expensesService.getExpensesByType(_id_user, type);
    }

    // 🔹 5️⃣ حذف جميع النفقات تلقائيًا
    @Delete('clear')
    @ApiOperation({ summary: 'حذف جميع النفقات الشهرية' })
    @ApiResponse({ status: 200, description: 'تم حذف جميع النفقات' })
    async clearExpenses() {
        return await this.expensesService.clearExpensesMonthly();
    }
}
