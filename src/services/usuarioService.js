import { apiGet, apiPost, apiPut } from './api';

export async function obtenerUsuariosAPI() {
  const datos = await apiGet('/api/v1/usuarios');
  return datos?._embedded?.usuarioDTOList || [];
}

export function obtenerUsuarioAPI(id) {
  return apiGet(`/api/v1/usuarios/${id}`);
}

// Login: el backend responde { idUsuario, nombre, rol } y el rol viene como "ADMIN", "CLIENTE"...
// Si el correo o la contraseña fallan, responde 401.
export async function iniciarSesionAPI(correo, contrasena) {
  const sesion = await apiPost('/api/v1/usuarios/login', { correo, contrasena });

  return {
    nombre: sesion.nombre,
    email: correo,
    rol: String(sesion.rol || 'cliente').toLowerCase()
  };
}

export function registrarUsuarioAPI(usuario) {
  return apiPost('/api/v1/usuarios', usuario);
}

export function actualizarUsuarioAPI(id, usuario) {
  return apiPut(`/api/v1/usuarios/${id}`, usuario);
}

export async function obtenerRolesAPI() {
  const datos = await apiGet('/api/v1/roles');
  return datos?._embedded?.rolDTOList || [];
}

export async function obtenerRegionesAPI() {
  const datos = await apiGet('/api/v1/regiones');
  return datos?._embedded?.regionDTOList || [];
}

export async function obtenerComunasAPI() {
  const datos = await apiGet('/api/v1/comunas');
  return datos?._embedded?.comunaDTOList || [];
}

export async function obtenerComunasPorRegionAPI(idRegion) {
  const datos = await apiGet(
    `/api/v1/comunas/region/${idRegion}`
  );

  return datos?._embedded?.comunaDTOList || [];
}