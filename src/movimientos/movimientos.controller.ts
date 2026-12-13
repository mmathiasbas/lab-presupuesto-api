import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  UseGuards,
} from '@nestjs/common';
import { MovimientosService } from './movimientos.service.js';
import { CreateMovimientoDto } from './dto/create-movimiento.dto.js';
import { AuthGuard } from '../auth/auth.guard.js';
import {
  CurrentUser,
  type JwtPayload,
} from '../auth/decorators/current-user.decorator.js';
import { Query } from '@nestjs/common';
import { FilterMovimientoDto } from './dto/filter-movimiento.dto.js';

@UseGuards(AuthGuard)
@Controller('movimientos')
export class MovimientosController {
  constructor(private readonly movimientosService: MovimientosService) {}

  @Post()
  creaMovimiento(
    @CurrentUser() user: JwtPayload,
    @Body() movimientosDto: CreateMovimientoDto,
  ) {
    return this.movimientosService.createMovimiento(user.sub, movimientosDto);
  }

  @Get(':id')
  obtenerMovimiento(
    @CurrentUser() user: JwtPayload,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.movimientosService.obtenerMovimiento(id, user.sub);
  }

  @Get()
  filtrarMovimientos(
    @CurrentUser() user: JwtPayload,
    @Query() filtros: FilterMovimientoDto,
  ) {
    return this.movimientosService.filtrarMovimiento(user.sub, filtros);
  }
}
