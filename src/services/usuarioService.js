import { apiGet, apiPost, apiPut } from './api';

export function obtenerUsuariosAPI() {
  return apiGet('/api/v1/usuarios');
}

export function obtenerUsuarioAPI(id) {
  return apiGet(`/api/v1/usuarios/${id}`);
}

export function registrarUsuarioAPI(usuario) {
  return apiPost('/api/v1/usuarios', usuario);
}

export function actualizarUsuarioAPI(id, usuario) {
  return apiPut(`/api/v1/usuarios/${id}`, usuario);
}

export function obtenerRolesAPI() {
  return apiGet('/api/v1/roles');
}

export function obtenerRegionesAPI() {
  return apiGet('/api/v1/regiones');
}

export function obtenerComunasAPI() {
  return apiGet('/api/v1/comunas');
}

export function obtenerComunasPorRegionAPI(idRegion) {
  return apiGet(`/api/v1/comunas/region/${idRegion}`);
}