// Sesión del usuario en el navegador (localStorage).
// Los usuarios y las contraseñas ya NO se guardan aquí: viven en el backend.
// Aquí solo se guarda quién inició sesión (nombre, email y rol) para mostrarlo en la página.

const CLAVE_SESION = 'sesionHuellitas';
export const EVENTO_SESION = 'sesion-huellitas';

function avisarCambioSesion() {
  window.dispatchEvent(new Event(EVENTO_SESION));
}

export const PATRON_CORREO = /^[a-zA-Z0-9._%+-]+@(duoc\.cl|profesor\.duoc\.cl|duocuc\.cl|gmail\.com|huellitas\.cl)$/i;

export function esMayorDeEdad(fechaNacimiento, edadMinima = 18) {
  if (!fechaNacimiento) return false;
  const nacimiento = new Date(fechaNacimiento);
  if (isNaN(nacimiento.getTime())) return false;
  const hoy = new Date();
  let edad = hoy.getFullYear() - nacimiento.getFullYear();
  const mes = hoy.getMonth() - nacimiento.getMonth();
  if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) edad--;
  return edad >= edadMinima;
}

export function obtenerSesion() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_SESION)) || null;
  } catch {
    return null;
  }
}

export function iniciarSesion(usuario) {
  const datos = {
    nombre: String(usuario.nombre || '').trim(),
    email: String(usuario.email || '').trim().toLowerCase(),
    rol: usuario.rol || 'cliente',
  };
  localStorage.setItem(CLAVE_SESION, JSON.stringify(datos));
  avisarCambioSesion();
  return datos;
}

export function esAdmin(sesion) {
  return Boolean(sesion) && sesion.rol === 'admin';
}

export function cerrarSesion() {
  localStorage.removeItem(CLAVE_SESION);
  avisarCambioSesion();
}
