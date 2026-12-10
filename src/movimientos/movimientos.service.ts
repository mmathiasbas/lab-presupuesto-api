import { Injectable } from '@nestjs/common';
import { MovimientoDto } from './dto/movimiento.dto.js';
import { CreateMovimientoDto } from './dto/create-movimiento.dto.js';

@Injectable({})
export class MovimientosService {

  private movimientos: MovimientoDto[] = [];
  private contador: number = 0;

  obtenerArrayMovimientos(): MovimientoDto[] {
    return this.movimientos;
  }

  crearMovimiento(createMovimientoDto: CreateMovimientoDto) {

    const newMovimiento: MovimientoDto = {
      ...createMovimientoDto,
      id: this.contador++,
    };

    this.movimientos.push(newMovimiento);

    return "Movimiento creado con exito con id: " + newMovimiento.id;
  }

  obtenerMovimiento(id: number) {
    const result: MovimientoDto | undefined = this.movimientos.find(
      (movimiento: MovimientoDto): boolean =>
        id === movimiento.id
    );

    if (result === undefined) {
      return "El movimiento no existe";
    } else {
      return result;
    }
  }

  listarMovimientos() {
    return this.movimientos;
  }

}
