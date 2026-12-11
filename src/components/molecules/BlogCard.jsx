
import Image from '../atoms/Image';
import Text from '../atoms/Text';

import '../../styles/moleculesStyle/Blogcard.css';

function BlogCard({ post }) {

  return (

    <article className="blog-card">

      <div className="blog-imagen-contenedor">

        {post.image ? (

          <Image
            src={post.image}
            alt={post.alt}
            className="blog-img"
          />

        ) : (

          <div className="blog-sin-imagen">
            Veterinaria Huellitas
          </div>

        )}

      </div>

      <div className="blog-info">

        <Text variant="span" className="blog-categoria">
          {post.categoria}
        </Text>

        <Text variant="h3" className="blog-titulo">
          {post.titulo}
        </Text>

        <Text
          variant="p"
          className="blog-texto"
        >
          {post.texto}
        </Text>

        <div className="blog-meta">

          <div className="blog-fecha">

            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >

              <rect
                x="3"
                y="5"
                width="18"
                height="16"
                rx="2"
              />

              <path d="M16 3v4M8 3v4M3 10h18" />

            </svg>

            <Text variant="span">{post.fecha}</Text>

          </div>

        </div>

      </div>

    </article>

  );
}

export default BlogCard;
