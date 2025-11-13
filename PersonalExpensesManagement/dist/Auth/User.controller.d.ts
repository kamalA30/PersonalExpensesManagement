import { AuthService } from './AuthService';
import { UsersService } from './User.service';
export declare class AuthController {
    private readonly authService;
    private readonly usersService;
    constructor(authService: AuthService, usersService: UsersService);
    signUp(signUpDto: {
        email: string;
        password: string;
        name: string;
        username: string;
    }): Promise<any>;
    logIn(loginDto: {
        email: string;
        password: string;
    }): Promise<{
        access_token: string;
    }>;
    upsertIncome(data: {
        id: string;
        amount: string;
    }): Promise<{
        message: string;
    }>;
    س: any;
}
