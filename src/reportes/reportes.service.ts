import { Injectable } from '@nestjs/common';
import { MovimientosService } from '../movimientos/movimientos.service.js';
import { MovimientoDto } from '../movimientos/dto/movimiento.dto.js';
import { CreateMovimientoDto } from '../movimientos/dto/create-movimiento.dto.js';

function formatearMonto(balanceTotalNumerico: number): string {
  return (balanceTotalNumerico / 100).toFixed(2);
}

function montoConSigno(movimiento: CreateMovimientoDto) {
  return movimiento.tipo === 'Ingreso' ? movimiento.monto : -movimiento.monto;
}

function calcularBalance(movimientos: MovimientoDto[]): number {
  return movimientos.reduce((acc: number, val: MovimientoDto): number => {
    acc += montoConSigno(val);
    return acc;
  }, 0);
}

@Injectable()
export class ReportesService {
  constructor(private movimientosService: MovimientosService) {}

  verBalanceTotal() {
    const balanceTotalNumerico: number = calcularBalance(
      this.movimientosService.obtenerArrayMovimientos(),
    );

    return formatearMonto(balanceTotalNumerico);
  }
}
