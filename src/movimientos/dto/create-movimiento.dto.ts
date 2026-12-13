import {
  IsString,
  IsOptional,
  IsIn,
  IsDateString,
  Min,
  IsInt,
} from 'class-validator';

export const tipos = ['Ingreso', 'Gasto'] as const;

export type TipoMovimiento = (typeof tipos)[number];

export class CreateMovimientoDto {
  @IsIn(tipos)
  tipo: TipoMovimiento;

  @IsInt()
  @Min(1, { message: 'Los valores no pueden ser negativos' })
  monto: number;

  @IsString()
  categoria: string;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsDateString()
  fecha: string;
}