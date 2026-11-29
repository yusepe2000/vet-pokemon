import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/pagesStyle/Servicios.css';


import general from '../data/image/servicios/1.webp';
import preventivo from '../data/image/servicios/2.webp';
import combate from '../data/image/servicios/3.webp';
import emergencias from '../data/image/servicios/4.webp';
import dental from '../data/image/servicios/5.webp';
import venenos from '../data/image/servicios/6.webp';
import examenes from '../data/image/servicios/7.webp';
import vacunacion from '../data/image/servicios/8.webp';
const servicios = [
  {
    id: 1,
    imagen: dental,
    nombre: 'Cuidado Dental',
    descripcion:
      'Protegemos la salud dental de tu Pokémon mediante limpiezas, revisiones y tratamientos especializados.'
  },
  {
    id: 2,
    imagen: venenos,
    nombre: 'Enfermedades y Venenos',
    descripcion:
      'Diagnosticamos y tratamos enfermedades, intoxicaciones y alteraciones de estado.'
  },
  {
    id: 3,
    imagen: combate,
    nombre: 'Heridas de Combate',
    descripcion:
      'Tratamos lesiones provocadas durante combates, ayudando a tu Pokémon a recuperarse.'
  },
  {
    id: 4,
    imagen: general,
    nombre: 'Cuidado General',
    descripcion:
      'Ofrecemos atención integral para mantener a tu Pokémon sano, feliz y lleno de energía.'
  },
  {
    id: 5,
    imagen: vacunacion,
    nombre: 'Vacunación',
    descripcion:
      'Protegemos a tu Pokémon contra enfermedades mediante programas de vacunación.'
  },
  {
    id: 6,
    imagen: examenes,
    nombre: 'Exámenes Clínicos',
    descripcion:
      'Realizamos exámenes especializados para detectar problemas de salud y evaluar su condición.'
  },
  {
    id: 7,
    imagen: emergencias,
    nombre: 'Atención de Emergencias',
    descripcion:
      'Brindamos atención inmediata ante accidentes, lesiones graves y situaciones de emergencia.'
  },
  {
    id: 8,
    imagen: preventivo,
    nombre: 'Control Preventivo',
    descripcion:
      'Realizamos controles periódicos para prevenir enfermedades y garantizar su bienestar.'
  }
];

function Servicios() {
  return (
    <main className="pagina-servicios">

      <section className="servicios-banner">
        <h1>
          Nuestros <span>Servicios</span>
        </h1>

        <p>
          Cuidamos la salud y el bienestar de tu Pokémon
          con dedicación y profesionalismo.
        </p>
      </section>

      <section className="servicios-tarjetas">

        {servicios.map(servicio => (
          <article
            key={servicio.id}
            className="servicio-tarjeta"
          >

            <div className="servicio-icono">
              <img
                src={servicio.imagen}
                alt={servicio.nombre}
                loading="lazy"
              />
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