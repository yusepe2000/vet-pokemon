import { useState, useEffect } from 'react';

import {
  obtenerProductosAPI
} from '../services/productoService';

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

  if (cargando) {

    return (
      <div className="text-center py-5">
        <h3>Cargando productos...</h3>
      </div>
    );

  }

  if (error) {

    return (
      <div className="text-center py-5">

        <h3>{error}</h3>

        <button
          className="btn btn-danger mt-3"
          onClick={() => window.location.reload()}
        >
          Reintentar
        </button>

      </div>
    );

  }

  // Las categorías salen de los productos que manda el backend (sin repetir).
  const categorias = [...new Set(products.map(p => p.category))];

  return (
    <>

      <section id="Productos">

        {categorias.map(categoria => (

          <div
            key={categoria}
            className="palabra"
          >

            <h2>{categoria}</h2>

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

        ))}

      </section>

      <ProductStock
        producto={seleccionado}
        onCerrar={() => setSeleccionado(null)}
        onAgregar={() => agregar(seleccionado)}
      />

    </>
  );

}

export default Products;