import productosIniciales from './Products.js';
import piedraFuego from './image/piedra-fuego.webp';

// Los productos ahora vienen del backend (ver src/services/productoService.js).
// Este archivo solo sirve para elegir qué imagen mostrar.

// Imagen que se usa si el administrador crea un producto sin imagen.
// Debe ser una URL completa (https://...), porque el backend no acepta rutas del proyecto.
export function imagenPorDefecto() {
  return 'https://placehold.co/400x300?text=Producto';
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

    // Si la imagen fue subida a ImgBB (por el administrador), se respeta siempre.
    if (String(producto.image).includes('ibb.co')) {
      return producto;
    }

    // Si no, se usa la imagen local del proyecto cuando existe una con el mismo nombre.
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
