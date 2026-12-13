import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';

@Injectable()
export class ReportesService {
  constructor(private readonly database: DatabaseService) {}

  async verBalanceTotal(userId: string) {
    const movimientos = await this.database.orm.public.Movimiento.where({
      userId,
    }).all();

    const ingresos = movimientos.reduce((acc, movimiento)=> {
          if(movimiento.tipo === "Ingreso") acc += movimiento.monto;

          return acc
        }
    , 0);

    const ingresosFormateado = ingresos/100;

    const gastos = movimientos.reduce((acc, movimiento) => {
      if (movimiento.tipo === 'Gasto') acc += movimiento.monto;

      return acc;
    }, 0);

    const gastosFormateado = gastos/100;

    const balanceTotal = (ingresos - gastos)/100;

    return {
      "ingresos" : ingresosFormateado.toFixed(2),
      "gastos" : gastosFormateado.toFixed(2),
      "balanceTotal": balanceTotal.toFixed(2),
    }
  }

}
