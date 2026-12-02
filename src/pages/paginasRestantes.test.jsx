import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '../context/AuthProvider.jsx';
import { CartProvider } from '../context/CartProvider.jsx';
import AdminCategorias from '@/pages/admin/AdminCategorias.jsx';
import AdminInicio from '@/pages/admin/AdminInicio.jsx';
import AdminOrdenDetalle from '@/pages/admin/AdminOrdenDetalle.jsx';
import AdminOrdenes from '@/pages/admin/AdminOrdenes.jsx';
import AdminPerfil from '@/pages/admin/AdminPerfil.jsx';
import AdminProductoDetalle from '@/pages/admin/AdminProductoDetalle.jsx';
import AdminProductoForm from '@/pages/admin/AdminProductoForm.jsx';
import AdminProductos from '@/pages/admin/AdminProductos.jsx';
import AdminProductosCriticos from '@/pages/admin/AdminProductosCriticos.jsx';
import AdminReportes from '@/pages/admin/AdminReportes.jsx';
import AdminUsuarioDetalle from '@/pages/admin/AdminUsuarioDetalle.jsx';
import AdminUsuarioForm from '@/pages/admin/AdminUsuarioForm.jsx';
import AdminUsuarios from '@/pages/admin/AdminUsuarios.jsx';
import Categorias from '@/pages/catalogo/Categorias.jsx';
import Checkout from '@/pages/checkout/Checkout.jsx';
import Ofertas from '@/pages/catalogo/Ofertas.jsx';

const admin = { run: '123456785', nombre: 'Admin', apellidos: 'Duoc', correo: 'admin@duoc.cl', tipoUsuario: 'Administrador', activo: true };
const producto = { codigo: 'MC001', nombre: 'Cemento gris 25 kg', marca: 'Polpaico', unidad: 'Saco', categoria: 'Materiales', precioVenta: 5990, stock: 10, stockMinimo: 1 };
const pedido = { id: 'PED-1', customerEmail: admin.correo, total: 5990, notes: 'Retiro en tienda', createdAt: '2026-11-01T12:00:00Z', items: [{ productCode: 'MC001', productName: producto.nombre, unitPrice: 5990, quantity: 1 }] };

// Pruebas de humo de las páginas delgadas: cada una se monta con su ruta y
// sus providers y debe mostrar al menos un encabezado (la lógica de cada
// pantalla se prueba a fondo en su contenedor y su organismo).
function mostrar(rutaReal, patron, elemento) {
  localStorage.setItem('ep1-users', JSON.stringify([admin]));
  localStorage.setItem('ep1-products', JSON.stringify([producto]));
  localStorage.setItem('ep1-orders', JSON.stringify([pedido]));
  localStorage.setItem('ep1-user', JSON.stringify(admin));
  return render(
    <MemoryRouter initialEntries={[rutaReal]}>
      <AuthProvider>
        <CartProvider>
          <Routes>
            <Route path={patron} element={elemento} />
          </Routes>
        </CartProvider>
      </AuthProvider>
    </MemoryRouter>,
  );
}

const casos = [
  ['Categorias', '/categorias', '/categorias', <Categorias key="47" />],
  ['Ofertas', '/ofertas', '/ofertas', <Ofertas key="48" />],
  ['Checkout', '/checkout', '/checkout', <Checkout key="49" />],
  ['AdminInicio', '/admin', '/admin', <AdminInicio key="50" />],
  ['AdminProductos', '/admin/productos', '/admin/productos', <AdminProductos key="51" />],
  ['AdminProductosCriticos', '/admin/criticos', '/admin/criticos', <AdminProductosCriticos key="52" />],
  ['AdminProductoDetalle', '/admin/productos/MC001', '/admin/productos/:codigo', <AdminProductoDetalle key="53" />],
  ['AdminProductoForm (nuevo)', '/admin/productos/nuevo', '/admin/productos/nuevo', <AdminProductoForm key="54" modo="nuevo" />],
  ['AdminProductoForm (editar)', '/admin/productos/MC001/editar', '/admin/productos/:codigo/editar', <AdminProductoForm key="55" modo="editar" />],
  ['AdminOrdenes', '/admin/ordenes', '/admin/ordenes', <AdminOrdenes key="56" />],
  ['AdminOrdenDetalle', '/admin/ordenes/PED-1', '/admin/ordenes/:id', <AdminOrdenDetalle key="57" />],
  ['AdminReportes', '/admin/reportes', '/admin/reportes', <AdminReportes key="58" />],
  ['AdminCategorias', '/admin/categorias', '/admin/categorias', <AdminCategorias key="59" />],
  ['AdminPerfil', '/admin/perfil', '/admin/perfil', <AdminPerfil key="60" />],
  ['AdminUsuarios', '/admin/usuarios', '/admin/usuarios', <AdminUsuarios key="61" />],
  ['AdminUsuarioDetalle', '/admin/usuarios/123456785', '/admin/usuarios/:run', <AdminUsuarioDetalle key="62" />],
  ['AdminUsuarioForm (nuevo)', '/admin/usuarios/nuevo', '/admin/usuarios/nuevo', <AdminUsuarioForm key="63" modo="nuevo" />],
  ['AdminUsuarioForm (editar)', '/admin/usuarios/123456785/editar', '/admin/usuarios/:run/editar', <AdminUsuarioForm key="64" modo="editar" />],
];

describe('páginas delgadas (pruebas de humo)', () => {
  it.each(casos)('%s se monta y muestra un encabezado', async (_nombre, ruta, patron, elemento) => {
    mostrar(ruta, patron, elemento);
    // Los datos llegan de la API: se espera a que aparezca el encabezado.
    expect((await screen.findAllByRole('heading')).length).toBeGreaterThan(0);
  });
});