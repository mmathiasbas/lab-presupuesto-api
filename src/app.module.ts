import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module.js';
import { MovimientosModule } from './movimientos/movimientos.module.js';
import { UsersModule } from './users/users.module.js';
import { DatabaseModule } from './database/database.module.js';
import { ReportesModule } from './reportes/reportes.module.js';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    AuthModule,
    MovimientosModule,
    UsersModule,
    DatabaseModule,
    ReportesModule,
  ],
})
export class AppModule {}
