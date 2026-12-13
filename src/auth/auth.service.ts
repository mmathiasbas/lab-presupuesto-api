import {
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
import { LoginDto } from './dto/login.dto.js';
import { AuthUserDto } from './dto/authUser.dto.js';
import * as argon2 from 'argon2';
import { JwtService } from '@nestjs/jwt';
import { RegisterDto } from './dto/register.dto.js';
import { UsersService } from '../users/users.service.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly database: DatabaseService,
    private readonly jwtService: JwtService,
    private readonly usersService: UsersService,
  ) {}

  async findByEmailWithPassword(email: string) {
    const user = await this.database.orm.public.User.whereUnique({
      email,
    }).first();

    if (!user) {
      throw new UnauthorizedException('Credenciales incorrectas');
    }

    const loginUser: AuthUserDto = {
      id: user.id,
      email: user.email,
      passwordHash: user.passwordHash,
    };

    return loginUser;
  }

  async login(user: LoginDto) {
    const authUser: AuthUserDto = await this.findByEmailWithPassword(
      user.email,
    );
    const isPasswordValid = await argon2.verify(
      authUser.passwordHash,
      user.password,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Credenciales incorrectas');
    }
    const payload = {
      sub: authUser.id,
      email: authUser.email,
    };

    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }

  async register(newUser: RegisterDto) {
    const createUser =  (await this.usersService.createUser(newUser)).user;

    const payload = {
      sub: createUser.id,
      email: createUser.email,
    }

    return {
      access_token: await this.jwtService.signAsync(payload)
    }
  }
}
