// Artículo completo del blog (presentacional), o aviso si no existe.
import { Link } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Ratio from 'react-bootstrap/Ratio';

function ItemLista({ item }) {
  const [destacado, resto] = item.split('|');
  return <li><strong>{destacado}</strong>{resto}</li>;
}

// Video de YouTube embebido y responsivo: Ratio mantiene la proporción 16:9
// en cualquier ancho de pantalla, sin estilos en línea. El enlace permite
// abrir el video en YouTube si el navegador bloquea el reproductor.
function VideoArticulo({ video }) {
  return (
    <figure className="my-4">
      <Ratio aspectRatio="16x9">
        <iframe
          src={`https://www.youtube.com/embed/${video.id}`}
          title={video.titulo}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </Ratio>
      <figcaption className="small text-muted mt-2">
        <span>{video.titulo}</span>{' '}
        <a
          href={`https://www.youtube.com/watch?v=${video.id}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Ver en YouTube
        </a>
      </figcaption>
    </figure>
  );
}

function ArticuloBlogDetalle({ articulo }) {
  if (!articulo) {
    return (
      <Container className="py-5 text-center">
        <h1>Artículo no encontrado</h1>
        <p>El artículo que buscas no existe o fue movido.</p>
        <Button as={Link} to="/#blog" variant="warning">Volver al blog</Button>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <article className="blog-detalle pagina-angosta mx-auto">
        <Button as={Link} to="/#blog" variant="link" className="p-0 mb-3">
          ← Volver al blog
        </Button>
        <p className="eyebrow">{articulo.categoria}</p>
        <h1>{articulo.titulo}</h1>
        <p className="blog-detalle-bajada">{articulo.bajada}</p>
        <img className="blog-detalle-imagen" src={articulo.imagen} alt={articulo.detalleAlt} />
        {articulo.video && <VideoArticulo video={articulo.video} />}

        {articulo.secciones.map((seccion) => (
          <section key={seccion.titulo}>
            <h2>{seccion.titulo}</h2>
            {seccion.parrafos?.map((parrafo) => <p key={parrafo}>{parrafo}</p>)}
            {seccion.lista && (
              seccion.ordenada ? (
                <ol>{seccion.lista.map((item) => <ItemLista key={item} item={item} />)}</ol>
              ) : (
                <ul>{seccion.lista.map((item) => <ItemLista key={item} item={item} />)}</ul>
              )
            )}
          </section>
        ))}

        <p className="blog-detalle-cierre">{articulo.cierre}</p>
      </article>
    </Container>
  );
}

export default ArticuloBlogDetalle;