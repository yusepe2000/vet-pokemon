import { iniciarSesionAPI } from '../services/usuarioService';

const CLAVE_SESION = 'sesionHuellitasV2';

export const EVENTO_SESION = 'sesion-huellitas';

export const PATRON_CORREO =
  /^[a-zA-Z0-9._%+-]+@(duoc\.cl|profesor\.duoc\.cl|duocuc\.cl|gmail\.com)$/i;

// Eliminar datos de autenticación antiguos

localStorage.removeItem('usuariosHuellitas');
localStorage.removeItem('sesionHuellitas');

function avisarCambioSesion() {
  window.dispatchEvent(new Event(EVENTO_SESION));
}

// Compatibilidad temporal con el panel de administración

export const usuariosIniciales = [];

export function obtenerUsuarios() {
  return [];
}

export function restaurarUsuarios() {
  return [];
}

// AUTENTICAR CON EL BACKEND

export async function autenticar(email, password) {
  const correo = String(email || '').trim().toLowerCase();

  const respuesta = await iniciarSesionAPI(
    correo,
    password
  );

  if (!respuesta?.idUsuario) {
    return null;
  }

  return {
    id: respuesta.idUsuario,
    idUsuario: respuesta.idUsuario,
    nombre: respuesta.nombre,
    email: correo,
    rol: String(respuesta.rol || '').toLowerCase(),
    token: respuesta.token || null
  };
}

// VALIDAR EDAD

export function esMayorDeEdad(fechaNacimiento, edadMinima = 18) {
  if (!fechaNacimiento) return false;

  const [anio, mes, dia] =
    fechaNacimiento.split('-').map(Number);

  const nacimiento = new Date(anio, mes - 1, dia);

  if (isNaN(nacimiento.getTime())) return false;

  const hoy = new Date();

  let edad = hoy.getFullYear() - nacimiento.getFullYear();

  const diferenciaMes =
    hoy.getMonth() - nacimiento.getMonth();

  if (
    diferenciaMes < 0 ||
    (
      diferenciaMes === 0 &&
      hoy.getDate() < nacimiento.getDate()
    )
  ) {
    edad--;
  }

  return edad >= edadMinima;
}

// OBTENER SESIÓN

export function obtenerSesion() {
  try {
    return JSON.parse(
      localStorage.getItem(CLAVE_SESION)
    ) || null;
  } catch {
    return null;
  }
}

// GUARDAR SESIÓN

export function iniciarSesion(usuario) {
  const datos = {
    id: usuario.idUsuario || usuario.id,
    idUsuario: usuario.idUsuario || usuario.id,
    nombre: String(usuario.nombre || '').trim(),
    email: String(usuario.email || '').trim().toLowerCase(),
    rol: String(usuario.rol || '').toLowerCase(),
    token: usuario.token || null
  };

  localStorage.setItem(
    CLAVE_SESION,
    JSON.stringify(datos)
  );

  avisarCambioSesion();

  return datos;
}

// COMPROBAR ROL PARA LA INTERFAZ

export function esAdmin(sesion) {
  return Boolean(sesion) && sesion.rol === 'admin';
}

// CERRAR SESIÓN

export function cerrarSesion() {
  localStorage.removeItem(CLAVE_SESION);
  avisarCambioSesion();
}