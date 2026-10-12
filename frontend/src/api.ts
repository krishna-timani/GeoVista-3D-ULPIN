const API_BASE_URL = 'http://127.0.0.1:8000';

export const apiFetch = async (
  endpoint: string,
  options: RequestInit = {}
) => {
  const token = localStorage.getItem('geovista_token');

  const headers = new Headers(options.headers);

  headers.set('Content-Type', 'application/json');

  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(
    `${API_BASE_URL}${endpoint}`,
    {
      ...options,
      headers,
    }
  );

  // Token expired/invalid
  if (response.status === 401) {
    localStorage.removeItem('geovista_logged_in');
    localStorage.removeItem('geovista_username');
    localStorage.removeItem('geovista_token');
    localStorage.removeItem('geovista_role');

    window.location.reload();
  }

  return response;
};