import { Link } from 'react-router-dom';
import CarritoItem from '../molecules/Carritoitem';
import Text from '../atoms/Text';
import '../../styles/organismsStyle/Carritopanel.css';

function CarritoPanel({
  carrito,
  total,
  onQuitar,
  onCerrar
}) {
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
    <div className="carrito-panel">

      <h2>Tu pedido</h2>

      {carrito.length === 0 && (
        <Text variant="p">
          El carrito está vacío
        </Text>
      )}

      {grupos.map(grupo => (
        <CarritoItem
          key={grupo.producto.id}
          producto={grupo.producto}
          cantidad={grupo.cantidad}
          onQuitar={() => onQuitar(grupo.indice)}
        />
      ))}

      <div className="carrito-total">
        <span>Total</span>

        <strong>
          ${total.toLocaleString('es-CL')}
        </strong>
      </div>

      <Link
        to="/carrito"
        className="boton-ver-carrito"
        onClick={onCerrar}
      >
        VER CARRITO
      </Link>

    </div>
  );
}

export default CarritoPanel;