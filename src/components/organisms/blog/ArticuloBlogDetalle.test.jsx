import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ArticuloBlogDetalle from '@/components/organisms/blog/ArticuloBlogDetalle.jsx';

const articulo = {
  categoria: 'Consejos', titulo: 'Cómo pintar', bajada: 'Bajada', imagen: '/x.png', detalleAlt: 'Foto',
  secciones: [
    { titulo: 'Pasos', parrafos: ['Intro'], lista: ['Lijar|: primero'], ordenada: true },
    { titulo: 'Materiales', lista: ['Rodillo|: grande'] },
  ],
  cierre: 'Fin',
};

describe('ArticuloBlogDetalle', () => {
  it('dibuja el artículo con listas ordenadas y sin ordenar', () => {
    const { container } = render(<MemoryRouter><ArticuloBlogDetalle articulo={articulo} /></MemoryRouter>);
    expect(screen.getByRole('heading', { level: 1, name: 'Cómo pintar' })).toBeInTheDocument();
    expect(container.querySelector('ol strong')).toHaveTextContent('Lijar');
    expect(container.querySelector('ul strong')).toHaveTextContent('Rodillo');
    expect(screen.getByText('Fin')).toBeInTheDocument();
  });
  it('sin video no dibuja el iframe', () => {
    const { container } = render(<MemoryRouter><ArticuloBlogDetalle articulo={articulo} /></MemoryRouter>);
    expect(container.querySelector('iframe')).toBeNull();
  });
  it('con video embebe el iframe de YouTube con su título', () => {
    const conVideo = { ...articulo, video: { id: 'abc123', titulo: 'Video: cómo pintar' } };
    render(<MemoryRouter><ArticuloBlogDetalle articulo={conVideo} /></MemoryRouter>);
    const iframe = screen.getByTitle('Video: cómo pintar');
    expect(iframe.tagName).toBe('IFRAME');
    expect(iframe).toHaveAttribute('src', 'https://www.youtube.com/embed/abc123');
    expect(iframe).toHaveAttribute('allowfullscreen');
    expect(screen.getByText('Video: cómo pintar', { selector: 'span' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ver en YouTube' })).toHaveAttribute('href', 'https://www.youtube.com/watch?v=abc123');
  });
  it('sin artículo muestra el aviso', () => {
    render(<MemoryRouter><ArticuloBlogDetalle /></MemoryRouter>);
    expect(screen.getByRole('heading', { name: 'Artículo no encontrado' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Volver al blog' })).toHaveAttribute('href', '/#blog');
  });
});