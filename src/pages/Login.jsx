import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import '../styles/pagesStyle/Form.css';

import FormField from '../components/molecules/FormField';
import Input from '../components/atoms/Input';
import Button from '../components/atoms/Button';
import { iniciarSesion, PATRON_CORREO } from '../data/auth';
import { iniciarSesionAPI } from '../services/usuarioService';

const MSG_CORREO = 'Correo inválido. Usa un correo @duoc.cl, @profesor.duoc.cl, @duocuc.cl, @huellitas.cl  o @gmail.com.';
const MSG_PASS = 'La contraseña debe tener entre 4 y 10 caracteres.';

function Login() {
  const navigate = useNavigate();
  const [errorLogin, setErrorLogin] = useState('');
  const [cargando, setCargando] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues: { email: '', password: '' } });

  const onSubmit = async (data) => {
    setErrorLogin('');
    setCargando(true);

    try {
      // le preguntamos al backend si el correo y la contraseña son correctos
      const usuario = await iniciarSesionAPI(data.email, data.password);
      iniciarSesion(usuario);
      // el administrador va directo a su panel
      navigate(usuario.rol === 'admin' ? '/admin' : '/');
    } catch (error) {
      if (error.estado === 401) {
        setErrorLogin('Email o contraseña incorrectos.');
      } else {
        setErrorLogin(error.message);
      }
    } finally {
      setCargando(false);
    }
  };

  return (
    <div id="titulo" className="py-5">
      <div id="datos" className="p-4">
        <h1 className="h3 text-white mb-3">Iniciar sesión</h1>

        <form id="formulario" onSubmit={handleSubmit(onSubmit)} noValidate>
          {errorLogin && (
            <div className="alert alert-danger py-2" role="alert">
              {errorLogin}
            </div>
          )}

          <FormField htmlFor="login-email" label="Email" error={errors.email?.message}>
            <Input
              id="login-email"
              type="email"
              className={errors.email ? 'is-invalid' : ''}
              {...register('email', {
                required: MSG_CORREO,
                pattern: { value: PATRON_CORREO, message: MSG_CORREO },
              })}
            />
          </FormField>

          <FormField htmlFor="login-pass" label="Contraseña" error={errors.password?.message}>
            <Input
              id="login-pass"
              type="password"
              className={errors.password ? 'is-invalid' : ''}
              {...register('password', {
                required: MSG_PASS,
                minLength: { value: 4, message: MSG_PASS },
                maxLength: { value: 10, message: MSG_PASS },
              })}
            />
          </FormField>

          <Button type="submit" className="btn btn-light w-100" disabled={cargando}>
            {cargando ? 'Entrando...' : 'Entrar'}
          </Button>
        </form>
        <p className="small text-white text-center mt-2 mb-0">
          ¿No tienes cuenta? <Link to="/registro">Regístrate aquí</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
