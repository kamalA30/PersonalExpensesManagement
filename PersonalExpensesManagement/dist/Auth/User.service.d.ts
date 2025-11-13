import { Model } from 'mongoose';
import { User } from './User.entity';
export declare class UsersService {
    private userModel;
    constructor(userModel: Model<User>);
    findOneByEmail(email: string): Promise<User | null>;
    findOneByUsername(username: string): Promise<User | null>;
    createUser(createUserDto: {
        email: string;
        password: string;
        name: string;
        username: string;
    }): Promise<User>;
    upsertIncome(id: string, amount: string): Promise<{
        message: string;
    }>;
}
