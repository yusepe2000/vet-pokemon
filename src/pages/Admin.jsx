import { useEffect, useState } from 'react';
import Button from '../components/atoms/Button';
import Input from '../components/atoms/Input';
import FormField from '../components/molecules/FormField';
import { obtenerUsuariosAPI } from '../services/usuarioService';
import {
  obtenerProductosAPI,
  obtenerCategoriasAPI,
  crearProductoAPI,
  actualizarProductoAPI,
  eliminarProductoAPI,
} from '../services/productoService';
import { imagenPorDefecto } from '../data/inventario';
import { convertirAWebP, subirImagenAImgBB } from '../services/imagenService';

function Admin() {
  const [productos, setProductos] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);

  // datos del formulario
  const [idEdicion, setIdEdicion] = useState(null); // null = estamos creando uno nuevo
  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');
  const [stock, setStock] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [categoriaId, setCategoriaId] = useState(''); // el backend pide el ID de la categoría
  const [imagen, setImagen] = useState('');            // URL de la imagen que ya tiene el producto
  const [imagenWebp, setImagenWebp] = useState(null);   // imagen nueva ya convertida a WebP (aún sin subir)
  const [nombreWebp, setNombreWebp] = useState('');     // nombre del archivo .webp
  const [vistaPrevia, setVistaPrevia] = useState('');   // lo que se ve en pantalla
  const [convirtiendo, setConvirtiendo] = useState(false);
  const [claveArchivo, setClaveArchivo] = useState(0);  // sirve para vaciar el campo de archivo
  const [mensaje, setMensaje] = useState('');

  // al abrir el panel traemos productos, usuarios y categorías del backend
  useEffect(() => {
    async function cargarDatos() {
      try {
        const [listaProductos, listaUsuarios, listaCategorias] = await Promise.all([
          obtenerProductosAPI(),
          obtenerUsuariosAPI(),
          obtenerCategoriasAPI(),
        ]);
        setProductos(listaProductos);
        setUsuarios(listaUsuarios);
        setCategorias(listaCategorias);
        if (listaCategorias.length > 0) setCategoriaId(String(listaCategorias[0].id));
      } catch (error) {
        setMensaje(error.message);
      } finally {
        setCargando(false);
      }
    }

    cargarDatos();
  }, []);

  // descarta la imagen nueva elegida y vacía el campo de archivo
  const quitarImagenNueva = () => {
    if (imagenWebp) URL.revokeObjectURL(vistaPrevia); // libera la memoria de la vista previa
    setImagenWebp(null);
    setNombreWebp('');
    setClaveArchivo(claveArchivo + 1);
  };

  // cuando el administrador elige una imagen: se convierte a WebP al instante
  // y se muestra la vista previa de lo que realmente se va a subir
  const elegirArchivo = async (e) => {
    const archivo = e.target.files[0];
    if (!archivo) return;

    setMensaje('');
    setConvirtiendo(true);

    try {
      const webp = await convertirAWebP(archivo);

      if (imagenWebp) URL.revokeObjectURL(vistaPrevia);

      setImagenWebp(webp);
      setNombreWebp(archivo.name.replace(/\.[^.]+$/, '') + '.webp');
      setVistaPrevia(URL.createObjectURL(webp));
    } catch (error) {
      setMensaje(error.message);
      setClaveArchivo(claveArchivo + 1); // vacía el campo de archivo
    } finally {
      setConvirtiendo(false);
    }
  };

  const limpiarFormulario = () => {
    setIdEdicion(null);
    setNombre('');
    setPrecio('');
    setStock('');
    setDescripcion('');
    if (categorias.length > 0) setCategoriaId(String(categorias[0].id));
    setImagen('');
    quitarImagenNueva();
    setVistaPrevia('');
  };

  // pasa los datos del producto al formulario para editarlo
  const editar = (producto) => {
    setIdEdicion(producto.id);
    setNombre(producto.name);
    setPrecio(String(producto.price));
    setStock(String(producto.stock ?? ''));
    setDescripcion(producto.descripcion || '');
    // el producto trae el nombre de su categoría; buscamos su id en la lista
    const categoriaDelProducto = categorias.find((c) => c.name === producto.category);
    if (categoriaDelProducto) setCategoriaId(String(categoriaDelProducto.id));
    setImagen(producto.image);
    quitarImagenNueva();
    setVistaPrevia(producto.image);
    setMensaje('');
  };

  // vuelve a pedir la lista al backend para mostrar los datos reales
  const recargarProductos = async () => {
    setProductos(await obtenerProductosAPI());
  };

  const eliminar = async (id) => {
    try {
      await eliminarProductoAPI(id);
      await recargarProductos();
      setMensaje('Producto eliminado.');
    } catch (error) {
      setMensaje(error.message);
    }
  };

  const guardar = async (e) => {
    e.preventDefault();

    if (nombre.trim() === '') {
      setMensaje('El nombre es obligatorio.');
      return;
    }
    if (Number(precio) <= 0) {
      setMensaje('El precio debe ser un número mayor a 0.');
      return;
    }
    if (Number(stock) < 0) {
      setMensaje('El stock no puede ser negativo.');
      return;
    }
    if (!categoriaId) {
      setMensaje('Selecciona una categoría.');
      return;
    }

    const datos = {
      name: nombre.trim(),
      price: Number(precio),
      stock: Number(stock) || 0,
      descripcion: descripcion.trim(),
      categoriaId: Number(categoriaId),
      image: imagen,
    };

    setGuardando(true);

    try {
      // Si se eligió una imagen nueva: se sube el WebP a ImgBB y usamos la URL que devuelve.
      // Si no, se queda la imagen que ya tenía el producto (o la de por defecto).
      if (imagenWebp) {
        datos.image = await subirImagenAImgBB(imagenWebp, nombreWebp);
      }
      if (!datos.image) {
        datos.image = imagenPorDefecto();
      }

      if (idEdicion !== null) {
        await actualizarProductoAPI(idEdicion, datos);
        setMensaje('Producto actualizado.');
      } else {
        await crearProductoAPI(datos);
        setMensaje('Producto agregado.');
      }
      await recargarProductos();
      limpiarFormulario();
    } catch (error) {
      setMensaje(error.message);
    } finally {
      setGuardando(false);
    }
  };

  if (cargando) {
    return <p className="text-center py-5">Cargando panel...</p>;
  }

  return (
    <div className="container py-4">
      <h1 className="h3 mb-4">Panel de administración</h1>

      {mensaje && (
        <div className="alert alert-info py-2" role="status">
          {mensaje}
        </div>
      )}

      <section className="mb-5">
        <h2 className="h4">{idEdicion !== null ? 'Editar producto' : 'Agregar producto'}</h2>

        <form onSubmit={guardar} className="row g-3 align-items-end" noValidate>
          <div className="col-md-3">
            <FormField htmlFor="adm-nombre" label="Nombre">
              <Input id="adm-nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} />
            </FormField>
          </div>

          <div className="col-md-2">
            <FormField htmlFor="adm-precio" label="Precio">
              <Input id="adm-precio" type="number" value={precio} onChange={(e) => setPrecio(e.target.value)} />
            </FormField>
          </div>

          <div className="col-md-2">
            <FormField htmlFor="adm-stock" label="Stock">
              <Input id="adm-stock" type="number" value={stock} onChange={(e) => setStock(e.target.value)} />
            </FormField>
          </div>

          <div className="col-md-3">
            <FormField htmlFor="adm-categoria" label="Categoría">
              <select
                id="adm-categoria"
                className="form-select"
                value={categoriaId}
                onChange={(e) => setCategoriaId(e.target.value)}
              >
                {categorias.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </FormField>
          </div>

          <div className="col-md-6">
            <FormField htmlFor="adm-descripcion" label="Descripción">
              <Input id="adm-descripcion" value={descripcion} onChange={(e) => setDescripcion(e.target.value)} />
            </FormField>
          </div>

          <div className="col-md-6">
            <FormField htmlFor="adm-imagen" label="Imagen (PNG, JPG, WebP...)">
              <Input
                id="adm-imagen"
                type="file"
                accept="image/*"
                key={claveArchivo}
                onChange={elegirArchivo}
              />
            </FormField>

            {convirtiendo && <p className="mb-0 mt-2">Convirtiendo a WebP...</p>}

            {vistaPrevia && !convirtiendo && (
              <div className="mt-2">
                <img
                  src={vistaPrevia}
                  alt="Vista previa del producto"
                  style={{ maxHeight: '110px' }}
                />
                {imagenWebp && (
                  <p className="mb-0 small">
                    Convertida a WebP ({Math.round(imagenWebp.size / 1024)} KB). Se sube al guardar.
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="col-12 d-flex gap-2">
            <Button type="submit" className="btn btn-danger" disabled={guardando || convirtiendo}>
              {guardando ? 'Guardando...' : idEdicion !== null ? 'Guardar cambios' : 'Agregar producto'}
            </Button>
            {idEdicion !== null && (
              <Button className="btn btn-secondary" onClick={limpiarFormulario}>
                Cancelar edición
              </Button>
            )}
          </div>
        </form>
      </section>

      <section className="mb-5">
        <h2 className="h4 mb-2">Productos ({productos.length})</h2>

        <div className="table-responsive">
          <table className="table table-striped align-middle">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Categoría</th>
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
                  <td>${p.price}</td>
                  <td>{p.stock}</td>
                  <td className="d-flex gap-2">
                    <Button className="btn btn-sm btn-primary" onClick={() => editar(p)}>
                      Editar
                    </Button>
                    <Button className="btn btn-sm btn-outline-danger" onClick={() => eliminar(p.id)}>
                      Eliminar
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="h4">Usuarios ({usuarios.length})</h2>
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
                <tr key={u.id}>
                  <td>{u.nombre}</td>
                  <td>{u.correo}</td>
                  <td>{u.nombreRol}</td>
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
