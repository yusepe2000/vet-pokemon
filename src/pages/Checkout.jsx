import { useState } from 'react';
import { Link } from 'react-router-dom';
import { obtenerSesion } from '../data/auth';
import { realizarCompraAPI } from '../services/ventaService';

import '../styles/pagesStyle/Carrito.css';
import '../styles/pagesStyle/Checkout.css';

const puntosRetiro = [
  {
    id: 1,
    nombre: 'Sucursal Santiago',
    comuna: 'Santiago',
    lat: -33.4372,
    lng: -70.6506
  },
  {
    id: 2,
    nombre: 'Sucursal Maipú',
    comuna: 'Maipú',
    lat: -33.5100,
    lng: -70.7570
  },
  {
    id: 3,
    nombre: 'Sucursal Talagante',
    comuna: 'Talagante',
    lat: -33.6631,
    lng: -70.9273
  }
];

const metodosPago = [
  {
    id: 'credito',
    nombre: 'Tarjeta de crédito'
  },
  {
    id: 'transferencia',
    nombre: 'Transferencia bancaria'
  },
  {
    id: 'debito',
    nombre: 'Tarjeta de débito'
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

function Checkout({ carrito, total, vaciarCarrito }) {

  const sesion = obtenerSesion();

  const [entrega, setEntrega] = useState('envio');
  const [pago, setPago] = useState('debito');
  const [punto, setPunto] = useState('');
  const [busqueda, setBusqueda] = useState('');
  const [ubicacion, setUbicacion] = useState('');
  const [puntos, setPuntos] = useState(puntosRetiro);

  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState('');
  const [venta, setVenta] = useState(null);

  const costoEnvio = entrega === 'envio' ? 3990 : 0;
  const totalCompra = total + costoEnvio;

  // BUSCAR SUCURSAL CERCANA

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

        setUbicacion(
          'Punto de retiro más cercano encontrado.'
        );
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

  // REGISTRAR COMPRA

  const confirmarCompra = async evento => {

    evento.preventDefault();

    if (enviando || venta) return;

    setError('');

    if (!sesion?.idUsuario) {

      setError('Debes iniciar sesión para comprar.');

      return;
    }

    if (!carrito.length) {

      setError('Tu carrito está vacío.');

      return;
    }

    const sucursal = puntosRetiro.find(
      p => String(p.id) === punto
    );

    if (entrega === 'retiro' && !sucursal) {

      setError('Selecciona un punto de retiro.');

      return;
    }

    // AGRUPAR PRODUCTOS REPETIDOS

    const cantidades = new Map();

    carrito.forEach(producto => {

      cantidades.set(
        producto.id,
        (cantidades.get(producto.id) || 0) + 1
      );

    });

    const productos = Array.from(
      cantidades,
      ([idProducto, cantidad]) => ({
        idProducto: Number(idProducto),
        cantidad
      })
    );

    const compra = {

      idUsuario: sesion.idUsuario,

      pago,

      entrega,

      sucursal: entrega === 'retiro'
        ? sucursal.nombre
        : 'Despacho a domicilio',

      totalEsperado: totalCompra,

      productos
    };

    setEnviando(true);

    try {

      const respuesta = await realizarCompraAPI(compra);

      if (!respuesta?.id) {
        throw new Error('No se recibió el ID del pedido.');
      }

      setVenta(respuesta);

      vaciarCarrito();

    } catch (error) {

      console.error(error);

      if (error.message.includes('409')) {

        setError(
          'El stock o los precios han cambiado. Revisa tu carrito antes de volver a comprar.'
        );

      } else if (error.message.includes('401')) {

        setError(
          'Tu sesión no es válida. Inicia sesión nuevamente.'
        );

      } else {

        setError(
          'No se pudo confirmar el resultado. Comprueba si el pedido se registró antes de volver a comprar.'
        );
      }

    } finally {

      setEnviando(false);

    }
  };

  // COMPRA REGISTRADA

  if (venta) {

    return (

      <main className="pagina-checkout">

        <div className="compra-modal-fondo">

          <div
            className="compra-modal"
            role="dialog"
            aria-modal="true"
          >

            <div className="compra-modal-icono">
              ✓
            </div>

            <h2>¡Pedido registrado!</h2>

            <p>
              Número de pedido: #{venta.id}
            </p>

            <p>
              Total: $
              {Number(venta.total).toLocaleString('es-CL')}
            </p>

            <p>
              Estado: {venta.estado}
            </p>

            <p>
              Tu pedido fue registrado correctamente.
              No se ha realizado ningún cobro real.
            </p>

            <Link
              to="/products"
              className="boton-compra"
            >
              SEGUIR COMPRANDO
            </Link>

          </div>

        </div>

      </main>
    );
  }

  // CARRITO VACÍO

  if (carrito.length === 0) {

    return (

      <main className="pagina-checkout">

        <h1>Tu carrito está vacío</h1>

        <Link
          to="/products"
          className="boton-compra"
        >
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

                Debes iniciar sesión para comprar.{' '}

                <Link to="/login">
                  Iniciar sesión
                </Link>

              </div>

            )}

            <label>

              Correo electrónico

              <input
                type="email"
                value={sesion?.email || ''}
                readOnly
              />

            </label>

            <label>

              Nombre

              <input
                type="text"
                value={sesion?.nombre || ''}
                readOnly
              />

            </label>

          </section>

          {/* MÉTODO DE ENTREGA */}

          <section className="checkout-seccion">

            <h2>2. Método de entrega</h2>

            <div className="checkout-opciones">

              <button
                type="button"
                className={
                  entrega === 'envio'
                    ? 'opcion-activa'
                    : ''
                }
                onClick={() => setEntrega('envio')}
                disabled={enviando}
              >
                Envío a domicilio
              </button>

              <button
                type="button"
                className={
                  entrega === 'retiro'
                    ? 'opcion-activa'
                    : ''
                }
                onClick={() => setEntrega('retiro')}
                disabled={enviando}
              >
                Retiro en tienda
              </button>

            </div>

            {entrega === 'envio' ? (

              <div className="checkout-aviso">

                <h3>Envío a domicilio</h3>

                <p>Costo de envío: $3.990</p>

                <p>
                  Despacho simulado. No se solicitará
                  una dirección real ni se realizará
                  una entrega física.
                </p>

              </div>

            ) : (

              <div className="retiro-contenido">

                <h3>Encuentra tu punto de retiro</h3>

                <p>Retiro gratuito en tienda.</p>

                <button
                  type="button"
                  className="boton-compra"
                  onClick={buscarCercano}
                  disabled={enviando}
                >
                  Usar mi ubicación actual
                </button>

                <p aria-live="polite">
                  {ubicacion}
                </p>

                <label>

                  Buscar por comuna

                  <input
                    type="text"
                    placeholder="Ej: Maipú"
                    value={busqueda}
                    disabled={enviando}
                    onChange={e => {

                      setBusqueda(e.target.value);
                      setPunto('');

                    }}
                  />

                </label>

                {puntosFiltrados.length === 0 && (

                  <p>
                    No se encontraron puntos de retiro.
                  </p>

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
                      disabled={enviando}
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

            <small className="aviso-pago">

              Compra simulada. No se realizará
              ningún cobro real.

            </small>

            {metodosPago.map(metodo => (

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
                  disabled={enviando}
                />

                {metodo.nombre}

              </label>

            ))}

            <div className="checkout-aviso">

              El método seleccionado quedará
              registrado junto con tu pedido.

            </div>

          </section>

        </div>

        {/* RESUMEN DEL PEDIDO */}

        <aside className="resumen-pedido checkout-resumen">

          <h2>Resumen del pedido</h2>

          {error && (

            <div className="alert alert-danger" role="alert">
              {error}
            </div>

          )}

          <div className="resumen-fila">

            <span>Productos</span>

            <span>{carrito.length}</span>

          </div>

          <div className="resumen-fila">

            <span>Subtotal</span>

            <span>
              ${total.toLocaleString('es-CL')}
            </span>

          </div>

          <div className="resumen-fila">

            <span>Entrega</span>

            <span>

              {costoEnvio === 0
                ? 'Gratis'
                : `$${costoEnvio.toLocaleString('es-CL')}`}

            </span>

          </div>

          <hr />

          <div className="resumen-fila resumen-total">

            <strong>TOTAL</strong>

            <strong>
              ${totalCompra.toLocaleString('es-CL')}
            </strong>

          </div>

          <label className="checkout-radio">

            <input
              type="checkbox"
              required
              disabled={enviando}
            />

            Confirmo que los datos ingresados
            son correctos.

          </label>

          {!sesion ? (

            <Link
              to="/login"
              className="boton-compra"
            >
              INICIAR SESIÓN
            </Link>

          ) : (

            <button
              type="submit"
              className="boton-compra"
              disabled={
                enviando ||
                (entrega === 'retiro' && !punto)
              }
            >

              {enviando
                ? 'PROCESANDO PEDIDO...'
                : 'COMPRAR AHORA'}

            </button>

          )}

          {!enviando && (

            <Link
              to="/carrito"
              className="checkout-volver"
            >
              Volver al carrito
            </Link>

          )}

        </aside>

      </form>

    </main>
  );
}

export default Checkout;