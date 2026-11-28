import { useState } from 'react';
import { Link } from 'react-router-dom';
import { obtenerSesion } from '../data/auth';
import '../styles/pagesStyle/Carrito.css';
import '../styles/pagesStyle/Checkout.css';

const puntosRetiro = [
  {
    id: 1,
    nombre: 'Sucursal Santiago (demo)',
    comuna: 'Santiago',
    lat: -33.4372,
    lng: -70.6506
  },
  {
    id: 2,
    nombre: 'Sucursal Maipú (demo)',
    comuna: 'Maipú',
    lat: -33.5100,
    lng: -70.7570
  },
  {
    id: 3,
    nombre: 'Sucursal Talagante (demo)',
    comuna: 'Talagante',
    lat: -33.6631,
    lng: -70.9273
  }
];

function distanciaKm(lat1, lng1, lat2, lng2) {
  const rad = grados => grados * Math.PI / 180;

  const a =
    Math.sin(rad(lat2 - lat1) / 2) ** 2 +
    Math.cos(rad(lat1)) *
    Math.cos(rad(lat2)) *
    Math.sin(rad(lng2 - lng1) / 2) ** 2;

  return 6371 * 2 * Math.asin(
    Math.sqrt(Math.min(1, a))
  );
}

function Checkout({ carrito, total }) {
  const [sesion] = useState(() => obtenerSesion());

  const [entrega, setEntrega] = useState('envio');
  const [pago, setPago] = useState('debito');
  const [punto, setPunto] = useState('');
  const [busqueda, setBusqueda] = useState('');
  const [mensaje, setMensaje] = useState(false);
  const [ubicacion, setUbicacion] = useState('');

  const [puntos, setPuntos] = useState(puntosRetiro);

  const buscarCercano = () => {
    if (!navigator.geolocation) {
      setUbicacion(
        'Tu navegador no permite obtener la ubicación.'
      );
      return;
    }

    setUbicacion('Buscando punto de retiro...');

    navigator.geolocation.getCurrentPosition(
      posicion => {
        const { latitude, longitude } = posicion.coords;

        const ordenados = puntosRetiro.map(p => ({
          ...p,
          distancia: distanciaKm(
            latitude,
            longitude,
            p.lat,
            p.lng
          )
        })).sort(
          (a, b) => a.distancia - b.distancia
        );

        setPuntos(ordenados);
        setBusqueda('');
        setPunto(String(ordenados[0].id));
        setUbicacion('Punto de retiro más cercano encontrado.');
      },
      () => {
        setUbicacion(
          'No se pudo obtener tu ubicación. Busca manualmente.'
        );
      },
      { timeout: 10000 }
    );
  };

  const puntosFiltrados = puntos.filter(p =>
    p.comuna.toLowerCase().includes(
      busqueda.toLowerCase()
    ) ||
    p.nombre.toLowerCase().includes(
      busqueda.toLowerCase()
    )
  );

  const confirmarCompra = evento => {
    evento.preventDefault();
    setMensaje(true);
  };

  if (carrito.length === 0) {
    return (
      <main className="pagina-checkout">
        <h1>Tu carrito está vacío</h1>

        <Link to="/products" className="boton-compra">
          VER PRODUCTOS
        </Link>
      </main>
    );
  }

  return (
    <main className="pagina-checkout">

      <h1>Finalizar compra</h1>

      <form
        className="checkout-distribucion"
        onSubmit={confirmarCompra}
      >

        <div className="checkout-formulario">

          {/* IDENTIFICACIÓN */}

          <section className="checkout-seccion">

            <h2>1. Identificación</h2>

            {!sesion && (
              <div className="checkout-aviso">
                ¿Ya tienes una cuenta?{' '}
                <Link to="/login">Inicia sesión</Link>
              </div>
            )}

            <label>
              Correo electrónico *
              <input
                type="email"
                defaultValue={sesion?.email || ''}
                placeholder="correo@ejemplo.cl"
                required
              />
            </label>

            <div className="checkout-doble">

              <label>
                Nombre *
                <input
                  type="text"
                  defaultValue={sesion?.nombre || ''}
                  required
                />
              </label>

              <label>
                Apellidos *
                <input
                  type="text"
                  defaultValue={sesion?.apellidos || ''}
                  required
                />
              </label>

            </div>

            <label>
              RUT *
              <input
                type="text"
                placeholder="12345678-9"
                defaultValue={sesion?.rut || ''}
                required
              />
            </label>

            <label>
              Teléfono *
              <input
                type="tel"
                placeholder="+56 9 12345678"
                defaultValue={sesion?.telefono || ''}
                required
              />
            </label>

          </section>

          {/* MÉTODO DE ENTREGA */}

          <section className="checkout-seccion">

            <h2>2. Método de entrega</h2>

            <div className="checkout-opciones">

              <button
                type="button"
                className={entrega === 'envio'
                  ? 'opcion-activa' : ''}
                onClick={() => setEntrega('envio')}
              >
                Envío a domicilio
              </button>

              <button
                type="button"
                className={entrega === 'retiro'
                  ? 'opcion-activa' : ''}
                onClick={() => setEntrega('retiro')}
              >
                Retiro en tienda
              </button>

            </div>

            {entrega === 'envio' ? (
              <>
                <label>
                  Región *
                  <select required defaultValue="">
                    <option value="" disabled>
                      Seleccionar región
                    </option>
                    {[
                      'Arica y Parinacota',
                      'Tarapacá',
                      'Antofagasta',
                      'Atacama',
                      'Coquimbo',
                      'Valparaíso',
                      'Metropolitana',
                      "Libertador Bernardo O'Higgins",
                      'Maule',
                      'Ñuble',
                      'Biobío',
                      'La Araucanía',
                      'Los Ríos',
                      'Los Lagos',
                      'Aysén',
                      'Magallanes'
                    ].map(region => (
                      <option key={region} value={region}>
                        {region}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Comuna *
                  <input type="text" required />
                </label>

                <label>
                  Calle *
                  <input type="text" required />
                </label>

                <div className="checkout-doble">

                  <label>
                    Número *
                    <input type="text" required />
                  </label>

                  <label>
                    Departamento
                    <input type="text" />
                  </label>

                </div>

                <label>
                  Información adicional
                  <textarea
                    placeholder="Referencias del domicilio"
                    rows="3"
                  />
                </label>

                <label>
                  Destinatario *
                  <input
                    type="text"
                    defaultValue={sesion?.nombre || ''}
                    required
                  />
                </label>

              </>
            ) : (
              <div className="retiro-contenido">

                <h3>Encuentra tu punto de retiro</h3>

                <p>Retiro gratuito en tienda (simulado).</p>

                <button
                  type="button"
                  className="boton-compra"
                  onClick={buscarCercano}
                >
                  Usar mi ubicación actual
                </button>

                <p aria-live="polite">{ubicacion}</p>

                <label>
                  Buscar por comuna
                  <input
                    type="text"
                    placeholder="Ej: Maipú"
                    value={busqueda}
                    onChange={e => {
                      setBusqueda(e.target.value);
                      setPunto('');
                    }}
                  />
                </label>

                {puntosFiltrados.length === 0 && (
                  <p>No se encontraron puntos de retiro.</p>
                )}

                {puntosFiltrados.map(p => (
                  <label
                    key={p.id}
                    className="checkout-radio"
                  >
                    <input
                      type="radio"
                      name="puntoRetiro"
                      value={p.id}
                      checked={punto === String(p.id)}
                      onChange={e => setPunto(e.target.value)}
                      required
                    />

                    <div>
                      <strong>{p.nombre}</strong>

                      <div>{p.comuna}</div>

                      {p.distancia !== undefined && (
                        <small>
                          {p.distancia.toFixed(1)} km
                          en línea recta
                        </small>
                      )}
                    </div>

                  </label>
                ))}

              </div>
            )}

          </section>

          {/* MÉTODO DE PAGO */}

          <section className="checkout-seccion">

            <h2>3. Método de pago</h2>

            <div className="checkout-aviso">
              Modo demostración. Utiliza únicamente
              datos ficticios. No ingreses información
              bancaria real.
            </div>

            {[
              { id: 'credito', nombre: 'Tarjeta de crédito' },
              { id: 'transferencia', nombre: 'Transferencia bancaria' },
              { id: 'debito', nombre: 'Tarjeta de débito' }
            ].map(metodo => (
              <label
                key={metodo.id}
                className="checkout-radio"
              >
                <input
                  type="radio"
                  name="pago"
                  value={metodo.id}
                  checked={pago === metodo.id}
                  onChange={e => setPago(e.target.value)}
                />

                {metodo.nombre}

              </label>
            ))}

            {pago !== 'transferencia' ? (
              <div className="checkout-tarjeta">

                <label>
                  Número de tarjeta ficticia *
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="0000 0000 0000 0000"
                    pattern="0000 ?0000 ?0000 ?0000"
                    autoComplete="off"
                    title="Utiliza únicamente ceros para la demostración"
                    required
                  />
                </label>

                {pago === 'credito' && (
                  <label>
                    Cuotas disponibles
                    <select>
                      <option>1 cuota</option>
                      <option>3 cuotas</option>
                      <option>6 cuotas</option>
                      <option>12 cuotas</option>
                    </select>
                  </label>
                )}

                <label>
                  Nombre ficticio del titular *
                  <input
                    type="text"
                    placeholder="Usuario de prueba"
                    autoComplete="off"
                    required
                  />
                </label>

                <div className="checkout-doble">

                  <label>
                    Fecha de vencimiento ficticia *
                    <input
                      type="text"
                      placeholder="MM/AA"
                      pattern="(0[1-9]|1[0-2])/[0-9]{2}"
                      maxLength="5"
                      autoComplete="off"
                      required
                    />
                  </label>

                  <label>
                    Código de seguridad ficticio *
                    <input
                      type="text"
                      inputMode="numeric"
                      placeholder="000"
                      pattern="000"
                      maxLength="3"
                      autoComplete="off"
                      required
                    />
                  </label>

                </div>

              </div>
            ) : (
              <div className="checkout-aviso">
                Las instrucciones de transferencia estarán
                disponibles cuando se habilite el pago.
              </div>
            )}

          </section>

        </div>

        {/* RESUMEN DEL PEDIDO */}

        <aside className="resumen-pedido checkout-resumen">

          <h2>Resumen del pedido</h2>

          <div className="resumen-fila">
            <span>Productos</span>
            <span>{carrito.length}</span>
          </div>

          <div className="resumen-fila">
            <span>Subtotal</span>
            <span>${total.toLocaleString('es-CL')}</span>
          </div>

          <div className="resumen-fila">
            <span>Entrega</span>
            <span>
              {entrega === 'retiro'
                ? 'Gratis'
                : 'Por calcular'}
            </span>
          </div>

          <hr />

          <div className="resumen-fila resumen-total">
            <strong>TOTAL PROVISIONAL</strong>
            <strong>
              ${total.toLocaleString('es-CL')}
            </strong>
          </div>

          <label className="checkout-radio">
            <input type="checkbox" required />

            Confirmo que esta compra es una simulación
            y no generará ningún cobro.
          </label>

          <button
            type="submit"
            className="boton-compra"
            disabled={entrega === 'retiro' && !punto}
          >
            COMPRAR AHORA
          </button>

          <Link
            to="/carrito"
            className="checkout-volver"
          >
            Volver al carrito
          </Link>

        </aside>

      </form>

      {mensaje && (
        <div className="compra-modal-fondo">

          <div
            className="compra-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-compra"
          >

            <div className="compra-modal-icono">!</div>

            <h2 id="titulo-compra">
              Función no habilitada todavía
            </h2>

            <p>
              El sistema de compras se encuentra
              actualmente en desarrollo.
            </p>

            <p>
              No se ha realizado ningún cobro
              ni generado ningún pedido.
            </p>

            <button
              type="button"
              className="boton-compra"
              onClick={() => setMensaje(false)}
            >
              ACEPTAR
            </button>

          </div>

        </div>
      )}

    </main>
  );
}

export default Checkout;