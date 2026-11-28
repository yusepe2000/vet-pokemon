import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Navbar as BootstrapNavbar,
  Nav,
  Container
} from 'react-bootstrap';

import logoPoke from '../../data/image/logoPoke.webp';

import {
  obtenerSesion,
  cerrarSesion,
  esAdmin,
  EVENTO_SESION
} from '../../data/auth';

import CarritoPanel from './Carritopanel';

const links = [
  { ruta: '/', texto: 'Inicio' },
  { ruta: '/nosotros', texto: 'Nosotros' },
  { ruta: '/products', texto: 'Productos' },
  { ruta: '/blog', texto: 'Blog' }
];

function Header({
  carrito = [],
  total = 0,
  onQuitar = () => {}
}) {
  const [sesion, setSesion] = useState(
    () => obtenerSesion()
  );

  const [abierto, setAbierto] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const refrescar = () => setSesion(obtenerSesion());

    window.addEventListener(EVENTO_SESION, refrescar);

    return () =>
      window.removeEventListener(
        EVENTO_SESION,
        refrescar
      );
  }, []);

  const salir = () => {
    cerrarSesion();
    navigate('/');
  };

  return (
    <BootstrapNavbar
      expand="xl"
      sticky="top"
      variant="dark"
      className="navbar-huellitas"
      style={{ backgroundColor: '#DC0A0A' }}
    >
      <Container fluid>
        <BootstrapNavbar.Brand
          as={Link}
          to="/"
          className="marca"
        >
          <img
            src={logoPoke}
            alt="Logo Veterinaria Huellitas"
            className="logo"
          />

          Veterinaria Huellitas
        </BootstrapNavbar.Brand>

          <div className="acciones-header">

            <div className="carrito-header carrito-movil">
              <button
                type="button"
                className="carrito-header-boton"
                onClick={() => setAbierto(!abierto)}
                aria-label="Ver carrito"
                aria-expanded={abierto}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 7h18l-1 14H4L3 7Z" />
                  <path d="M8 10V5a4 4 0 0 1 8 0v5" />
                </svg>

                <span className="carrito-contador">
                  {carrito.length}
                </span>
              </button>

              {abierto && (
                <div className="carrito-header-panel">
                  <CarritoPanel
                    carrito={carrito}
                    total={total}
                    onQuitar={onQuitar}
                    onCerrar={() => setAbierto(false)}
                  />
                </div>
              )}
            </div>

            <BootstrapNavbar.Toggle
              aria-controls="menu-principal"
            />

          </div>

        <BootstrapNavbar.Collapse id="menu-principal">

          <Nav className="me-auto">
            {links.map(link => (
              <Nav.Link
                key={link.ruta}
                as={Link}
                to={link.ruta}
              >
                {link.texto}
              </Nav.Link>
            ))}

            {esAdmin(sesion) && (
              <Nav.Link as={Link} to="/admin">
                Administración
              </Nav.Link>
            )}
          </Nav>

          <Nav className="align-items-xl-center">
            {sesion ? (
              <>
                <span className="navbar-text text-white me-3">
                  Hola, <strong>
                    {sesion.nombre || sesion.email}
                  </strong>
                </span>

                <Nav.Link
                  as="button"
                  type="button"
                  onClick={salir}
                >
                  Cerrar sesión
                </Nav.Link>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/registro">
                  Regístrate
                </Nav.Link>

                <Nav.Link as={Link} to="/login">
                  Iniciar Sesión
                </Nav.Link>
              </>
            )}

            <div className="carrito-header carrito-escritorio">
              <button
                  type="button"
                  className="carrito-header-boton"
                  onClick={() => setAbierto(!abierto)}
                  aria-label="Ver carrito"
                  aria-expanded={abierto}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 7h18l-1 14H4L3 7Z" />
                    <path d="M8 10V5a4 4 0 0 1 8 0v5" />
                  </svg>

                  <span className="carrito-contador">
                    {carrito.length}
                  </span>
              </button>

              {abierto && (
                <div className="carrito-header-panel">
                  <CarritoPanel
                    carrito={carrito}
                    total={total}
                    onQuitar={onQuitar}
                    onCerrar={() => setAbierto(false)}
                  />
                </div>
              )}
            </div>

          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
}

export default Header;