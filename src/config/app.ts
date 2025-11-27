import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
  PORT: z.string().default('3000'),
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  OPENAI_API_KEY: z.string().min(1, 'OPENAI_API_KEY is required'),
});

const env = envSchema.parse(process.env);

export const appConfig = {
  port: Number(env.PORT) || 3000,
  env: env.NODE_ENV,
  openai: {
    apiKey: env.OPENAI_API_KEY,
    model: 'gpt-4o-mini',
  },
};
