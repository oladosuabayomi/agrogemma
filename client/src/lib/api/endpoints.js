import apiClient, { USE_MOCK_API } from './client';
import { mockAdapter } from './mockAdapter';

/**
 * Every function below has the exact shape it will have once the real
 * backend exists: call it, get back `{ data }`. Right now, when
 * NEXT_PUBLIC_USE_MOCK_API is "true" (the default until a backend URL is
 * supplied), calls are routed to the local mock adapter instead of axios.
 *
 * To go live: set NEXT_PUBLIC_API_BASE_URL in .env.local and flip
 * NEXT_PUBLIC_USE_MOCK_API to "false". Nothing else changes.
 */

export const historyApi = {
  list: () =>
    USE_MOCK_API ? mockAdapter.fetchHistory() : apiClient.get('/diagnoses'),

  save: (entry) =>
    USE_MOCK_API ? mockAdapter.saveDiagnosis(entry) : apiClient.post('/diagnoses', entry),

  remove: (id) =>
    USE_MOCK_API ? mockAdapter.deleteDiagnosis(id) : apiClient.delete(`/diagnoses/${id}`),

  sync: (queue) =>
    USE_MOCK_API
      ? mockAdapter.syncQueuedDiagnoses(queue)
      : apiClient.post('/diagnoses/sync', { queue }),
};

export const feedbackApi = {
  submit: (payload) =>
    USE_MOCK_API ? mockAdapter.submitFeedback(payload) : apiClient.post('/feedback', payload),
};

// Placeholder for future cloud-assisted diagnosis (e.g. a bigger Gemma model
// run server-side for cases the on-device model is unsure about). Left
// unimplemented on the mock side on purpose — the app never needs it while
// offline-first local inference is the primary path.
export const diagnosisApi = {
  requestCloudReview: (payload) => apiClient.post('/diagnoses/cloud-review', payload),
};
