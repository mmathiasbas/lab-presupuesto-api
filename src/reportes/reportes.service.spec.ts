import { Test, TestingModule } from '@nestjs/testing';
import { vi } from 'vitest';
import { ReportesService } from './reportes.service.js';
import { DatabaseService } from '../database/database.service.js';

describe('ReportesService', () => {
  let service: ReportesService;

  const mockAll = vi.fn();
  const mockWhere = vi.fn(() => ({ all: mockAll }));

  const mockDatabaseService = {
    orm: {
      public: {
        Movimiento: {
          where: mockWhere,
        },
      },
    },
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ReportesService,
        { provide: DatabaseService, useValue: mockDatabaseService },
      ],
    }).compile();

    service = module.get<ReportesService>(ReportesService);
  });

  it('debe devolver 0.00 cuando no hay movimientos', async () => {
    mockAll.mockResolvedValue([]);

    const result = await service.verBalanceTotal('user-1');

    expect(mockWhere).toHaveBeenCalledWith({ userId: 'user-1' });
    expect(result).toEqual({
      ingresos: '0.00',
      gastos: '0.00',
      balanceTotal: '0.00',
    });
  });

  it('debe calcular correctamente solo ingresos', async () => {
    mockAll.mockResolvedValue([{ tipo: 'Ingreso', monto: 10050 }]);

    const result = await service.verBalanceTotal('user-1');

    expect(result).toEqual({
      ingresos: '100.50',
      gastos: '0.00',
      balanceTotal: '100.50',
    });
  });

  it('debe calcular ingresos menos gastos', async () => {
    mockAll.mockResolvedValue([
      { tipo: 'Ingreso', monto: 10000 },
      { tipo: 'Gasto', monto: 3550 },
    ]);

    const result = await service.verBalanceTotal('user-1');

    expect(result).toEqual({
      ingresos: '100.00',
      gastos: '35.50',
      balanceTotal: '64.50',
    });
  });

  it('debe manejar balance negativo', async () => {
    mockAll.mockResolvedValue([
      { tipo: 'Ingreso', monto: 1000 },
      { tipo: 'Gasto', monto: 2500 },
    ]);

    const result = await service.verBalanceTotal('user-1');

    expect(result).toEqual({
      ingresos: '10.00',
      gastos: '25.00',
      balanceTotal: '-15.00',
    });
  });
});
