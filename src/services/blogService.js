import { apiGet, apiPost, apiPut, apiDelete } from './api';

export async function obtenerBlogsAPI() {

  const datos = await apiGet('/api/v1/blogs');

  return datos?._embedded?.blogDTOList || [];
}

export function obtenerBlogAPI(id) {
  return apiGet(`/api/v1/blogs/${id}`);
}

export function crearBlogAPI(blog) {
  return apiPost('/api/v1/blogs', blog);
}

export function actualizarBlogAPI(id, blog) {
  return apiPut(`/api/v1/blogs/${id}`, blog);
}

export function eliminarBlogAPI(id) {
  return apiDelete(`/api/v1/blogs/${id}`);
}