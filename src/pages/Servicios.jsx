import { Link } from 'react-router-dom';
import '../styles/pagesStyle/Servicios.css';

const servicios = [
  {
    id: 1,
    icono: '🦷',
    nombre: 'Cuidado dental',
    descripcion:
      'Limpieza dental, revisión y tratamiento de enfermedades bucales para mantener una buena salud dental.'
  },
  {
    id: 2,
    icono: '💊',
    nombre: 'Enfermedades y venenos',
    descripcion:
      'Diagnóstico y tratamiento de enfermedades, intoxicaciones, envenenamiento y alteraciones de estado.'
  },
  {
    id: 3,
    icono: '🩹',
    nombre: 'Heridas de combate',
    descripcion:
      'Tratamiento de lesiones, heridas y daños provocados durante combates y entrenamientos Pokémon.'
  },
  {
    id: 4,
    icono: '🩺',
    nombre: 'Cuidado general',
    descripcion:
      'Evaluación integral de la salud, alimentación y bienestar de tu Pokémon.'
  },
  {
    id: 5,
    icono: '💉',
    nombre: 'Vacunación',
    descripcion:
      'Prevención de enfermedades mediante controles y programas de vacunación.'
  },
  {
    id: 6,
    icono: '🔬',
    nombre: 'Exámenes clínicos',
    descripcion:
      'Exámenes especializados para detectar enfermedades y evaluar el estado de salud.'
  },
  {
    id: 7,
    icono: '🚑',
    nombre: 'Atención de emergencias',
    descripcion:
      'Atención veterinaria para Pokémon que presentan lesiones o problemas de salud urgentes.'
  },
  {
    id: 8,
    icono: '📋',
    nombre: 'Control preventivo',
    descripcion:
      'Controles periódicos para prevenir enfermedades y mantener a tu Pokémon saludable.'
  }
];

function Servicios() {
  return (
    <main className="pagina-servicios">

      <section className="servicios-banner">

        <h1>
          Nuestros <span>Servicios Veterinarios</span>
        </h1>

        <p>
          Nuestro equipo está comprometido con la salud
          y el bienestar de tus Pokémon, ofreciendo
          atención especializada para cada una de sus
          necesidades.
        </p>

      </section>

      <section className="servicios-tarjetas">

        {servicios.map(servicio => (
          <article
            className="servicio-tarjeta"
            key={servicio.id}
          >

            <div className="servicio-icono">
              {servicio.icono}
            </div>

            <h2>{servicio.nombre}</h2>

            <p>{servicio.descripcion}</p>

          </article>
        ))}

      </section>

      <div className="servicios-volver">

        <Link
          to="/"
          className="boton-ver-servicios"
        >
          Volver al inicio
        </Link>

      </div>

    </main>
  );
}

export default Servicios;