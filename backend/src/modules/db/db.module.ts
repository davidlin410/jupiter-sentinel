import { Pool } from 'pg';
import { Module, Global } from '@nestjs/common';
import { registerType } from 'pgvector/pg'; // ✅ Correct for v0.2.x

const PG_DSN = process.env.PG_DSN || 'postgres://postgres:pass@localhost:5432/faces';

@Global()
@Module({
  providers: [
    {
      provide: 'PG_POOL',
      useFactory: async () => {
        const pool = new Pool({ connectionString: PG_DSN });
        registerType(pool); // ✅ registers the vector type
        await pool.query('SELECT 1');
        return pool;
      },
    },
  ],
  exports: ['PG_POOL'],
})
export class DbModule {}
