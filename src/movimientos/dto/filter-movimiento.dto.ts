import { IsDateString, IsIn, IsOptional, IsString } from 'class-validator';
import { type TipoMovimiento, tipos } from './create-movimiento.dto.js';

export class FilterMovimientoDto {
  @IsOptional()
  @IsIn(tipos)
  tipo?: TipoMovimiento

  @IsOptional()
  @IsString()
  categoria?: string

  @IsOptional()
  @IsDateString()
  desde?: string

  @IsOptional()
  @IsDateString()
  hasta?: string
}