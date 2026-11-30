const IMGBB_KEY = import.meta.env.VITE_IMGBB_KEY;

export async function subirImagenAPI(archivo) {
  if (!archivo) {
    throw new Error('Debes seleccionar una imagen.');
  }

  if (!IMGBB_KEY) {
    throw new Error('No se configuró la clave de ImgBB.');
  }

  if (!archivo.type.startsWith('image/')) {
    throw new Error('El archivo debe ser una imagen.');
  }

  const formulario = new FormData();

  formulario.append('image', archivo);

  const respuesta = await fetch(
    `https://api.imgbb.com/1/upload?key=${encodeURIComponent(IMGBB_KEY)}`,
    {
      method: 'POST',
      body: formulario
    }
  );

  const datos = await respuesta.json();

  if (!respuesta.ok || !datos.success || !datos.data?.url) {
    throw new Error('No se pudo subir la imagen.');
  }

  return datos.data.url;
}