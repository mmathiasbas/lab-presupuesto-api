import {
  Body,
  Controller,
  Get,
  InternalServerErrorException,
  NotFoundException,
  Param,
  Post,
} from '@nestjs/common';
import { MovimientosService } from './movimientos.service.js';
import { MovimientoDto } from './dto/movimiento.dto.js';
import { CreateMovimientoDto } from './dto/create-movimiento.dto.js';

@Controller('movimientos')
export class MovimientosController {

  constructor(private readonly movimientosService: MovimientosService) {}

  @Post()
  creaMovimiento(@Body() movimientosDto: CreateMovimientoDto) {
    try {
      return this.movimientosService.crearMovimiento(movimientosDto);
    } catch (error) {
      throw new InternalServerErrorException('Error al crear movimento');
    }
  }

  @Get('all')
  listarMovimientos() {
    try {
      return this.movimientosService.listarMovimientos();
    } catch (error) {
      throw new NotFoundException('No hay movimientos registrados');
    }
  }

  @Get(':id')
  obtenerMovimiento(@Param("id") id: number) {
    try {
      return this.movimientosService.obtenerMovimiento(Number(id));
    } catch (error) {
      throw new NotFoundException('El movimiento no existe');
    }
  }
}
