import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreateMovimientoDto } from './dto/create-movimiento.dto.js';
import { DatabaseService } from '../database/database.service.js';
import { FilterMovimientoDto } from './dto/filter-movimiento.dto.js';

@Injectable({})
export class MovimientosService {
  constructor(private readonly database: DatabaseService) {}

  async createMovimiento(userId: string, movimiento: CreateMovimientoDto) {
    try {
      return await this.database.orm.public.Movimiento.create({
        tipo: movimiento.tipo,
        monto: movimiento.monto,
        categoria: movimiento.categoria,
        ...(movimiento.descripcion && { descripcion: movimiento.descripcion }),
        fecha: new Date(movimiento.fecha),
        userId,
      });
    } catch (error) {
      throw new InternalServerErrorException(
        'Ocurrió un error al registrar el movimiento',
      );
    }
  }

  async filtrarMovimiento(userId: string, query: FilterMovimientoDto) {
    try {
      let q = this.database.orm.public.Movimiento.where({
        userId,
        ...(query.tipo && { tipo: query.tipo }),
        ...(query.categoria && { categoria: query.categoria }),
      });

      if (query.desde) {
        const desde = new Date(query.desde);
        q = q.where((m) => m.fecha.gte(desde));
      }

      if (query.hasta) {
        const hasta = new Date(query.hasta);
        q = q.where((m) => m.fecha.lte(hasta));
      }

      return await q.all();
    } catch {
      throw new BadRequestException('Datos incorrectos');
    }
  }

  async obtenerMovimiento(id: string, userId: string) {
    const movimiento = await this.database.orm.public.Movimiento.where({
      id,
      userId,
    }).first();

    if (!movimiento) {
      throw new NotFoundException('Movimiento no encontrado');
    }

    return movimiento;
  }
}
