import { Injectable, OnModuleInit } from '@nestjs/common';
import { db } from '../prisma/db.js';

@Injectable()
export class DatabaseService implements OnModuleInit {
  readonly orm = db.orm;

  async onModuleInit(): Promise<void> {
    await db.connect();
  }

}
