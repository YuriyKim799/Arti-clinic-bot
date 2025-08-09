export const BOT_TOKEN = (() => {
  const t = process.env.BOT_TOKEN;
  if (!t) throw new Error('BOT_TOKEN is not set');
  return t;
})();

export const ADMIN_ID: number | null = process.env.ADMIN_ID
  ? parseInt(process.env.ADMIN_ID, 10)
  : null;
