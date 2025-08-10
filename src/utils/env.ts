import dotenv from 'dotenv';
dotenv.config();

// Храним как nullable, чтобы не падать при импорте модулей
export const BOT_TOKEN: string | null = process.env.BOT_TOKEN ?? null;

export const ADMIN_ID: number | null = process.env.ADMIN_ID
  ? parseInt(process.env.ADMIN_ID, 10)
  : null;
