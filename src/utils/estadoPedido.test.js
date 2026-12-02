import { estadoPedido, siguientesEstados } from './estadoPedido.js';

describe('estadoPedido', () => {
  it('por defecto un pedido está Pagado', () => {
    expect(estadoPedido({ id: 'PED-1', total: 1000 })).toBe('Pagado');
  });
  it('respeta el estado propio del pedido', () => {
    expect(estadoPedido({ id: 'PED-2', estado: 'Entregado' })).toBe('Entregado');
  });
  it('ignora estados vacíos o que no son texto', () => {
    expect(estadoPedido({ estado: '   ' })).toBe('Pagado');
    expect(estadoPedido({ estado: 5 })).toBe('Pagado');
    expect(estadoPedido(null)).toBe('Pagado');
  });
});

describe('siguientesEstados (RF-25)', () => {
  const valores = (estado) => siguientesEstados({ estado }).map((a) => a.valor);

  it('ofrece las mismas transiciones que valida el backend', () => {
    expect(valores('PENDING')).toEqual(['CONFIRMED', 'CANCELLED']);
    expect(valores('CONFIRMED')).toEqual(['SHIPPED', 'CANCELLED']);
    expect(valores('SHIPPED')).toEqual(['DELIVERED']);
  });

  it('una orden entregada o cancelada ya no cambia', () => {
    expect(valores('DELIVERED')).toEqual([]);
    expect(valores('CANCELLED')).toEqual([]);
  });

  it('sin estado se trata como pagada', () => {
    expect(siguientesEstados({}).map((a) => a.etiqueta)).toEqual(['Marcar como enviado', 'Cancelar orden']);
  });
});
