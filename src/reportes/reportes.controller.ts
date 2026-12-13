import { Controller, Get, HttpException, NotFoundException, Req } from '@nestjs/common';
import { ReportesService } from './reportes.service.js';

@Controller('reportes')
export class ReportesController {
  constructor(private readonly reportesService: ReportesService) {}


}
