const API_URL = import.meta.env.PROD
  ? 'https://vet-pokemon-backend.onrender.com'
  : import.meta.env.VITE_API_URL || 'http://localhost:8080';

async function apiRequest(ruta, metodo, datos) {

  const opciones = {
    method: metodo,
    headers: {
      Accept: 'application/hal+json, application/json'
    }
  };

  if (datos !== undefined) {
    opciones.headers['Content-Type'] = 'application/json';
    opciones.body = JSON.stringify(datos);
  }

  const respuesta = await fetch(
    `${API_URL}${ruta}`,
    opciones
  );

  if (!respuesta.ok) {
    const mensaje = await respuesta.text();

    throw new Error(
      `Error HTTP ${respuesta.status}: ${mensaje}`
    );
  }

  if (respuesta.status === 204) {
    return null;
  }

  const contenido = await respuesta.text();

  return contenido ? JSON.parse(contenido) : null;
}

export async function apiGet(ruta) {
  return apiRequest(ruta, 'GET');
}

export async function apiPost(ruta, datos) {
  return apiRequest(ruta, 'POST', datos);
}

export async function apiPut(ruta, datos) {
  return apiRequest(ruta, 'PUT', datos);
}

export async function apiDelete(ruta) {
  return apiRequest(ruta, 'DELETE');
}