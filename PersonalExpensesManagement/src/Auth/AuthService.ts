import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from './User.service'; // خدمة المستخدمين
import * as bcrypt from 'bcrypt';
const SECRET = process.env.SECRET

@Injectable()
export class AuthService {
    constructor(
        private readonly usersService: UsersService,
        private readonly jwtService: JwtService,
    ) { }

    // التسجيل (Sign-up)
    async signUp(email: string, password: string, name: string, username: string): Promise<any> {
        // التحقق من وجود البريد الإلكتروني أو اسم المستخدم
        const existingEmail = await this.usersService.findOneByEmail(email);
        if (existingEmail) {
            throw new ConflictException('Email is already in use');
        }

        const existingUsername = await this.usersService.findOneByUsername(username);
        if (existingUsername) {
            throw new ConflictException('Username is already in use');
        }

        // تشفير كلمة المرور
        const hashedPassword = await bcrypt.hash(password, 10);

        // إنشاء المستخدم
        const newUser = await this.usersService.createUser({
            email,
            password: hashedPassword,
            name,
            username,
        });

        return { message: 'User registered successfully', userId: newUser };
    }

    // التحقق من بيانات تسجيل الدخول
    async validateUser(email: string, password: string): Promise<any> {
        const user = await this.usersService.findOneByEmail(email);
        if (user && await bcrypt.compare(password, user.password)) {
            return user;
        }
        return null;
    }

    async login(email: string, password: string): Promise<{ access_token: string }> {
        const user = await this.validateUser(email, password);
        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const payload = { username: user.username, _id: user._id };
        return {

            access_token: this.jwtService.sign(payload),



        };
    }




}
