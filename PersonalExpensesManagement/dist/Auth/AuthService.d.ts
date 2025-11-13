import { JwtService } from '@nestjs/jwt';
import { UsersService } from './User.service';
export declare class AuthService {
    private readonly usersService;
    private readonly jwtService;
    constructor(usersService: UsersService, jwtService: JwtService);
    signUp(email: string, password: string, name: string, username: string): Promise<any>;
    validateUser(email: string, password: string): Promise<any>;
    login(email: string, password: string): Promise<{
        access_token: string;
    }>;
}
