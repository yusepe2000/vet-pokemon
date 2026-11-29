import productosIniciales from './Products.js';
import piedraFuego from './image/piedra-fuego.webp';

const CLAVE_PRODUCTOS = 'productosHuellitas';

export const CATEGORIAS = [
  'Pokeballs',
  'Caramelos',
  'Piedras Evolutivas'
];

export function obtenerProductos() {
  try {
    const guardados = JSON.parse(
      localStorage.getItem(CLAVE_PRODUCTOS)
    );

    if (Array.isArray(guardados)) return guardados;
  } catch {
    // Utilizar productos iniciales.
  }

  return productosIniciales;
}

export function guardarProductos(lista) {
  localStorage.setItem(
    CLAVE_PRODUCTOS,
    JSON.stringify(lista)
  );
}

export function restaurarProductos() {
  localStorage.removeItem(CLAVE_PRODUCTOS);
  return productosIniciales;
}

export function imagenPorDefecto() {
  return productosIniciales[0].image;
}

function normalizarNombre(nombre) {
  return String(nombre || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

const imagenesEspeciales = {
  'piedra fuego': piedraFuego
};

export function recuperarImagenes(productosAPI) {

  return productosAPI.map(producto => {

    const nombre = normalizarNombre(producto.name);

    const original = productosIniciales.find(
      p => normalizarNombre(p.name) === nombre
    );

    return {
      ...producto,
      image:
        imagenesEspeciales[nombre] ||
        original?.image ||
        producto.image
    };

  });

}