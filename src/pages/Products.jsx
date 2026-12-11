import Button from '../components/atoms/Button';
import Text from '../components/atoms/Text';

import { useState, useEffect } from 'react';

import { obtenerProductosAPI } from '../services/productoService';
import { recuperarImagenes } from '../data/inventario';

import ProductCard from '../components/molecules/ProductCard';
import ProductStock from '../components/organisms/ProductStock';

import '../styles/pagesStyle/productsStyle.css';

function normalizar(texto) {
  return String(texto || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function Products({ agregar, eliminar }) {

  const [products, setProducts] = useState([]);
  const [seleccionado, setSeleccionado] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {

    async function cargarDatos() {

      try {

        const productosAPI = await obtenerProductosAPI();

        const productosCompletos =
          recuperarImagenes(productosAPI);

        setProducts(productosCompletos);

      } catch (error) {

        console.error(error);
        setError('No se pudieron cargar los productos.');

      } finally {

        setCargando(false);

      }
    }

    cargarDatos();

  }, []);

  const categorias = [
    ...new Set(products.map(p => p.category))
  ];

  return (

    <main className="pagina-productos">

      {/* ENCABEZADO */}

      <section className="productos-encabezado">

        <Text variant="span" className="productos-etiqueta">
          TIENDA POKÉMON
        </Text>

        <Text variant="h1">
          Equípate para tu
          <Text variant="span"> próxima aventura</Text>
        </Text>

        <Text variant="p">
          Encuentra todo lo que necesitas para
          cuidar y acompañar a tus Pokémon.
        </Text>

        <div className="productos-linea"></div>

      </section>

      {/* CATÁLOGO */}

      <section id="Productos">

        {cargando && (

          <div className="productos-estado">

            <div className="productos-spinner"></div>

            <Text variant="h3">Cargando productos...</Text>

          </div>

        )}

        {error && (

          <div className="productos-estado productos-error">

            <Text variant="h3">{error}</Text>

            <Button
              className="btn btn-danger mt-3"
              onClick={() => window.location.reload()}
            >
              Reintentar
            </Button>

          </div>

        )}

        {!cargando && !error && (

          categorias.map(categoria => (

            <div
              key={categoria}
              className="palabra"
            >

              <div className="categoria-encabezado">

                <Text variant="h2">{categoria}</Text>

              </div>

              <div className="productos-k">

                {products
                  .filter(
                    p =>
                      normalizar(p.category) ===
                      normalizar(categoria)
                  )
                  .map(p => (

                    <ProductCard
                      key={p.id}
                      product={p}
                      onAgregar={() => agregar(p)}
                      onEliminar={() => eliminar(p.id)}
                      onVerDetalle={() => setSeleccionado(p)}
                    />

                  ))}

              </div>

            </div>

          ))

        )}

      </section>

      <ProductStock
        producto={seleccionado}
        onCerrar={() => setSeleccionado(null)}
        onAgregar={() => agregar(seleccionado)}
      />

    </main>

  );
}

export default Products;