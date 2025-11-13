import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './User.entity'; // مخطط المستخدم
import { ObjectId } from 'mongodb';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) { }

  async findOneByEmail(email: string): Promise<User | null> {
    return this.userModel.findOne({ email });
  }

  async findOneByUsername(username: string): Promise<User | null> {
    return this.userModel.findOne({ username });
  }

  async createUser(createUserDto: { email: string; password: string; name: string; username: string }): Promise<User> {
    const newUser = new this.userModel(createUserDto);
    return newUser.save();
  }

  async upsertIncome(id: string, amount: string) {
    const filter = id ? { _id: new ObjectId(id) } : {};
    const update = { $set: { amount: amount, date: new Date() } };

    const result = await this.userModel.updateOne(filter, update, { upsert: true });

    return result.upsertedCount > 0
      ? { message: 'تمت الإضافة بنجاح' }
      : { message: 'تم التعديل بنجاح' };
  }

}
