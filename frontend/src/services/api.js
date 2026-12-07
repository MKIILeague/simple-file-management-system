const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000/api').replace(/\/+$/, '');

async function request(path, method, note) {
  const options = { method };

  if (note !== undefined) {
    options.headers = { 'Content-Type': 'application/json' };
    options.body = JSON.stringify(note);
  }

  let response;
  try {
    response = await fetch(`${API_URL}${path}`, options);
  } catch (error) {
    throw new Error('Could not reach the notes API.', { cause: error });
  }

  if (!response.ok) {
    const data = await response.json().catch(() => null);
    const message = typeof data?.error === 'string' ? data.error.trim() : '';
    const status = `${response.status} ${response.statusText}`.trim();
    throw new Error(message || `Notes API request failed (${status}).`);
  }

  if (response.status === 204) {
    return;
  }

  return response.json();
}

export function getNotes() {
  return request('/notes', 'GET');
}

export function createNote(note) {
  return request('/notes', 'POST', note);
}

export function updateNote(id, note) {
  return request(`/notes/${encodeURIComponent(id)}`, 'PUT', note);
}

export function deleteNote(id) {
  return request(`/notes/${encodeURIComponent(id)}`, 'DELETE');
}
