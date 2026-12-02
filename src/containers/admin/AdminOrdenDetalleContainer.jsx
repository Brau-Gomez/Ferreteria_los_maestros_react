// Container de la boleta: busca la orden por id (de la URL) via API, su cliente y
// calcula el desglose de IVA. El administrador además puede avanzar el estado
// (RF-25, PATCH /orders/{id}/status); el vendedor solo consulta. Solo renderiza BoletaAdmin.
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import BoletaAdmin from '@/components/organisms/admin/BoletaAdmin.jsx';
import AvisoNoEncontradoAdmin from '@/components/organisms/admin/AvisoNoEncontradoAdmin.jsx';
import { useOrden, useActualizarEstadoOrden } from '@/hooks/useOrdenes.js';
import { useSesion } from '@/hooks/useSesion.js';
import { useUsuarios } from '@/hooks/useUsuarios.js';
import { desgloseIva, nombreCliente } from '@/utils/boleta.js';
import { fechaPedido } from '@/utils/cuenta.js';
import { estadoPedido, siguientesEstados } from '@/utils/estadoPedido.js';

function AdminOrdenDetalleContainer() {
  const { id } = useParams();
  const { orden: pedido, isLoading, refetch } = useOrden(id);
  const { usuarios } = useUsuarios();
  const { usuario } = useSesion();
  const actualizarEstado = useActualizarEstadoOrden();
  const [errorEstado, setErrorEstado] = useState('');
  const esAdmin = usuario?.tipoUsuario === 'Administrador';

  if (isLoading) {
    return null;
  }

  if (!pedido) {
    return (
      <AvisoNoEncontradoAdmin
        titulo="Orden no encontrada"
        texto="Vuelve al listado para seleccionar una orden existente."
        ruta="/admin/ordenes"
        etiquetaRuta="Volver a órdenes"
      />
    );
  }

  const boleta = {
    pedido,
    cliente: nombreCliente(usuarios, pedido.runUsuario, pedido.customerEmail),
    fecha: fechaPedido(pedido),
    estado: estadoPedido(pedido),
    desglose: desgloseIva(pedido.total),
  };

  async function cambiarEstado(estado) {
    setErrorEstado('');
    try {
      await actualizarEstado.mutateAsync({ id: pedido.id, estado });
      await refetch();
    } catch (error) {
      setErrorEstado(error.response?.data?.mensaje || 'No se pudo cambiar el estado de la orden.');
    }
  }

  return (
    <BoletaAdmin
      boleta={boleta}
      onImprimir={() => window.print()}
      accionesEstado={esAdmin ? siguientesEstados(pedido) : []}
      onCambiarEstado={esAdmin ? cambiarEstado : undefined}
      cambiandoEstado={actualizarEstado.isPending}
      errorEstado={errorEstado}
    />
  );
}

export default AdminOrdenDetalleContainer;