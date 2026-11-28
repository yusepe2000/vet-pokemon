import { Link } from 'react-router-dom';
import '../../styles/pagesStyle/Servicios.css';

const servicios = [
  'Cuidado dental',
  'Enfermedades y venenos',
  'Heridas de combate',
  'Cuidado general',
  'Vacunación',
  'Exámenes clínicos',
  'Atención de emergencias',
  'Control preventivo'
];

function ServiciosInicio() {
  return (
    <section className="servicios-inicio">

      <div className="servicios-inicio-contenido">

        <h2>
          Nuestros <span>Servicios</span>
        </h2>

        <p>
          En Veterinaria Huellitas nos preocupamos por
          la salud y el bienestar de tus Pokémon.
          Contamos con atención especializada para
          acompañarlos durante todas sus aventuras,
          ofreciendo cuidados preventivos, tratamientos
          y atención veterinaria.
        </p>

        <div className="servicios-listado">

          {servicios.map(servicio => (
            <div
              className="servicio-listado-item"
              key={servicio}
            >
              <span className="servicio-check">☑</span>
              {servicio}
            </div>
          ))}

        </div>

        <Link
          to="/servicios"
          className="boton-ver-servicios"
        >
          Ver servicios
        </Link>

      </div>

    </section>
  );
}

export default ServiciosInicio;