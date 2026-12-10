import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module.js';
import { MovimientosModule } from './movimientos/movimientos.module.js';
import { UsersModule } from './users/users.module.js';
import { DatabaseModule } from './database/database.module.js';
import { ReportesModule } from './reportes/reportes.module.js';

@Module({
  imports: [AuthModule, MovimientosModule, UsersModule, DatabaseModule, ReportesModule],
  //controllers: [MovimientosController],
  //providers: [AppService],
})
export class AppModule {}
