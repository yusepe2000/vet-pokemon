import { Link } from 'react-router-dom';
import CarritoItem from '../components/molecules/Carritoitem';
import '../styles/pagesStyle/Carrito.css';

function Carrito({ carrito, agregar, quitar, total }) {
  const grupos = [];

  carrito.forEach((producto, indice) => {
    const grupo = grupos.find(
      g => g.producto.id === producto.id
    );

    if (grupo) {
      grupo.cantidad++;
    } else {
      grupos.push({
        producto,
        cantidad: 1,
        indice
      });
    }
  });

  return (
    <main className="pagina-carrito">

      <h1>Mi carrito</h1>

      <div className="carrito-distribucion">

        <section className="carrito-productos">

          {carrito.length === 0 && (
            <p>Tu carrito está vacío.</p>
          )}

          {grupos.map(grupo => (
            <article
              className="carrito-producto"
              key={grupo.producto.id}
            >
              <CarritoItem
                producto={grupo.producto}
                cantidad={grupo.cantidad}
                onQuitar={() => quitar(grupo.indice)}
              />

              <div className="control-cantidad">

                <button
                  onClick={() => quitar(grupo.indice)}
                  aria-label="Disminuir cantidad"
                >
                  −
                </button>

                <span>{grupo.cantidad}</span>

                <button
                  onClick={() => agregar(grupo.producto)}
                  aria-label="Aumentar cantidad"
                >
                  +
                </button>

              </div>

              <strong>
                Total: $
                {(grupo.producto.price * grupo.cantidad)
                  .toLocaleString('es-CL')}
              </strong>

            </article>
          ))}

          <Link
            to="/products"
            className="seguir-comprando"
          >
            Seguir comprando
          </Link>

        </section>

        <aside className="resumen-pedido">

          <h2>Resumen del pedido</h2>

          <div className="resumen-fila">
            <span>Productos</span>
            <span>{carrito.length}</span>
          </div>

          <div className="resumen-fila">
            <span>Subtotal</span>
            <span>${total.toLocaleString('es-CL')}</span>
          </div>

          <small className="informacion-envio">
            Los gastos de envío se calculan
            al seleccionar el método de entrega.
            </small>

          <hr />

          <div className="resumen-fila resumen-total">
            <strong>TOTAL</strong>
            <strong>
              ${total.toLocaleString('es-CL')}
            </strong>
          </div>

          {carrito.length > 0 ? (
            <Link
              to="/checkout"
              className="boton-compra"
            >
              PROCEDER AL PAGO
            </Link>
          ) : (
            <button className="boton-compra" disabled>
              PROCEDER AL PAGO
            </button>
          )}

        </aside>

      </div>
    </main>
  );
}

export default Carrito;