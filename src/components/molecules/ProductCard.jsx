
import Image from '../atoms/Image';
import Text from '../atoms/Text';
import Button from '../atoms/Button';

import '../../styles/moleculesStyle/productCard.css';

function ProductCard({
  product,
  onAgregar,
  onEliminar,
  onVerDetalle
}) {

  const agregar = (e) => {
    e.stopPropagation();
    onAgregar();
  };

  const eliminar = (e) => {
    e.stopPropagation();
    onEliminar();
  };

  return (

    <article
      className="card-producto"
      onClick={onVerDetalle}
    >

      {/* IMAGEN */}

      <div className="producto-imagen-contenedor">

        <Image
          src={product.image}
          alt={product.name}
          className="producto-imagen"
        />

      </div>

      {/* INFORMACIÓN */}

      <div className="producto-informacion">

        <Text variant="span" className="producto-categoria">
          {product.category}
        </Text>

        <Text
          variant="p"
          className="nombre-producto"
        >
          {product.name}
        </Text>

        <Text
          variant="p"
          className="precio-producto"
        >
          ${product.price}
        </Text>

      </div>

      {/* BOTONES */}

      <div className="botones-producto">

        <Button
          className="Agregar"
          onClick={agregar}
        >

          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >

            <path d="M3 7h18l-1 14H4L3 7Z" />
            <path d="M8 10V5a4 4 0 0 1 8 0v5" />

          </svg>

          Agregar al carrito

        </Button>

        <Button
          className="Eliminar"
          onClick={eliminar}
        >
          Eliminar
        </Button>

      </div>

    </article>

  );
}

export default ProductCard;
