// Estado de un pedido para el panel admin (RF-17 y RF-25 del ERS).
// Un pedido solo se registra cuando el pago simulado fue aprobado, así que
// por defecto queda "Pagado". El backend envía el estado en inglés.
const ESTADOS = {
  PENDING: 'Pendiente',
  CONFIRMED: 'Pagado',
  SHIPPED: 'Enviado',
  DELIVERED: 'Entregado',
  CANCELLED: 'Cancelado',
};

// Mismas transiciones que valida order-service (OrderService.validarTransicion):
// el panel solo ofrece los pasos que el backend acepta.
const SIGUIENTES = {
  PENDING: ['CONFIRMED', 'CANCELLED'],
  CONFIRMED: ['SHIPPED', 'CANCELLED'],
  SHIPPED: ['DELIVERED'],
  DELIVERED: [],
  CANCELLED: [],
};

const ACCIONES = {
  CONFIRMED: 'Marcar como pagado',
  SHIPPED: 'Marcar como enviado',
  DELIVERED: 'Marcar como entregado',
  CANCELLED: 'Cancelar orden',
};

function codigoEstado(pedido) {
  const estado = pedido && typeof pedido.estado === 'string' ? pedido.estado.trim().toUpperCase() : '';
  return estado || 'CONFIRMED';
}

export function estadoPedido(pedido) {
  const estado = pedido && typeof pedido.estado === 'string' ? pedido.estado.trim() : '';
  return ESTADOS[estado.toUpperCase()] || estado || 'Pagado';
}

// Acciones de cambio de estado disponibles para un pedido: [{ valor, etiqueta }].
export function siguientesEstados(pedido) {
  return (SIGUIENTES[codigoEstado(pedido)] || []).map((valor) => ({ valor, etiqueta: ACCIONES[valor] }));
}
