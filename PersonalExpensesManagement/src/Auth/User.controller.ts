import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './AuthService';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';
import { UsersService } from './User.service';
@ApiBearerAuth()
@ApiTags('User')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService,
    private readonly usersService: UsersService
  ) { }

  // التسجيل
  @Post('sign-up')
  async signUp(@Body() signUpDto: { email: string; password: string; name: string; username: string }) {
    const { email, password, name, username } = signUpDto;
    return this.authService.signUp(email, password, name, username);
  }

  // تسجيل الدخول
  @Post('log-in')


  async logIn(@Body() loginDto: { email: string; password: string }) {
    console.log("Filels 012 ");

    const { email, password } = loginDto;
    return this.authService.login(email, password);
  }


  @Post('upsert')
  async upsertIncome(@Body() data: { id: string, amount: string }) {
    const { amount, id } = data;

    return await this.usersService.upsertIncome(id, amount);
  } س

}
