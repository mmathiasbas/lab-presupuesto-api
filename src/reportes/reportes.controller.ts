import { Controller, Get, UseGuards } from '@nestjs/common';
import { ReportesService } from './reportes.service.js';
import { AuthGuard } from '../auth/auth.guard.js';
import { CurrentUser, type JwtPayload } from '../auth/decorators/current-user.decorator.js';

@UseGuards(AuthGuard)
@Controller('reportes')
export class ReportesController {
  constructor(private readonly reportesService: ReportesService) {}

  @Get()
  verBalanceTotal(
    @CurrentUser() user: JwtPayload
  ) {
    return this.reportesService.verBalanceTotal(user.sub)
  }
}
