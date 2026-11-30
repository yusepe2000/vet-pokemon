import { convertirAWebP, subirImagenAImgBB } from '../../services/imagenService.js';

// una imagen PNG de 1x1 pixel, escrita en base64
const PNG_1x1 =
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';

const crearPng = () => {
  const bytes = Uint8Array.from(atob(PNG_1x1), (c) => c.charCodeAt(0));
  return new File([bytes], 'pixel.png', { type: 'image/png' });
};

describe('imagenService', () => {
  it('convierte un PNG a WebP', async () => {
    const resultado = await convertirAWebP(crearPng());
    expect(resultado.type).toBe('image/webp');
  });

  it('rechaza un archivo que no es imagen', async () => {
    const texto = new File(['hola'], 'nota.txt', { type: 'text/plain' });
    await expectAsync(convertirAWebP(texto)).toBeRejectedWithError(
      'El archivo debe ser una imagen (PNG, JPG, WebP...).'
    );
  });

  it('rechaza una imagen demasiado pesada', async () => {
    const grande = new File(['x'], 'grande.png', { type: 'image/png' });
    Object.defineProperty(grande, 'size', { value: 11 * 1024 * 1024 });
    await expectAsync(convertirAWebP(grande)).toBeRejectedWithError(
      'La imagen es muy pesada (máximo 10 MB).'
    );
  });

  it('avisa si falta la clave de ImgBB', async () => {
    const webp = new Blob(['x'], { type: 'image/webp' });
    await expectAsync(subirImagenAImgBB(webp, 'foto.webp')).toBeRejectedWithError(
      /Falta la clave de ImgBB/
    );
  });
});
