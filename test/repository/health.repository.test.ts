import type { Pool } from 'pg';
import { PostgresHealthRepository } from '../../src/repository/health.repository.js';

describe('PostgresHealthRepository', () => {
  it('checks the database with a lightweight query', async () => {
    const query = jest.fn().mockResolvedValue({ rows: [{ '?column?': 1 }] });
    const pool = { query } as unknown as Pool;
    const repository = new PostgresHealthRepository(pool);

    await repository.checkDatabase();

    expect(query).toHaveBeenCalledTimes(1);
    expect(query).toHaveBeenCalledWith('SELECT 1');
  });

  it('propagates database failures', async () => {
    const databaseError = new Error('database unavailable');
    const pool = { query: jest.fn().mockRejectedValue(databaseError) } as unknown as Pool;
    const repository = new PostgresHealthRepository(pool);

    await expect(repository.checkDatabase()).rejects.toBe(databaseError);
  });
});
