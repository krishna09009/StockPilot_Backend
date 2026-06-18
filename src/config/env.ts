import { z } from 'zod';

const postgresUrl = z.string().url().refine(
  (value) => value.startsWith('postgres://') || value.startsWith('postgresql://'),
  'DATABASE_URL must use the postgres or postgresql protocol',
);

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65_535).default(3000),
  DATABASE_URL: postgresUrl,
  CORS_ORIGINS: z.string().min(1).transform((value, context) => {
    const origins = value.split(',').map((origin) => origin.trim()).filter(Boolean);
    if (origins.length === 0) {
      context.addIssue({ code: z.ZodIssueCode.custom, message: 'At least one CORS origin is required' });
      return z.NEVER;
    }
    return origins;
  }),
  JSON_BODY_LIMIT: z.string().regex(/^\d+(b|kb|mb)$/i, 'Use a value such as 100kb or 1mb').default('100kb'),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent']).default('info'),
  SHUTDOWN_TIMEOUT_MS: z.coerce.number().int().positive().default(10_000),
});

export type Env = z.infer<typeof envSchema>;

export function loadEnv(source: NodeJS.ProcessEnv = process.env): Env {
  const result = envSchema.safeParse(source);
  if (!result.success) {
    const problems = result.error.issues
      .map((issue) => `${issue.path.join('.') || 'environment'}: ${issue.message}`)
      .join('; ');
    throw new Error(`Invalid environment configuration: ${problems}`);
  }
  return result.data;
}
