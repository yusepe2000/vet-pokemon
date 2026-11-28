import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/organisms/Header';
import Blog from './pages/Blog';
import Footer from './components/organisms/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import AboutUs from './pages/AboutUs';
import Login from './pages/Login';
import Registro from './pages/Registro';
import Admin from './pages/Admin';
import AdminLock from './components/templates/AdminLock';

function App() {
  const [carrito, setCarrito] = useState([]);

  const agregar = (producto) => {
    setCarrito(actual => [...actual, producto]);
  };

  const quitar = (indice) => {
    setCarrito(actual =>
      actual.filter((producto, i) => i !== indice)
    );
  };

  const eliminar = (id) => {
    setCarrito(actual => {
      const indice = actual.findIndex(
        producto => producto.id === id
      );

      return actual.filter((producto, i) => i !== indice);
    });
  };

  const total = carrito.reduce(
    (suma, producto) => suma + Number(producto.price),
    0
  );

  return (
    <>
      <Header
        carrito={carrito}
        total={total}
        onQuitar={quitar}
      />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/nosotros" element={<AboutUs />} />

        <Route
          path="/products"
          element={
            <Products
              agregar={agregar}
              eliminar={eliminar}
            />
          }
        />

        <Route path="/blog" element={<Blog />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />

        <Route
          path="/admin"
          element={
            <AdminLock>
              <Admin />
            </AdminLock>
          }
        />
      </Routes>

      <Footer />
    </>
  );
}

export default App;