export type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

export type ApiResult = { ok: boolean; message?: string };

const API_URL = import.meta.env.VITE_API_URL ?? '';

export async function submitForm(endpoint: string, data: Record<string, unknown>): Promise<ApiResult> {
  if (!API_URL) {
    return {
      ok: false,
      message:
        'The submission service is not connected yet. Your request could not be saved — please try again later or reach us directly.',
    };
  }
  try {
    const res = await fetch(`${API_URL}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => null);
      return { ok: false, message: body?.message ?? `Request failed (${res.status}). Please try again.` };
    }
    const body = await res.json().catch(() => null);
    return { ok: true, message: body?.message };
  } catch {
    return {
      ok: false,
      message: 'We could not reach the server. Please check your connection and try again.',
    };
  }
}
