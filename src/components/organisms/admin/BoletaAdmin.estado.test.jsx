import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import BoletaAdmin from '@/components/organisms/admin/BoletaAdmin.jsx';

const boleta = {
  pedido: { id: 'PED-1700000000000', delivery: 'Retiro en tienda', productos: [] },
  cliente: 'Ana Pérez',
  fecha: '14/11/2023',
  estado: 'Pagado',
  desglose: { neto: 0, iva: 0, total: 0 },
};

describe('BoletaAdmin: estado (RF-17)', () => {
  it('muestra el estado de la orden', () => {
    render(<MemoryRouter><BoletaAdmin boleta={boleta} onImprimir={() => {}} /></MemoryRouter>);
    expect(screen.getByText('Estado')).toBeInTheDocument();
    expect(screen.getByText('Pagado')).toBeInTheDocument();
  });

  it('sin acciones de estado no muestra botones (vista del vendedor)', () => {
    render(<MemoryRouter><BoletaAdmin boleta={boleta} onImprimir={() => {}} /></MemoryRouter>);
    expect(screen.queryByRole('button', { name: /Marcar como/ })).not.toBeInTheDocument();
  });

  it('con acciones de estado avisa cuál se eligió', () => {
    const onCambiarEstado = vi.fn();
    render(
      <MemoryRouter>
        <BoletaAdmin
          boleta={boleta}
          onImprimir={() => {}}
          accionesEstado={[{ valor: 'SHIPPED', etiqueta: 'Marcar como enviado' }]}
          onCambiarEstado={onCambiarEstado}
        />
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Marcar como enviado' }));
    expect(onCambiarEstado).toHaveBeenCalledWith('SHIPPED');
  });

  it('muestra el error si el cambio de estado falla', () => {
    render(<MemoryRouter><BoletaAdmin boleta={boleta} onImprimir={() => {}} errorEstado="Transición de estado inválida" /></MemoryRouter>);
    expect(screen.getByText('Transición de estado inválida')).toBeInTheDocument();
  });
});
