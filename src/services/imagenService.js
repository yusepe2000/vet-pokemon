// Subida de imágenes del panel de administración.
//
// Camino de la imagen:
//   1) El administrador elige un archivo (PNG, JPG, WebP, etc.)
//   2) convertirAWebP() lo convierte a WebP en el navegador
//   3) subirImagenAImgBB() sube ese WebP a ImgBB
//   4) ImgBB devuelve una URL, y esa URL es lo único que se manda al backend

// En Vite las variables vienen de import.meta.env. En las pruebas (Karma) no existe,
// por eso el "|| {}": así no se cae.
const VARIABLES = import.meta.env || {};
const CLAVE_IMGBB = VARIABLES.VITE_IMGBB_KEY;

const LADO_MAXIMO = 1200;             // si la imagen es más grande, se achica (en píxeles)
const CALIDAD_WEBP = 0.85;            // de 0 a 1: más alto = mejor calidad y más peso
const PESO_MAXIMO = 10 * 1024 * 1024; // 10 MB

// Convierte cualquier imagen a WebP usando un canvas (un "lienzo" invisible).
// Devuelve un Blob, que son los bytes del archivo .webp.
export async function convertirAWebP(archivo) {
  if (!archivo.type.startsWith('image/')) {
    throw new Error('El archivo debe ser una imagen (PNG, JPG, WebP...).');
  }
  if (archivo.size > PESO_MAXIMO) {
    throw new Error('La imagen es muy pesada (máximo 10 MB).');
  }

  // 1) Leer la imagen y pasarla a píxeles
  let imagen;
  try {
    imagen = await createImageBitmap(archivo);
  } catch {
    throw new Error('No se pudo leer la imagen. Prueba con otro archivo.');
  }

  // 2) Dibujarla en el canvas (si es muy grande, se achica manteniendo la proporción)
  const escala = Math.min(1, LADO_MAXIMO / Math.max(imagen.width, imagen.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(imagen.width * escala);
  canvas.height = Math.round(imagen.height * escala);
  canvas.getContext('2d').drawImage(imagen, 0, 0, canvas.width, canvas.height);
  imagen.close();

  // 3) Pedirle al navegador que codifique el canvas como WebP
  const blob = await new Promise((resolve) => {
    canvas.toBlob(resolve, 'image/webp', CALIDAD_WEBP);
  });

  // Algunos navegadores antiguos no saben crear WebP y devuelven PNG sin avisar
  if (!blob || blob.type !== 'image/webp') {
    throw new Error('Tu navegador no pudo convertir la imagen a WebP. Prueba con Chrome, Edge o Firefox.');
  }

  return blob;
}

// Sube el WebP a ImgBB y devuelve la URL de la imagen.
export async function subirImagenAImgBB(webp, nombreArchivo) {
  if (!CLAVE_IMGBB) {
    throw new Error('Falta la clave de ImgBB (variable VITE_IMGBB_KEY en el archivo .env.local).');
  }

  // ImgBB recibe la imagen como formulario con archivo adjunto (multipart), no como JSON
  const formulario = new FormData();
  formulario.append('image', webp, nombreArchivo);

  let respuesta;
  try {
    respuesta = await fetch('https://api.imgbb.com/1/upload?key=' + CLAVE_IMGBB, {
      method: 'POST',
      body: formulario,
    });
  } catch {
    throw new Error('No se pudo conectar con ImgBB. Intenta de nuevo.');
  }

  const datos = await respuesta.json().catch(() => null);

  if (!respuesta.ok || !datos || !datos.data) {
    const motivo = datos && datos.error && datos.error.message;
    throw new Error(motivo || 'ImgBB no pudo guardar la imagen.');
  }

  return datos.data.url;
}
