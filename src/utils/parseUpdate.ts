// Универсальный парсер апдейтов из API Gateway / Cloud Functions
export function parseUpdate(event: any) {
  const raw = event?.body ?? event;
  if (typeof raw === 'string') {
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }
  return raw ?? null;
}
