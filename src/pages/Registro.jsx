import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import '../styles/pagesStyle/Form.css';

import FormField from '../components/molecules/FormField';
import Input from '../components/atoms/Input';
import Button from '../components/atoms/Button';

import {
  esMayorDeEdad,
  PATRON_CORREO
} from '../data/auth';

import {
  registrarUsuarioAPI,
  obtenerRolesAPI,
  obtenerRegionesAPI,
  obtenerComunasPorRegionAPI
} from '../services/usuarioService';

const MSG_CORREO =
  'Correo inválido. Usa un correo @duoc.cl, @profesor.duoc.cl, @duocuc.cl o @gmail.com.';

export function Registro() {

  const navigate = useNavigate();

  const [errorGeneral, setErrorGeneral] = useState('');
  const [errorEdad, setErrorEdad] = useState('');
  const [regiones, setRegiones] = useState([]);
  const [comunas, setComunas] = useState([]);
  const [rolCliente, setRolCliente] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const [cargando, setCargando] = useState(true);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors }
  } = useForm({
    defaultValues: {
      pnombre: '',
      snombre: '',
      papellido: '',
      sapellido: '',
      email: '',
      fechaNacimiento: '',
      region: '',
      comuna: ''
    }
  });

  const regionSeleccionada = watch('region');

  // CARGAR REGIONES Y ROLES

  useEffect(() => {

    async function cargarDatos() {

      try {

        const [regionesAPI, rolesAPI] =
          await Promise.all([
            obtenerRegionesAPI(),
            obtenerRolesAPI()
          ]);

        setRegiones(regionesAPI);

        const cliente = rolesAPI.find(
          rol => rol.nombrerol === 'CLIENTE'
        );

        if (!cliente) {
          throw new Error('No existe el rol CLIENTE.');
        }

        setRolCliente(cliente.id);

      } catch (error) {

        console.error(error);

        setErrorGeneral(
          'No se pudieron cargar los datos del registro.'
        );

      } finally {

        setCargando(false);

      }
    }

    cargarDatos();

  }, []);

  // CARGAR COMUNAS SEGÚN REGIÓN

  useEffect(() => {

    let activo = true;

    setValue('comuna', '');
    setComunas([]);

    if (!regionSeleccionada) return;

    async function cargarComunas() {

      try {

        const datos =
          await obtenerComunasPorRegionAPI(
            regionSeleccionada
          );

        if (activo) {
          setComunas(datos);
        }

      } catch (error) {

        console.error(error);

        if (activo) {
          setErrorGeneral(
            'No se pudieron cargar las comunas.'
          );
        }
      }
    }

    cargarComunas();

    return () => {
      activo = false;
    };

  }, [regionSeleccionada, setValue]);

  // REGISTRAR USUARIO

  const onSubmit = async (data) => {

    setErrorGeneral('');
    setErrorEdad('');

    if (!esMayorDeEdad(data.fechaNacimiento)) {

      setErrorEdad(
        'Debes tener al menos 18 años para crear una cuenta.'
      );

      return;
    }

    if (!rolCliente) {

      setErrorGeneral(
        'No se encontró el rol de cliente.'
      );

      return;
    }

    const nuevoUsuario = {

      pnombre: data.pnombre.trim(),
      snombre: data.snombre.trim(),
      papellido: data.papellido.trim(),
      sapellido: data.sapellido.trim(),

      fechaNacimiento: data.fechaNacimiento,

      correo: data.email.trim().toLowerCase(),

      rol: {
        id: rolCliente
      },

      comuna: {
        id: Number(data.comuna)
      }

    };

    try {

      setEnviando(true);

      await registrarUsuarioAPI(nuevoUsuario);

      alert(
        'Usuario registrado correctamente. El inicio de sesión mediante el backend aún no está habilitado.'
      );

      navigate('/');

    } catch (error) {

      console.error(error);

      setErrorGeneral(
        'No se pudo registrar el usuario. Revisa los datos ingresados.'
      );

    } finally {

      setEnviando(false);

    }
  };

  return (

    <div id="titulo" className="py-5">

      <div id="datos" className="p-4">

        <h1 className="h3 text-white mb-3">
          Registrar usuario
        </h1>

        <form
          id="formulario"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >

          {errorGeneral && (

            <div className="alert alert-danger py-2">
              {errorGeneral}
            </div>

          )}

          <FormField
            htmlFor="reg-pnombre"
            label="Primer nombre"
            error={errors.pnombre?.message}
          >

            <Input
              id="reg-pnombre"
              {...register('pnombre', {
                required: 'Ingresa tu primer nombre.',
                minLength: {
                  value: 2,
                  message: 'Mínimo 2 caracteres.'
                }
              })}
            />

          </FormField>

          <FormField
            htmlFor="reg-snombre"
            label="Segundo nombre"
          >

            <Input
              id="reg-snombre"
              {...register('snombre')}
            />

          </FormField>

          <FormField
            htmlFor="reg-papellido"
            label="Primer apellido"
            error={errors.papellido?.message}
          >

            <Input
              id="reg-papellido"
              {...register('papellido', {
                required: 'Ingresa tu primer apellido.'
              })}
            />

          </FormField>

          <FormField
            htmlFor="reg-sapellido"
            label="Segundo apellido"
            error={errors.sapellido?.message}
          >

            <Input
              id="reg-sapellido"
              {...register('sapellido', {
                required: 'Ingresa tu segundo apellido.'
              })}
            />

          </FormField>

          <FormField
            htmlFor="reg-email"
            label="Email"
            error={errors.email?.message}
          >

            <Input
              id="reg-email"
              type="email"
              {...register('email', {
                required: MSG_CORREO,
                pattern: {
                  value: PATRON_CORREO,
                  message: MSG_CORREO
                }
              })}
            />

          </FormField>

          <FormField
            htmlFor="reg-fecha"
            label="Fecha de nacimiento"
            error={
              errors.fechaNacimiento?.message ||
              errorEdad
            }
            hint="Debes tener al menos 18 años."
          >

            <Input
              id="reg-fecha"
              type="date"
              {...register('fechaNacimiento', {
                required: 'Ingresa tu fecha de nacimiento.'
              })}
            />

          </FormField>

          <FormField
            htmlFor="reg-region"
            label="Región"
            error={errors.region?.message}
          >

            <select
              id="reg-region"
              className="form-select"
              disabled={cargando}
              {...register('region', {
                required: 'Selecciona una región.'
              })}
            >

              <option value="">
                Selecciona una región
              </option>

              {regiones.map(region => (

                <option
                  key={region.id}
                  value={region.id}
                >
                  {region.nombreregion}
                </option>

              ))}

            </select>

          </FormField>

          <FormField
            htmlFor="reg-comuna"
            label="Comuna"
            error={errors.comuna?.message}
          >

            <select
              id="reg-comuna"
              className="form-select"
              disabled={!regionSeleccionada || !comunas.length}
              {...register('comuna', {
                required: 'Selecciona una comuna.'
              })}
            >

              <option value="">
                Selecciona una comuna
              </option>

              {comunas.map(comuna => (

                <option
                  key={comuna.id}
                  value={comuna.id}
                >
                  {comuna.nombrecomuna}
                </option>

              ))}

            </select>

          </FormField>

          <Button
            type="submit"
            className="btn btn-light w-100 mt-2"
            disabled={
              enviando ||
              cargando ||
              !rolCliente
            }
          >

            {enviando
              ? 'Registrando...'
              : 'Registrarme'}

          </Button>

        </form>

        <p className="small text-white text-center mt-3 mb-0">

          ¿Ya tienes cuenta?{' '}

          <Link to="/login">
            Inicia sesión
          </Link>

        </p>

      </div>

    </div>

  );
}

export default Registro;