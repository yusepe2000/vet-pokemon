import Text from '../atoms/Text';
import { Link } from 'react-router-dom';
import '../../styles/pagesStyle/Servicios.css';

const servicios = [
  {
    nombre: 'Cuidado dental',
    icono: 'dental',
    descripcion: 'Cuidados para mantener una buena salud dental.'
  },
  {
    nombre: 'Enfermedades y venenos',
    icono: 'medicamento',
    descripcion: 'Atención ante enfermedades e intoxicaciones.'
  },
  {
    nombre: 'Heridas de combate',
    icono: 'vendaje',
    descripcion: 'Cuidados para recuperarse después de una batalla.'
  },
  {
    nombre: 'Cuidado general',
    icono: 'corazon',
    descripcion: 'Revisiones para cuidar el bienestar de tu Pokémon.'
  },
  {
    nombre: 'Vacunación',
    icono: 'vacuna',
    descripcion: 'Prevención y protección de nuestros compañeros.'
  },
  {
    nombre: 'Exámenes clínicos',
    icono: 'examen',
    descripcion: 'Evaluaciones para conocer su estado de salud.'
  },
  {
    nombre: 'Atención de emergencias',
    icono: 'emergencia',
    descripcion: 'Atención veterinaria ante situaciones de emergencia.'
  },
  {
    nombre: 'Control preventivo',
    icono: 'escudo',
    descripcion: 'Controles para mantenerlos sanos y preparados.'
  }
];

const iconos = {
  dental: (
    <path d="M12 5C8 1 3 4 3 9c0 4 2 6 3 10 1 4 3 3 4-1l1-4c.4-1 1.6-1 2 0l1 4c1 4 3 5 4 1 1-4 3-6 3-10 0-5-5-8-9-4Z" />
  ),

  medicamento: (
    <>
      <path d="M8 3h8v4H8z" />
      <rect x="6" y="7" width="12" height="14" rx="3" />
      <path d="M9 14h6M12 11v6" />
    </>
  ),

  vendaje: (
    <>
      <rect
        x="2"
        y="8"
        width="20"
        height="8"
        rx="4"
        transform="rotate(-45 12 12)"
      />
      <path d="m8 10 6 6m-4-8 6 6" />
    </>
  ),

  corazon: (
    <>
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
      <path d="M5 12h4l2-4 3 8 2-4h3" />
    </>
  ),

  vacuna: (
    <>
      <path d="m18 2 4 4M17 7l-9 9-4-4 9-9M3 21l5-5M10 10l3 3M13 7l3 3M15 5l4 4" />
    </>
  ),

  examen: (
    <>
      <rect x="5" y="4" width="14" height="18" rx="2" />
      <rect x="9" y="2" width="6" height="4" rx="1" />
      <path d="M9 11h6M9 15h6M9 19h4" />
    </>
  ),

  emergencia: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="3" />
      <path d="M9 5V2h6v3M8 13h8M12 9v8" />
    </>
  ),

  escudo: (
    <>
      <path d="m12 2 9 4v6c0 5-5 9-9 10-4-1-9-5-9-10V6l9-4Z" />
      <path d="m8 12 3 3 5-6" />
    </>
  )
};

function IconoServicio({ nombre }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="30"
      height="30"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconos[nombre]}
    </svg>
  );
}

function ServiciosInicio() {
  return (
    <section className="servicios-inicio">

      <div className="servicios-inicio-contenido">

        <div className="servicios-encabezado">

          <Text variant="span" className="inicio-etiqueta">
            CUIDAMOS DE ELLOS
          </Text>

          <Text variant="h2">
            Nuestros <Text variant="span">servicios</Text>
          </Text>

          <Text variant="p">
            Descubre las diferentes formas en que
            podemos cuidar la salud de tu Pokémon.
          </Text>

        </div>

        <div className="servicios-listado">

          {servicios.map(servicio => (

            <article
              className="servicio-listado-item"
              key={servicio.nombre}
            >

              <div className="servicio-listado-icono">

                <IconoServicio nombre={servicio.icono} />

              </div>

              <Text variant="h3">{servicio.nombre}</Text>

              <Text variant="p">{servicio.descripcion}</Text>

            </article>

          ))}

        </div>

        <Link
          to="/servicios"
          className="boton-ver-servicios"
        >
          Conocer todos los servicios →
        </Link>

      </div>

    </section>
  );
}

export default ServiciosInicio;