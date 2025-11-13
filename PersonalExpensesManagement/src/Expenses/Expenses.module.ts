import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ExpensesEntity, ExpensesSchema } from './Expenses.entity';
import { JwtModule } from '@nestjs/jwt';
import { ExpensesController } from './ExpensesController'; // استبدل AuthController بـ UserController
import { ExpensesService } from './ExpensesService';
const SECRET = process.env.SECRET
@Module({
  imports: [
    MongooseModule.forFeature([{ name: ExpensesEntity.name, schema: ExpensesSchema }]),
    JwtModule.register({
      secret: 'SECRET',
      signOptions: { expiresIn: '1h' },
    }),
  ],
  controllers: [ExpensesController], 
  providers: [ExpensesService],
})

export class Expensesmodule { }
