import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import VistaOfertas from '@/components/organisms/catalogo/VistaOfertas.jsx';

const productos = [
  { codigo: 'A1', categoria: 'Madera', nombre: 'Tabla en oferta', marca: 'X', unidad: 'U', precioVenta: 800, precioAnterior: 1000, enOferta: true, stock: 5, stockMinimo: 1 },
];

function mostrar(propiedades) {
  return render(
    <MemoryRouter>
      <VistaOfertas productos={productos} aviso={null} onAgregar={() => {}} onCerrarAviso={() => {}} {...propiedades} />
    </MemoryRouter>,
  );
}

describe('VistaOfertas', () => {
  it('muestra el estado vacío sin productos', () => {
    mostrar({ productos: [] });
    expect(screen.getByText('No hay ofertas por ahora')).toBeInTheDocument();
  });

  it('muestra el aviso y permite cerrarlo', () => {
    // El Alert cierra con una animación que deja un temporizador pendiente;
    // con relojes falsos se completa dentro de la prueba y no después de que
    // el entorno de pruebas se cierra (antes dejaba un error "document is not defined").
    vi.useFakeTimers();
    try {
      const onCerrarAviso = vi.fn();
      mostrar({ aviso: { ok: true, mensaje: 'Producto agregado.' }, onCerrarAviso });
      expect(screen.getByText('Producto agregado.')).toBeInTheDocument();
      fireEvent.click(screen.getByRole('button', { name: /close/i }));
      expect(onCerrarAviso).toHaveBeenCalledTimes(1);
      vi.runAllTimers();
    } finally {
      vi.useRealTimers();
    }
  });
});