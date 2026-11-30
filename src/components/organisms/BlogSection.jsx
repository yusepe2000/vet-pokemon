import { useState, useEffect } from 'react';

import posts from '../../data/Blog';
import BlogCard from '../molecules/BlogCard';
import { obtenerBlogsAPI } from '../../services/blogService';

import '../../styles/organismsStyle/Blogsection.css';

function normalizar(texto) {
  return String(texto || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function BlogSection() {

  const [blogs, setBlogs] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {

    async function cargarBlogs() {

      try {

        const datos = await obtenerBlogsAPI();

        const blogsAdaptados = datos.map(blog => {

          const original = posts.find(
            post =>
              normalizar(post.titulo) ===
              normalizar(blog.titulo)
          );

          return {

            id: blog.id,

            titulo: blog.titulo,

            texto: blog.contenido,

            fecha: blog.fechaPublicacion
              ? new Date(
                  blog.fechaPublicacion
                ).toLocaleDateString('es-CL', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric'
                })
              : '',

            categoria: original?.categoria || 'Noticias',

            image:
              blog.imagenes?.[0] ||
              original?.image ||
              '',

            alt: original?.alt || blog.titulo

          };
        });

        setBlogs(
            blogsAdaptados.length > 0
              ? blogsAdaptados
              : posts
          );

      } catch (error) {

        console.error(error);

        setError('No se pudieron cargar las noticias.');

      } finally {

        setCargando(false);

      }
    }

    cargarBlogs();

  }, []);

  return (

    <section id="Blog" className="seccion-blog">

      <h2>Noticias desde el Centro Pokémon</h2>

      {cargando && (
        <p>Cargando noticias...</p>
      )}

      {error && (
        <p role="alert">{error}</p>
      )}

      {!cargando && !error && blogs.length === 0 && (
        <p>No hay noticias publicadas todavía.</p>
      )}

      <div className="blog-grid">

        {blogs.map(post => (

          <BlogCard
            key={post.id}
            post={post}
          />

        ))}

      </div>

    </section>

  );
}

export default BlogSection;