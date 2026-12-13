import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { UserDto } from './dto/user.dto.js';
import * as argon2 from 'argon2';
import { UserResponseDto } from './dto/response-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { DatabaseService } from '../database/database.service.js';

@Injectable()
export class UsersService {
  constructor(private readonly database: DatabaseService) {}

  async createUser(userDto: UserDto) {
    try {
      const passwordHash: string = await argon2.hash(userDto.password);

      const newUser = await this.database.orm.public.User.create({
        nombre: userDto.nombre,
        email: userDto.email,
        passwordHash: passwordHash,
      });

      const responseUser: UserResponseDto = {
        id: newUser.id,
        email: newUser.email,
        nombre: newUser.nombre,
      };

      return {
        message: 'Usuario creado correctamente',
        user: responseUser,
      };
    } catch (error) {
      if (error instanceof Error && 'code' in error && error.code === '23505') {
        throw new ConflictException('El email ya ha sido registrado');
      }

      throw error;
    }
  }

  async findByEmail(email: string) {
    const user = await this.database.orm.public.User.whereUnique({
      email,
    }).first();

    if (!user) {
      throw new NotFoundException(
        'Usuario no encontrado'
      );
    } else {
      const responseUser: UserResponseDto = {
        id: user.id,
        nombre: user.nombre,
        email: user.email,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      };

      return responseUser;
    }
  }

  async findById(id: string) {
    const user = await this.database.orm.public.User.whereUnique({
      id,
    }).first();

    if (!user) {
      throw new NotFoundException('Usuario no encontrado');
    } else {
      const responseUser: UserResponseDto = {
        id: user.id,
        nombre: user.nombre,
        email: user.email,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      };

      return responseUser;
    }
  }

  async updateUser(user: UpdateUserDto, id: string) {
    try {
      const userUpdate = await this.database.orm.public.User.whereUnique({
        id: id,
      }).update({
        ...(user.nombre && { nombre: user.nombre }),
        ...(user.email && { email: user.email }),
        ...(user.password && {
          passwordHash: await argon2.hash(user.password),
        }),
      });

      if (!userUpdate) {
        throw new NotFoundException('Usuario no encontrado');
      } else {
        return 'Usuario actualizado correctamente';
      }
    } catch (error) {
      if (error instanceof Error && 'code' in error && error.code === '23505') {
        throw new ConflictException('El email ya ha sido registrado');
      }

      throw error;
    }
  }

  async deleteUser(id: string) {
    const userDelete = await this.database.orm.public.User.whereUnique({
      id: id,
    }).delete();

    if (!userDelete) {
      throw new NotFoundException('Usuario no encontrado');
    } else {
      return 'Usuario eliminado correctamente';
    }
  }
}
