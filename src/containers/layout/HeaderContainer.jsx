// Contenedor de la cabecera: concentra los hooks (sesión, carrito, router),
// el servicio de categorías via API y el estado del buscador.
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/organisms/tienda/Header.jsx';
import { useCategorias, useProductos } from '@/hooks/useProductos.js';
import { useSesion } from '@/hooks/useSesion.js';
import { useCarrito } from '@/hooks/useCarrito.js';

function HeaderContainer() {
  const { usuario, salir } = useSesion();
  const { contador } = useCarrito();
  const { categorias } = useCategorias();
  const { productos } = useProductos();
  const navigate = useNavigate();
  const [busqueda, setBusqueda] = useState('');

  // La búsqueda lleva al catálogo con el texto ya aplicado (?q=...).
  function buscar(evento) {
    evento.preventDefault();
    const texto = busqueda.trim();
    navigate(texto ? '/productos?q=' + encodeURIComponent(texto) : '/productos');
  }

  // Sugerencias del buscador: nombres de productos sin repetir, en orden.
  const sugerencias = [...new Set(productos.map((producto) => producto.nombre))].sort();

  // El original redirigía al ingreso tras cerrar sesión.
  function cerrarSesion() {
    if (salir()) navigate('/ingreso');
  }

  return (
    <Header
      usuario={usuario}
      contador={contador}
      categorias={categorias}
      sugerencias={sugerencias}
      busqueda={busqueda}
      onCambiarBusqueda={setBusqueda}
      onBuscar={buscar}
      onCerrarSesion={cerrarSesion}
    />
  );
}

export default HeaderContainer;