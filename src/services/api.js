const API_URL = import.meta.env.PROD
  ? 'https://vet-pokemon-backend.onrender.com'
  : import.meta.env.VITE_API_URL || 'http://localhost:8080';

export async function apiGet(ruta) {
  const respuesta = await fetch(`${API_URL}${ruta}`, {
    headers: {
      Accept: 'application/hal+json'
    }
  });

  if (respuesta.status === 204) {
    return null;
  }

  if (!respuesta.ok) {
    throw new Error(`Error HTTP: ${respuesta.status}`);
  }

  return await respuesta.json();
}