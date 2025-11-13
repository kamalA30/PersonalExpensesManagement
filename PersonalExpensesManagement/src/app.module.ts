import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './Auth/User.module';
import { Expensesmodule } from './Expenses/Expenses.module';

import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
const DB_URL = "mongodb+srv://mass--01mas:5dPDLtppPfp4UDW2@cluster0.ecjsg0g.mongodb.net/kalhaddad "

@Module({
  imports: [
    ConfigModule.forRoot(), // تحميل متغيرات البيئة من ملف .env
    MongooseModule.forRoot(DB_URL), // تهيئة اتصال MongoDB
    UserModule,
    Expensesmodule
  ],
  controllers: [AppController], // تسجيل الكنترولر الرئيسي
  providers: [AppService], // تسجيل الخدمات
})
export class AppModule { }
