import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ExpensesDocument = ExpensesEntity & Document;

@Schema({ collection: 'expe' })
export class ExpensesEntity {
  @Prop({ required: true }) // حذف unique هنا
  _id_user: string;

  @Prop({ required: true })
  Value: number;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  Types: string;
}

export const ExpensesSchema = SchemaFactory.createForClass(ExpensesEntity);
