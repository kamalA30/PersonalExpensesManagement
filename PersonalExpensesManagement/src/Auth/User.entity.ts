import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { IsNotEmpty, IsNumber } from 'class-validator';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ collection: 'books_collection' })
export class User {
  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true })
  password: string;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true, unique: true })
  username: string;

  @IsNumber()
  @IsNotEmpty()
  @Prop({ required: false })
  amount: Number;


}



export const UserSchema = SchemaFactory.createForClass(User);
