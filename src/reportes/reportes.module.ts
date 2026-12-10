import { Module } from '@nestjs/common';
import { ReportesController } from './reportes.controller.js';
import { ReportesService } from './reportes.service.js';
import { MovimientosModule } from '../movimientos/movimientos.module.js';

@Module({
  controllers: [ReportesController],
  providers: [ReportesService],
  imports: [MovimientosModule]
})
export class ReportesModule {}
