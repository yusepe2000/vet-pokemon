import { useState } from 'react';
import { obtenerProductos } from '../data/inventario';
import ProductCard from '../components/molecules/ProductCard';
import ProductStock from '../components/organisms/ProductStock';
import '../styles/pagesStyle/productsStyle.css';

const categorias = [
  'Pokeballs',
  'Caramelos',
  'Piedras Evolutivas'
];

function Products({ agregar, eliminar }) {
  const products = obtenerProductos();

  const [seleccionado, setSeleccionado] = useState(null);

  return (
    <>
      <section id="Productos">
        {categorias.map(categoria => (
          <div key={categoria} className="palabra">

            <h2>{categoria}</h2>

            <div className="productos-k">
              {products
                .filter(p => p.category === categoria)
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