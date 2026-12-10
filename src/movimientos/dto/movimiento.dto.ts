import { CreateMovimientoDto} from './create-movimiento.dto.js';
import { IsNotEmpty, IsNumber } from 'class-validator';

export class MovimientoDto extends CreateMovimientoDto {

  @IsNotEmpty()
  @IsNumber()
  id: number;
}