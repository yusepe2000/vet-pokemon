import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import '../styles/pagesStyle/Form.css';

import FormField from '../components/molecules/FormField';
import Input from '../components/atoms/Input';
import Button from '../components/atoms/Button';

import {
  autenticar,
  iniciarSesion
} from '../data/auth';

const MSG_CORREO = 'Ingresa un correo válido.';
const MSG_PASS = 'Ingresa tu contraseña.';

export function Login() {

  const navigate = useNavigate();

  const [errorLogin, setErrorLogin] = useState('');
  const [enviando, setEnviando] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      email: '',
      password: ''
    }
  });

  const onSubmit = async (data) => {

    setErrorLogin('');
    setEnviando(true);

    try {

      const usuario = await autenticar(
        data.email,
        data.password
      );

      if (!usuario) {
        setErrorLogin('Email o contraseña incorrectos.');
        return;
      }

      iniciarSesion(usuario);

      navigate(
        usuario.rol === 'admin' ? '/admin' : '/'
      );

    } catch (error) {

      console.error(error);

      if (error.message.includes('401')) {
        setErrorLogin('Email o contraseña incorrectos.');
      } else {
        setErrorLogin(
          'No se pudo iniciar sesión. Intenta nuevamente.'
        );
      }

    } finally {

      setEnviando(false);

    }
  };

  return (

    <div id="titulo" className="py-5">

      <div id="datos" className="p-4">

        <h1 className="h3 text-white mb-3">
          Iniciar sesión
        </h1>

        <form
          id="formulario"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >

          {errorLogin && (
            <div
              className="alert alert-danger py-2"
              role="alert"
            >
              {errorLogin}
            </div>
          )}

          <FormField
            htmlFor="login-email"
            label="Email"
            error={errors.email?.message}
          >

            <Input
              id="login-email"
              type="email"
              className={errors.email ? 'is-invalid' : ''}
              {...register('email', {
                required: MSG_CORREO,
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: MSG_CORREO
                }
              })}
            />

          </FormField>

          <FormField
            htmlFor="login-pass"
            label="Contraseña"
            error={errors.password?.message}
          >

            <Input
              id="login-pass"
              type="password"
              className={errors.password ? 'is-invalid' : ''}
              {...register('password', {
                required: MSG_PASS
              })}
            />

          </FormField>

          <Button
            type="submit"
            className="btn btn-light w-100"
            disabled={enviando}
          >

            {enviando ? 'Ingresando...' : 'Entrar'}

          </Button>

        </form>

        <p className="small text-white text-center mt-2 mb-0">

          ¿No tienes cuenta?{' '}

          <Link to="/registro">
            Regístrate aquí
          </Link>

        </p>

      </div>

    </div>

  );
}

export default Login;