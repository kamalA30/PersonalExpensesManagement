import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from './User.entity';
import { UsersService } from './User.service';
import { JwtModule } from '@nestjs/jwt';
import { AuthController } from './User.controller'; // تم تغيير AuthController إلى UserController
import { AuthService } from './AuthService';
import * as dotenv from 'dotenv';

dotenv.config();

@Module({
  imports: [
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
    JwtModule.register({
      secret: 'SECRET',
      signOptions: { expiresIn: '1h' },
    }),
  ],
  controllers: [AuthController], 
  providers: [UsersService, AuthService],
  exports: [UsersService, AuthService], 
})
export class UserModule { }