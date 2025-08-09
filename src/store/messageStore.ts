export type StoreEntry = { userChatId: number; timestamp: number };

const store = new Map<number, StoreEntry>();

export const messageStore = {
  set: (messageId: number, entry: StoreEntry) => store.set(messageId, entry),
  get: (messageId: number) => store.get(messageId),
  delete: (messageId: number) => store.delete(messageId),
  cleanup: (now = Date.now()) => {
    const oneDay = 24 * 60 * 60 * 1000;
    let count = 0;
    for (const [id, { timestamp }] of store.entries()) {
      if (now - timestamp > oneDay) {
        store.delete(id);
        count++;
      }
    }
    if (count > 0) console.log(`Очищено ${count} устаревших записей`);
  },
};
