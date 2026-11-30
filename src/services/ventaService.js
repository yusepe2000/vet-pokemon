import { apiGet, apiPost } from './api';

export async function obtenerVentasAPI() {
  const datos = await apiGet('/api/v1/ventas');
  return datos?._embedded?.ventaDTOList || [];
}

export function obtenerVentaAPI(id) {
  return apiGet(`/api/v1/ventas/${id}`);
}

export function obtenerVentasUsuarioAPI(idUsuario) {
  return apiGet(`/api/v1/ventas/usuario/${idUsuario}`);
}

export function crearVentaAPI(venta) {
  return apiPost('/api/v1/ventas', venta);
}

export function crearDetalleVentaAPI(detalle) {
  return apiPost('/api/v1/detalles-venta', detalle);
}

export function realizarCompraAPI(compra) {
  return apiPost('/api/v1/ventas/checkout', compra);
}

export async function obtenerMetodosPagoAPI() {
  const datos = await apiGet('/api/v1/metodos-pago');
  return datos?._embedded?.metodoPagoDTOList || [];
}

export async function obtenerMetodosEnvioAPI() {
  const datos = await apiGet('/api/v1/metodos-envio');
  return datos?._embedded?.metodoEnvioDTOList || [];
}

export async function obtenerEstadosAPI() {
  const datos = await apiGet('/api/v1/estados');
  return datos?._embedded?.estadoDTOList || [];
}