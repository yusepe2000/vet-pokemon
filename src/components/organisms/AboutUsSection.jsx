import Image from '../atoms/Image';
import Text from '../atoms/Text';

import { Link } from 'react-router-dom';

import AboutUsText from '../molecules/AboutUsText';

import enfermera from '../../data/image/enfermera.webp';
import muchosPokes from '../../data/image/MuchosPokes.webp';

import '../../styles/organismsStyle/AboutUssection.css';

const iconos = {
  mision: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1" />
    </>
  ),

  vision: (
    <>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),

  amor: (
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
  ),

  confianza: (
    <>
      <path d="m12 2 9 4v6c0 5-5 9-9 10-4-1-9-5-9-10V6l9-4Z" />
      <path d="m8 12 3 3 5-6" />
    </>
  ),

  compromiso: (
    <>
      <circle cx="9" cy="7" r="3" />
      <path d="M2 21v-3a7 7 0 0 1 14 0v3M17 4a3 3 0 0 1 0 6M19 14a5 5 0 0 1 3 4v3" />
    </>
  ),

  profesionalismo: (
    <>
      <rect x="3" y="6" width="18" height="15" rx="3" />
      <path d="M9 6V3h6v3M8 13h8M12 9v8" />
    </>
  )
};

function IconoNosotros({ nombre }) {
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

const valores = [
  {
    nombre: 'Amor',
    icono: 'amor',
    descripcion:
      'Tratamos a cada Pokémon con cariño, respeto y dedicación.'
  },
  {
    nombre: 'Confianza',
    icono: 'confianza',
    descripcion:
      'Buscamos brindar seguridad y tranquilidad a cada entrenador.'
  },
  {
    nombre: 'Compromiso',
    icono: 'compromiso',
    descripcion:
      'Nos preocupamos por el bienestar de nuestros compañeros Pokémon.'
  },
  {
    nombre: 'Profesionalismo',
    icono: 'profesionalismo',
    descripcion:
      'Trabajamos con responsabilidad y dedicación en cada atención.'
  }
];

function AboutUsSection() {
  return (

    <main className="pagina-nosotros">

     

      <section className="nosotros-encabezado">

        <Text variant="span" className="nosotros-etiqueta">
          CONOCE NUESTRA HISTORIA
        </Text>

        <Text variant="h1">
          Somos Veterinaria <Text variant="span">Huellitas</Text>
        </Text>

        <Text variant="p">
          Cuidando a tus compañeros en cada aventura.
        </Text>

        <div className="nosotros-linea"></div>

      </section>



      <section className="seccion-nosotros">

        <div className="nosotros-foto">

          <Image
            src={enfermera}
            alt="Enfermera del Centro Pokémon"
            className="img-nosotros"
          />

          <div className="nosotros-antiguedad">

            <Text variant="strong">Desde 1996</Text>
            <Text variant="span">Cuidando cada huellita</Text>

          </div>

        </div>

        <div className="nosotros-presentacion">

          <Text variant="span" className="nosotros-etiqueta">
            QUIÉNES SOMOS
          </Text>

          <AboutUsText
            titulo="Queremos ser el mejor compañero para tu Pokémon"
          >

            En Huellitas, creemos que cada Pokémon
            merece recibir amor, cuidado y la mejor
            atención. Somos una veterinaria dedicada
            al bienestar de nuestros compañeros Pokémon,
            ofreciendo un espacio seguro, acogedor
            y lleno de cariño.

          </AboutUsText>

          <Text variant="p" className="nosotros-parrafo">

            Desde un pequeño Pikachu hasta un poderoso
            Charizard, todos reciben el cuidado que
            merecen. Porque para nosotros, cada huellita
            cuenta y cada Pokémon es parte de nuestra
            familia.

          </Text>

        </div>

      </section>

    

      <section className="nosotros-proposito">

        <div className="nosotros-proposito-contenido">

          <article className="nosotros-proposito-card">

            <div className="nosotros-icono">
              <IconoNosotros nombre="mision" />
            </div>

            <Text variant="h2">Nuestra misión</Text>

            <Text variant="p">
              Brindar atención veterinaria dedicada
              al cuidado, la prevención y el bienestar
              de cada Pokémon, acompañándolos durante
              todas las etapas de su vida.
            </Text>

          </article>

          <article className="nosotros-proposito-card">

            <div className="nosotros-icono icono-celeste">
              <IconoNosotros nombre="vision" />
            </div>

            <Text variant="h2">Nuestra visión</Text>

            <Text variant="p">
              Ser un centro veterinario reconocido
              por su compromiso, confianza y calidad
              de atención, construyendo un futuro
              donde cada Pokémon pueda vivir sano
              y feliz junto a su entrenador.
            </Text>

          </article>

        </div>

      </section>


      <section className="nosotros-valores">

        <div className="nosotros-valores-titulo">

          <Text variant="span" className="nosotros-etiqueta">
            LO QUE NOS DEFINE
          </Text>

          <Text variant="h2">
            Los valores que nos <Text variant="span">representan</Text>
          </Text>

          <Text variant="p">
            Nuestro compromiso comienza con
            la forma en que cuidamos a cada Pokémon.
          </Text>

        </div>

        <div className="nosotros-valores-grid">

          {valores.map(valor => (

            <article
              key={valor.nombre}
              className="nosotros-valor-card"
            >

              <div className="nosotros-icono">

                <IconoNosotros nombre={valor.icono} />

              </div>

              <Text variant="h3">{valor.nombre}</Text>

              <Text variant="p">{valor.descripcion}</Text>

            </article>

          ))}

        </div>

      </section>


      <section className="nosotros-compromiso">

        <div className="nosotros-compromiso-contenido">

          <div>

            <Text variant="span" className="nosotros-etiqueta">
              NUESTRO COMPROMISO
            </Text>

            <Text variant="h2">
              Una vida saludable,
              llena de nuevas aventuras.
            </Text>

            <Text variant="p">
              Trabajamos con pasión para mantener
              a cada Pokémon saludable, feliz y
              preparado para seguir viviendo grandes
              aventuras junto a su entrenador.
            </Text>

            <Link
              to="/servicios"
              className="nosotros-boton"
            >
              Conoce nuestros servicios →
            </Link>

          </div>

          <Image
            src={muchosPokes}
            alt="Compañeros Pokémon"
          />

        </div>

      </section>

    </main>

  );
}

export default AboutUsSection;
