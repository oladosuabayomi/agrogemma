import { SEED_HISTORY } from '@/data/mockHistory';

// Tiny in-memory + localStorage-backed mock of the future REST API.
// Every function here mirrors the shape of a real axios call
// (returns a Promise, resolves to `{ data }`) so swapping the real
// endpoint back in later is a one-line change in endpoints.js.

const STORAGE_KEY = 'agrogemma_history_v1';

function delay(ms = 350) {
  return new Promise((r) => setTimeout(r, ms));
}

function readHistory() {
  if (typeof window === 'undefined') return SEED_HISTORY;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : SEED_HISTORY;
  } catch {
    return SEED_HISTORY;
  }
}

function writeHistory(list) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

export const mockAdapter = {
  async fetchHistory() {
    await delay();
    return { data: readHistory() };
  },

  async saveDiagnosis(entry) {
    await delay(250);
    const list = readHistory();
    const next = [entry, ...list];
    writeHistory(next);
    return { data: entry };
  },

  async deleteDiagnosis(id) {
    await delay(200);
    const list = readHistory().filter((item) => item.id !== id);
    writeHistory(list);
    return { data: { id } };
  },

  async syncQueuedDiagnoses(queue) {
    await delay(400);
    const list = readHistory();
    const merged = [...queue, ...list];
    writeHistory(merged);
    return { data: { synced: queue.length } };
  },

  async submitFeedback(payload) {
    await delay(300);
    return { data: { received: true, payload } };
  },
};
