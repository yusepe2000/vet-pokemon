
import React from 'react';
import { useNavigate } from 'react-router-dom';

import Image from '../components/atoms/Image';
import Text from '../components/atoms/Text';
import Button from '../components/atoms/Button';
import ServiciosInicio from '../components/organisms/ServiciosInicio';

import muchosPokes from '../data/image/MuchosPokes.webp';
import enfermera from '../data/image/enfermera.webp';

import '../styles/organismsStyle/Aboutsection.css';
import '../styles/organismsStyle/Contacto.css';

function Home() {

  const navigate = useNavigate();

  return (

    <main className="inicio-huellitas">

      {/* PORTADA PRINCIPAL */}

      <section className="inicio-hero">

        <div className="inicio-hero-contenido">

          <div className="inicio-hero-texto">

            <span className="inicio-etiqueta">
              CENTRO VETERINARIO POKÉMON
            </span>

            <h1>
              Grandes aventuras comienzan con
              <span> una buena salud.</span>
            </h1>

            <p>
              Cuidamos a tus compañeros Pokémon
              con amor, dedicación y profesionalismo.
              Acompañándolos en cada etapa de su aventura.
            </p>

            <div className="inicio-acciones">

              <Button
                className="inicio-btn-principal"
                onClick={() => navigate('/servicios')}
              >
                Nuestros servicios →
              </Button>

              <Button
                className="inicio-btn-secundario"
                onClick={() => navigate('/products')}
              >
                Explorar productos
              </Button>

            </div>

            <div className="inicio-beneficios">

              <span>✓ Atención especializada</span>
              <span>✓ Cuidado preventivo</span>
              <span>✓ Bienestar Pokémon</span>

            </div>

          </div>

          <div className="inicio-hero-imagen">

            <Image
              src={enfermera}
              alt="Veterinaria del Centro Pokémon"
            />

            <div className="inicio-imagen-etiqueta">

              <span className="inicio-corazon">♥</span>

              <div>
                <strong>Porque cada huellita cuenta</strong>
                <small>Veterinaria Huellitas</small>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* SERVICIOS */}

      <div id="Servicios">
        <ServiciosInicio />
      </div>

      {/* NOSOTROS */}

      <div className="seccion-index">

        <article id="Nosotros">

          <div className="nosotros-imagen">

            <Image
              src={muchosPokes}
              alt="Pokémones"
              className="imgPoke"
            />

          </div>

          <div className="nosotros-texto">

            <span className="inicio-etiqueta">
              CONOCE NUESTRO CENTRO
            </span>

            <Text variant="h2">

              <span className="titulo-rojo">
                Conoce
              </span>

              {' '}

              <span className="titulo-celeste">
                Quiénes Somos
              </span>

            </Text>

            <Text variant="p">
              En Huellitas cuidamos a cada Pokémon
              con amor, dedicación y profesionalismo.
              Nuestro objetivo es mantenerlos sanos,
              felices y listos para vivir nuevas aventuras
              junto a sus entrenadores.
            </Text>

            <Button
              className="inicio-btn-principal"
              onClick={() => navigate('/nosotros')}
            >
              Ver más →
            </Button>

          </div>

        </article>

      </div>

      {/* TIENDA */}

      <section className="inicio-tienda">

        <div>

          <span className="inicio-etiqueta">
            TIENDA POKÉMON
          </span>

          <h2>Prepárate para tu próxima aventura</h2>

          <p>
            Encuentra Pokeballs, caramelos y objetos
            para acompañar a tus Pokémon.
          </p>

        </div>

        <Button
          className="inicio-btn-blanco"
          onClick={() => navigate('/products')}
        >
          Ver productos →
        </Button>

      </section>

      {/* CONTACTO */}

      <article id="contacto">

        <Text variant="h2">Contacto</Text>

        <div className="contacto-iconos">

          <a
            href="mailto:mat.oviedo@duocuc.cl"
            aria-label="Enviar correo electrónico"
          >
            <Image
              src="https://cdn-icons-png.flaticon.com/512/732/732200.png"
              alt="Gmail"
              className="img-contacto"
            />
          </a>

          <a
            href="https://wa.me/56912341234"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contactar por WhatsApp"
          >
            <Image
              src="https://cdn-icons-png.flaticon.com/512/733/733585.png"
              alt="WhatsApp"
              className="img-contacto"
            />
          </a>

          <a
            href="https://www.instagram.com/poke_veterinaria/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visitar Instagram"
          >
            <Image
              src="https://www.designenlassen.de/blog/wp-content/uploads/2024/02/Instagram_icon.png.webp"
              alt="Instagram"
              className="img-contacto"
            />
          </a>

        </div>

      </article>

    </main>

  );
}

export default Home;