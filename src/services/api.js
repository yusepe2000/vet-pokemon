import { obtenerSesion, cerrarSesion } from '../data/auth';

// En Vite las variables vienen de import.meta.env. En las pruebas (Karma) no existe,
// por eso el "|| {}": así no se cae.
const VARIABLES = import.meta.env || {};

// Orden: 1) VITE_API_URL si está definida, 2) en producción la URL de Render, 3) localhost
const API_URL =
  VARIABLES.VITE_API_URL ||
  (VARIABLES.PROD ? 'https://vet-pokemon-backend.onrender.com' : 'http://localhost:8080');

// Saca un mensaje legible de la respuesta de error del backend.
// El backend responde así: { status, mensaje, errores: { campo: "texto" } }
function mensajeDeError(texto, estado) {
  try {
    const datos = JSON.parse(texto);

    if (datos.errores && Object.keys(datos.errores).length > 0) {
      return Object.values(datos.errores).join(' ');
    }
    if (datos.mensaje) {
      return datos.mensaje;
    }
  } catch {
    // la respuesta no era JSON; se usa el mensaje por defecto
  }
  return 'Error ' + estado;
}

async function apiRequest(ruta, metodo, datos) {

  const opciones = {
    method: metodo,
    headers: {
      Accept: 'application/hal+json, application/json'
    }
  };

  // Si hay sesión, el token viaja en cada petición: es la prueba de quién eres
  const token = obtenerSesion()?.token;

  if (token) {
    opciones.headers.Authorization = `Bearer ${token}`;
  }

  if (datos !== undefined) {
    opciones.headers['Content-Type'] = 'application/json';
    opciones.body = JSON.stringify(datos);
  }

  let respuesta;

  try {
    respuesta = await fetch(`${API_URL}${ruta}`, opciones);
  } catch {
    // fetch solo falla así cuando no hay conexión o el servidor no responde
    throw new Error('No se pudo conectar con el servidor. Intenta de nuevo en unos segundos.');
  }

  // 401: no hay token válido (venció o la sesión es antigua), así que se cierra la sesión.
  // El login se excluye porque ahí un 401 significa contraseña incorrecta.
  if (respuesta.status === 401 && ruta !== '/api/v1/usuarios/login' && obtenerSesion()) {
    cerrarSesion();

    // Las lecturas públicas (ej. catálogo) se repiten una vez, ya sin el token vencido
    if (metodo === 'GET') {
      return apiRequest(ruta, metodo, datos);
    }
  }

  if (!respuesta.ok) {
    const texto = await respuesta.text();
    const error = new Error(mensajeDeError(texto, respuesta.status));
    error.estado = respuesta.status; // sirve para distinguir 401, 409, etc.
    throw error;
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
