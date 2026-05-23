/**
 * API service layer — all HTTP calls to the backend go through here.
 */

const API_BASE = import.meta.env.VITE_API_URL || '';

/**
 * Fetch backend health status from GET /api/status
 * @returns {Promise<{ status: string }>}
 */
export async function fetchBackendStatus() {
  const response = await fetch(`${API_BASE}/api/status`);

  if (!response.ok) {
    throw new Error(`Status request failed: ${response.status}`);
  }

  return response.json();
}
