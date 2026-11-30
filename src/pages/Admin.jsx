import { useState, useEffect } from 'react';
import Button from '../components/atoms/Button';
import Input from '../components/atoms/Input';
import FormField from '../components/molecules/FormField';
import { obtenerUsuariosAPI } from '../services/usuarioService';
import { subirImagenAPI } from '../services/imagenService';

import {
  obtenerProductosAPI,
  obtenerCategoriasAPI,
  obtenerTiposAPI,
  crearProductoAPI,
  actualizarProductoAPI,
  eliminarProductoAPI
} from '../services/productoService';

function Admin() {

  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [tipos, setTipos] = useState([]);

  const [usuarios, setUsuarios] = useState([]);
  const [errorUsuarios, setErrorUsuarios] = useState('');

  const [idEdicion, setIdEdicion] = useState(null);
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [precio, setPrecio] = useState('');
  const [stock, setStock] = useState('');
  const [categoria, setCategoria] = useState('');
  const [tipo, setTipo] = useState('');
  const [imagen, setImagen] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [cargando, setCargando] = useState(true);
  const [procesando, setProcesando] = useState(false);
  const [subiendoImagen, setSubiendoImagen] = useState(false);

  const ocupado = cargando || procesando || subiendoImagen;

  // CARGAR DATOS DESDE EL BACKEND

  const cargarDatos = async () => {

    setCargando(true);

    try {

      const [listaProductos, listaCategorias, listaTipos] =
        await Promise.all([
          obtenerProductosAPI(),
          obtenerCategoriasAPI(),
          obtenerTiposAPI()
        ]);

      setProductos(listaProductos);
      setCategorias(listaCategorias);
      setTipos(listaTipos);

    } catch (error) {

      console.error(error);
      setMensaje('Error al cargar los datos: ' + error.message);

    } finally {

      setCargando(false);

    }
  };

  useEffect(() => {
  cargarDatos();

  async function cargarUsuarios() {

    try {

      const datos = await obtenerUsuariosAPI();

      setUsuarios(datos.map(u => ({
        id: u.id,
        nombre: u.nombre,
        email: u.correo,
        rol: u.nombreRol
      })));

    } catch (error) {

      console.error(error);
      setErrorUsuarios('No se pudieron cargar los usuarios.');

    }

  }

  cargarUsuarios();

    }, []);

  // LIMPIAR FORMULARIO

  const limpiarFormulario = () => {

    setIdEdicion(null);
    setNombre('');
    setDescripcion('');
    setPrecio('');
    setStock('');
    setCategoria('');
    setTipo('');
    setImagen('');

  };

  // EDITAR PRODUCTO

  const editar = (producto) => {

    if (ocupado) return;

    const categoriaEncontrada = categorias.find(
      (c) => c.name === producto.category
    );

    const tipoEncontrado = tipos.find(
      (t) => t.name === producto.type
    );

    setIdEdicion(producto.id);
    setNombre(producto.name);
    setDescripcion(producto.description || '');
    setPrecio(String(producto.price));
    setStock(String(producto.stock));
    setCategoria(String(categoriaEncontrada?.id || ''));
    setTipo(String(tipoEncontrado?.id || ''));
    setImagen(producto.image || '');
    setMensaje('');

  };

  // ELIMINAR PRODUCTO

  const eliminar = async (id) => {

    if (ocupado) return;

    if (!window.confirm('¿Seguro que deseas eliminar este producto?')) {
      return;
    }

    setProcesando(true);

    try {

      await eliminarProductoAPI(id);

      if (idEdicion === id) {
        limpiarFormulario();
      }

      setMensaje('Producto eliminado correctamente.');

      await cargarDatos();

    } catch (error) {

      console.error(error);
      setMensaje('Error al eliminar: ' + error.message);

    } finally {

      setProcesando(false);

    }
  };

  // SUBIR IMAGEN A IMGBB

  const subirImagen = async (e) => {

    const inputArchivo = e.target;
    const archivo = inputArchivo.files?.[0];

    if (!archivo || ocupado) return;

    if (!archivo.type.startsWith('image/')) {

      setMensaje('Debes seleccionar un archivo de imagen.');
      inputArchivo.value = '';
      return;

    }

    if (archivo.size > 32 * 1024 * 1024) {

      setMensaje('La imagen no puede superar los 32 MB.');
      inputArchivo.value = '';
      return;

    }

    setSubiendoImagen(true);
    setMensaje('');

    try {

      const url = await subirImagenAPI(archivo);

      setImagen(url);

      setMensaje('Imagen subida correctamente.');

    } catch (error) {

      console.error(error);

      setMensaje(
        'Error al subir imagen: ' + error.message
      );

    } finally {

      setSubiendoImagen(false);
      inputArchivo.value = '';

    }
  };

  // CREAR O ACTUALIZAR PRODUCTO

  const guardar = async (e) => {

    e.preventDefault();

    if (ocupado) return;

    if (nombre.trim() === '') {

      setMensaje('El nombre es obligatorio.');
      return;

    }

    if (descripcion.trim() === '') {

      setMensaje('La descripción es obligatoria.');
      return;

    }

    if (
      !Number.isFinite(Number(precio)) ||
      Number(precio) <= 0
    ) {

      setMensaje('El precio debe ser mayor a 0.');
      return;

    }

    if (
      stock === '' ||
      !Number.isInteger(Number(stock)) ||
      Number(stock) < 0
    ) {

      setMensaje(
        'El stock debe ser un número entero mayor o igual a 0.'
      );

      return;

    }

    const categoriaSeleccionada = categorias.find(
      (c) => c.id === Number(categoria)
    );

    const tipoSeleccionado = tipos.find(
      (t) => t.id === Number(tipo)
    );

    if (!categoriaSeleccionada) {

      setMensaje('Debes seleccionar una categoría.');
      return;

    }

    if (!tipoSeleccionado) {

      setMensaje('Debes seleccionar un tipo.');
      return;

    }

    // VALIDAR URL DE IMAGEN

    if (imagen.trim()) {

      try {

        const url = new URL(imagen.trim());

        if (!['http:', 'https:'].includes(url.protocol)) {
          throw new Error('Protocolo inválido');
        }

      } catch {

        setMensaje('Debes ingresar una URL de imagen válida.');
        return;

      }
    }

    // CONSERVAR IMÁGENES ADICIONALES

    const productoAnterior = productos.find(
      (p) => p.id === idEdicion
    );

    const urlsAdicionales =
      productoAnterior?.images?.slice(1) || [];

    const urls = [
      imagen.trim(),
      ...urlsAdicionales
    ].filter(Boolean);

    const producto = {

      nombre: nombre.trim(),
      descripcion: descripcion.trim(),
      precio: Number(precio),
      stock: Number(stock),

      categoria: {
        id: categoriaSeleccionada.id,
        nombre: categoriaSeleccionada.name
      },

      tipo: {
        id: tipoSeleccionado.id,
        nombre: tipoSeleccionado.name
      },

      imagenes: [...new Set(urls)].map((url) => ({
        url
      }))

    };

    setProcesando(true);

    try {

      if (idEdicion !== null) {

        await actualizarProductoAPI(idEdicion, {
          ...producto,
          id: idEdicion
        });

        setMensaje('Producto actualizado correctamente.');

      } else {

        await crearProductoAPI(producto);

        setMensaje('Producto agregado correctamente.');

      }

      limpiarFormulario();

      await cargarDatos();

    } catch (error) {

      console.error(error);

      setMensaje(
        'Error al guardar: ' + error.message
      );

    } finally {

      setProcesando(false);

    }
  };

  return (

    <div className="container py-4 admin-panel">

      <style>{`
        .admin-panel label {
          color: #212529 !important;
        }
      `}</style>

      <h1 className="h3 mb-4">
        Panel de administración
      </h1>

      {mensaje && (

        <div className="alert alert-info py-2" role="status">
          {mensaje}
        </div>

      )}

      {cargando && (

        <div className="alert alert-secondary">
          Cargando datos...
        </div>

      )}

      <section className="mb-5">

       <h2 className="h4">
            Usuarios ({usuarios.length})
          </h2>

          {errorUsuarios && (
            <div className="alert alert-danger">
              {errorUsuarios}
            </div>
          )}

        <form
          onSubmit={guardar}
          className="row g-3 align-items-end"
          noValidate
        >

          {/* NOMBRE */}

          <div className="col-md-4">

            <FormField htmlFor="adm-nombre" label="Nombre">

              <Input
                id="adm-nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                disabled={ocupado}
              />

            </FormField>

          </div>

          {/* PRECIO */}

          <div className="col-md-4">

            <FormField htmlFor="adm-precio" label="Precio">

              <Input
                id="adm-precio"
                type="number"
                min="1"
                value={precio}
                onChange={(e) => setPrecio(e.target.value)}
                disabled={ocupado}
              />

            </FormField>

          </div>

          {/* STOCK */}

          <div className="col-md-4">

            <FormField htmlFor="adm-stock" label="Stock">

              <Input
                id="adm-stock"
                type="number"
                min="0"
                step="1"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                disabled={ocupado}
              />

            </FormField>

          </div>

          {/* DESCRIPCIÓN */}

          <div className="col-md-6">

            <FormField
              htmlFor="adm-descripcion"
              label="Descripción"
            >

              <textarea
                id="adm-descripcion"
                className="form-control"
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
                disabled={ocupado}
              />

            </FormField>

          </div>

          {/* CATEGORÍA */}

          <div className="col-md-3">

            <FormField
              htmlFor="adm-categoria"
              label="Categoría"
            >

              <select
                id="adm-categoria"
                className="form-select"
                value={categoria}
                onChange={(e) => setCategoria(e.target.value)}
                disabled={ocupado}
              >

                <option value="">
                  Seleccionar categoría
                </option>

                {categorias.map((c) => (

                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>

                ))}

              </select>

            </FormField>

          </div>

          {/* TIPO */}

          <div className="col-md-3">

            <FormField htmlFor="adm-tipo" label="Tipo">

              <select
                id="adm-tipo"
                className="form-select"
                value={tipo}
                onChange={(e) => setTipo(e.target.value)}
                disabled={ocupado}
              >

                <option value="">
                  Seleccionar tipo
                </option>

                {tipos.map((t) => (

                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>

                ))}

              </select>

            </FormField>

          </div>

          {/* SUBIR IMAGEN DESDE EL COMPUTADOR */}

          <div className="col-md-6">

            <FormField
              htmlFor="adm-archivo"
              label="Subir imagen"
            >

              <input
                id="adm-archivo"
                type="file"
                accept="image/*"
                className="form-control"
                onChange={subirImagen}
                disabled={ocupado}
              />

            </FormField>

            {subiendoImagen && (

              <div className="d-flex align-items-center gap-2 mt-2">

                <div
                  className="spinner-border spinner-border-sm text-danger"
                  role="status"
                />

                <span className="text-muted">
                  Subiendo imagen...
                </span>

              </div>

            )}

          </div>

          {/* URL DE IMAGEN */}

          <div className="col-md-6">

            <FormField
              htmlFor="adm-imagen"
              label="URL de la imagen (opcional)"
            >

              <Input
                id="adm-imagen"
                value={imagen}
                onChange={(e) => setImagen(e.target.value)}
                disabled={ocupado}
              />

            </FormField>

          </div>

          {/* VISTA PREVIA */}

          {imagen && (

            <div className="col-12">

              <p className="mb-2 fw-semibold text-dark">
                Vista previa
              </p>

              <div className="d-flex align-items-start gap-3">

                <img
                  src={imagen}
                  alt="Vista previa del producto"
                  className="img-thumbnail"
                  style={{
                    width: '150px',
                    height: '150px',
                    objectFit: 'contain'
                  }}
                />

                <Button
                  type="button"
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => setImagen('')}
                  disabled={ocupado}
                >
                  Quitar imagen
                </Button>

              </div>

            </div>

          )}

          {/* BOTONES DEL FORMULARIO */}

          <div className="col-12 d-flex gap-2">

            <Button
              type="submit"
              className="btn btn-danger"
              disabled={ocupado}
            >

              {subiendoImagen
                ? 'Subiendo imagen...'
                : procesando
                  ? 'Procesando...'
                  : idEdicion !== null
                    ? 'Guardar cambios'
                    : 'Agregar producto'}

            </Button>

            {idEdicion !== null && (

              <Button
                type="button"
                className="btn btn-secondary"
                onClick={limpiarFormulario}
                disabled={ocupado}
              >

                Cancelar edición

              </Button>

            )}

          </div>

        </form>

      </section>

      {/* LISTADO DE PRODUCTOS */}

      <section className="mb-5">

        <div className="d-flex justify-content-between align-items-center mb-2">

          <h2 className="h4 mb-0">
            Productos ({productos.length})
          </h2>

          <Button
            type="button"
            className="btn btn-outline-secondary btn-sm"
            onClick={cargarDatos}
            disabled={ocupado}
          >

            Actualizar listado

          </Button>

        </div>

        <div className="table-responsive">

          <table className="table table-striped align-middle">

            <thead>

              <tr>

                <th>ID</th>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Tipo</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Acciones</th>

              </tr>

            </thead>

            <tbody>

              {productos.map((p) => (

                <tr key={p.id}>

                  <td>{p.id}</td>
                  <td>{p.name}</td>
                  <td>{p.category}</td>
                  <td>{p.type}</td>
                  <td>${p.price}</td>
                  <td>{p.stock}</td>

                  <td className="d-flex gap-2">

                    <Button
                      type="button"
                      className="btn btn-sm btn-primary"
                      onClick={() => editar(p)}
                      disabled={ocupado}
                    >

                      Editar

                    </Button>

                    <Button
                      type="button"
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => eliminar(p.id)}
                      disabled={ocupado}
                    >

                      Eliminar

                    </Button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </section>

      {/* LISTADO DE USUARIOS */}

      <section>

        <h2 className="h4">
          Usuarios ({usuarios.length})
        </h2>

        <div className="table-responsive">

          <table className="table table-striped">

            <thead>

              <tr>

                <th>Nombre</th>
                <th>Email</th>
                <th>Rol</th>

              </tr>

            </thead>

            <tbody>

              {usuarios.map((u) => (

                <tr key={u.email}>

                  <td>{u.nombre}</td>
                  <td>{u.email}</td>
                  <td>{u.rol}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </section>

    </div>

  );
}

export default Admin;