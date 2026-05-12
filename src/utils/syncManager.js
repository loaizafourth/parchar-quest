/**
 * Intenta sincronizar el estado local con un endpoint remoto.
 * Si falla o no hay red, los datos permanecen en localStorage.
 */
export async function syncToServer(userState) {
  const endpoint = '/api/sync'; // Mock endpoint (no implementado)
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userState),
    });
    return response.ok;
  } catch {
    return false;
  }
}
