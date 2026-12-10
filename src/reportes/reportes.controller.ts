import { Controller, Get, HttpException, NotFoundException, Req } from '@nestjs/common';
import { ReportesService } from './reportes.service.js';
import { NotFoundError } from 'rxjs';

@Controller('reportes')
export class ReportesController {
  constructor(private readonly reportesService: ReportesService) {}

  @Get("balance-total")
  verBalanceTotal() {
    try {
      return this.reportesService.verBalanceTotal();
    } catch (error) {
      throw new NotFoundException("No hay movimientos para calcular el balance")
    }
  }
}
