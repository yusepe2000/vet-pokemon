import { apiGet } from './api';

export async function obtenerProductosAPI() {
  const datos = await apiGet('/api/v1/productos');

  if (!datos) return [];

  const productos = datos._embedded.productoDTOList;

  return productos.map(producto => ({
    id: producto.id,
    name: producto.nombre,
    description: producto.descripcion,
    price: producto.precio,
    stock: producto.stock,
    category: producto.nombreCategoria,
    type: producto.nombreTipo,
    image: producto.imagenes?.[0] || ''
  }));
}

export async function obtenerCategoriasAPI() {
  const datos = await apiGet('/api/v1/categorias');

  if (!datos) return [];

  return datos._embedded.categoriaDTOList.map(categoria => ({
    id: categoria.id,
    name: categoria.nombrecategoria
  }));
}