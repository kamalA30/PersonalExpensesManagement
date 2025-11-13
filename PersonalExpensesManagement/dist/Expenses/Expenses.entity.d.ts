import { Document } from 'mongoose';
export type ExpensesDocument = ExpensesEntity & Document;
export declare class ExpensesEntity {
    _id_user: string;
    Value: number;
    name: string;
    Types: string;
}
export declare const ExpensesSchema: import("mongoose").Schema<ExpensesEntity, import("mongoose").Model<ExpensesEntity, any, any, any, Document<unknown, any, ExpensesEntity> & ExpensesEntity & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, ExpensesEntity, Document<unknown, {}, import("mongoose").FlatRecord<ExpensesEntity>> & import("mongoose").FlatRecord<ExpensesEntity> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
