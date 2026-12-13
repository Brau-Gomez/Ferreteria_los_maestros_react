# 🔨 Ferretería Los Maestros — Frontend React

Tienda online y panel de administración de la **Ferretería Los Maestros** (La Serena,
Región de Coquimbo). Es una **SPA en React + Bootstrap** que consume la API REST de
microservicios Spring Boot a través de un API Gateway, con autenticación JWT y control
de acceso por rol.

Proyecto académico del curso **DSY1104 — Desarrollo Fullstack II** (DuocUC), Grupo 6,
Evaluación Final Transversal.

- Backend: <https://github.com/Brau-Gomez/ferreteria-backend>

## Stack tecnológico

| Herramienta                         | Uso                                                                                           |
| ----------------------------------- | --------------------------------------------------------------------------------------------- |
| **React 19 + Vite 8**               | SPA con componentes funcionales y hooks                                                       |
| **Bootstrap 5.3 + react-bootstrap** | Diseño responsivo (celular, tablet y escritorio). La paleta del sitio está en `src/theme.css` |
| **React Router 7**                  | Navegación y rutas protegidas por sesión y rol                                                |
| **Axios**                           | Cliente HTTP con interceptores: agrega el token y renueva la sesión ante un 401               |
| **TanStack Query**                  | Caché de las respuestas de la API, estados de carga y error, e invalidación tras cada cambio  |
| **Leaflet + react-leaflet**         | Mapa de la tienda y de la cobertura de despacho                                               |
| **Vitest + Testing Library**        | Pruebas unitarias en jsdom y cobertura con `@vitest/coverage-v8`                              |
| **oxlint**                          | Lint, con las reglas de hooks de React                                                        |

> las pruebas se implementan con **Vitest**

## Puesta en marcha

Requisitos: Node 22 (o 20.19 o superior) y el backend levantado (ver su README).

```bash
npm install
cp .env.example .env   # en Windows: copy .env.example .env
npm run dev            # http://localhost:5173
```

Variables de entorno (`.env`):

| Variable             | Descripción                                                                       |
| -------------------- | --------------------------------------------------------------------------------- |
| `VITE_API_URL`       | URL base de la API. Por defecto `http://localhost:8180/api` (el Gateway)          |
| `VITE_DEMO_PASSWORD` | Clave que rellenan los botones de acceso demo (solo credenciales de demostración) |

Otros comandos:

```bash
npm test                # pruebas unitarias con Vitest
npm run test:coverage   # pruebas + cobertura (reporte HTML en coverage/)
npm run build           # build de producción en dist/
npm run preview         # servir el build generado
npm run lint            # lint con oxlint
```

## Funcionalidades

**Tienda (cliente)**

- Portada con hero, sección Nosotros y blog con artículos completos y videos embebidos.
- Catálogo con filtros por texto, categoría y stock, y buscador con sugerencias.
- Categorías, ofertas, detalle de producto y carrito guardado en el backend.
- Checkout con retiro en tienda o despacho (Región de Coquimbo), mapa de cobertura y
  pago simulado con boleta.
- Registro e ingreso con validaciones (RUN módulo 11, dominios de correo, contraseña,
  región y comuna), autocompletar y mensajes de error bajo cada campo.
- Mi cuenta: perfil, historial de pedidos y cuenta corriente del contratista.
- Contacto con formulario validado y mapa de ubicación.

**Panel de administración**

- Administrador: CRUD de productos, categorías y usuarios; productos con stock
  crítico; órdenes con cambio de estado desde la boleta; reportes de ventas.
- Vendedor: solo lectura de productos y órdenes, y su perfil.

## Rutas de la aplicación

| Ruta                                    | Página                                                                       | Acceso                         |
| --------------------------------------- | ---------------------------------------------------------------------------- | ------------------------------ |
| `/`                                     | Portada (hero, Nosotros y blog)                                              | Público                        |
| `/productos`, `/productos/:codigo`      | Catálogo y detalle de producto                                               | Público                        |
| `/categorias`, `/categorias/:categoria` | Categorías                                                                   | Público                        |
| `/ofertas`                              | Productos en oferta                                                          | Público                        |
| `/blog/:slug`                           | Artículo del blog con video                                                  | Público                        |
| `/contacto`                             | Formulario y mapa                                                            | Público                        |
| `/ingreso`, `/registro`                 | Inicio de sesión y registro                                                  | Público                        |
| `/carrito`                              | Carrito de compras                                                           | Público (comprar exige sesión) |
| `/checkout`                             | Datos de entrega y pago                                                      | Con sesión                     |
| `/cuenta`                               | Perfil, pedidos y cuenta corriente                                           | Con sesión                     |
| `/admin/...`                            | Panel: productos, críticos, órdenes, reportes, categorías, usuarios y perfil | Administrador y Vendedor       |

## Roles y permisos

| Acción en el panel                              | Administrador | Vendedor | Cliente / Contratista |
| ----------------------------------------------- | :-----------: | :------: | :-------------------: |
| Ver productos y órdenes en el panel             |      ✅       |    ✅    |           —           |
| Crear, editar y eliminar productos y categorías |      ✅       |    —     |           —           |
| Gestionar usuarios                              |      ✅       |    —     |           —           |
| Cambiar el estado de una orden                  |      ✅       |    —     |           —           |
| Ver reportes de ventas                          |      ✅       |    —     |           —           |

El frontend oculta lo que cada rol no puede hacer, pero la regla la aplica el backend
con `@PreAuthorize`: una petición sin permiso responde **403**.

## Integración con el backend

Toda la comunicación pasa por el API Gateway (`/api`). La capa de datos tiene tres
niveles:

1. **`src/api/apiClient.js`**: instancia de Axios. El interceptor de petición agrega
   `Authorization: Bearer <accessToken>`. El interceptor de respuesta, ante un 401,
   pide tokens nuevos a `/auth/refresh`, guarda el refresh token rotado y repite la
   petición; si llegan varias peticiones a la vez, hace un solo refresh y las demás
   esperan en cola.
2. **`src/api/*Api.js`**: un archivo por recurso (productos, órdenes, usuarios,
   carrito, catálogo, pagos, auth) que traduce los datos del backend al formato de la
   interfaz.
3. **`src/hooks/`**: hooks con TanStack Query (`useProductos`, `useOrdenes`,
   `useCarrito`, `useUsuarios`, `useCatalogo`…). Las lecturas usan `useQuery` y las
   escrituras `useMutation`, que invalidan las consultas afectadas.

**Sesión y roles.** `AuthProvider` restaura la sesión al recargar la página
consultando `/auth/me` con el token guardado. `ProtectedRoute` exige sesión y
`AdminLayout` restringe el panel según el rol. La seguridad real está en el backend:
el frontend solo adapta la interfaz al rol.

## Estructura del proyecto

```
src/
├── App.jsx           # Router, proveedores y layout
├── main.jsx          # Bootstrap, theme.css, QueryClient y montaje de la app
├── theme.css         # Estilos del sitio (hoja de estilos externa)
├── api/              # Cliente Axios con interceptores y un archivo por recurso
├── components/       # Componentes presentacionales (Atomic Design)
│   ├── atoms/        #   Piezas mínimas (ImagenProducto, PrecioProducto…)
│   ├── molecules/    #   Combinaciones simples (CampoFormulario, TarjetaProducto…)
│   ├── organisms/    #   Secciones completas por dominio (admin, blog, carrito,
│   │                 #   catalogo, checkout, cuenta, registro, tienda)
│   ├── ProtectedRoute.jsx
│   └── ScrollManager.jsx
├── containers/       # Estado, hooks y lógica de cada vista
├── context/          # AuthProvider (sesión) y CartProvider (carrito)
├── data/             # Contenido estático: blog, regiones, comunas, cobertura
├── hooks/            # Hooks de datos con TanStack Query
├── pages/            # Páginas por ruta (delegan en un container)
├── test/             # Servidor falso para las pruebas
└── utils/            # Dinero, RUN, carrito, boleta, reportes, estados y validaciones/
```

**Atomic Design.** Los componentes se organizan en átomos, moléculas y organismos; las
páginas actúan como plantillas. Átomos y moléculas no leen datos ni usan contextos.

**Container/Presentational.** El container guarda el estado, usa los hooks y valida;
el componente presentacional recibe datos y funciones por props y solo dibuja la
interfaz. Por ejemplo: `pages/Carrito.jsx` → `CarritoContainer` → `VistaCarrito`.

**Alias de imports.** `@` apunta a `src/` (configurado en `vite.config.js` y
`jsconfig.json`).

## Pruebas

- Las pruebas cubren utilidades, validaciones, la capa de API, hooks, contextos,
  componentes, containers y páginas.
- **Servidor falso** (`src/test/servidorFalso.js`): reemplaza el adaptador de Axios y
  responde las mismas rutas y formatos que el backend, así se prueba el código real
  de la API sin levantar los servicios. También permite simular errores.
- **Mocks**: `vi.mock` y `vi.spyOn` para módulos y funciones del navegador
  (por ejemplo `react-leaflet`, `window.confirm` y `window.print`).
- El detalle de la cobertura está en el **Documento de cobertura de pruebas** del grupo.

## Datos y persistencia

Los datos viven en el backend: cada microservicio tiene su propia base PostgreSQL.

| Dato                                                  | Servicio que lo guarda |
| ----------------------------------------------------- | ---------------------- |
| Credenciales de acceso (hash BCrypt) y refresh tokens | `auth-service`         |
| Perfiles, direcciones y cuenta corriente              | `user-service`         |
| Productos, categorías, imágenes y stock               | `product-service`      |
| Órdenes, pagos y boletas                              | `order-service`        |
| Regiones, comunas y cobertura de despacho             | `catalog-service`      |
| Carrito de cada usuario                               | `cart-service`         |

En el navegador solo se guarda la sesión: el **access token** en `sessionStorage`
(dura 15 minutos y se borra al cerrar la pestaña) y el **refresh token** en
`localStorage` (dura 7 días y el backend lo rota en cada renovación). El contenido
editorial del blog y los datos de cobertura del mapa están en `src/data/`.

## Cuentas de demostración

Las cuentas usan la clave `demo123` (si el backend no define otras en su `.env`).

| Perfil        | Correo                      | Alcance                                          |
| ------------- | --------------------------- | ------------------------------------------------ |
| Administrador | `admin@duoc.cl`             | Todo el panel de administración                  |
| Vendedor      | `vendedor@profesor.duoc.cl` | Productos y órdenes en solo lectura, y su perfil |
| Cliente       | `cliente@gmail.com`         | Compras, carrito y su cuenta                     |
| Contratista   | `contratista@gmail.com`     | Compras y cuenta corriente                       |

## Evolución del proyecto

| Etapa                        | Contenido                                                                                                                     |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Evaluación Parcial 1         | Sitio en HTML5, CSS externo y JavaScript con validaciones                                                                     |
| Evaluación Parcial 2         | Migración a React con Bootstrap, Atomic Design, Container/Presentational y pruebas con Vitest                                 |
| Evaluación Parcial 3         | Integración con el backend de microservicios: API REST, JWT, roles y TanStack Query                                           |
| Evaluación Final Transversal | Video embebido, autocompletar y sugerencias en formularios, accesibilidad de errores, despliegue en AWS y documentación final |

## Calidad

- `npm test`: pruebas unitarias con **Vitest** y **Testing Library** sobre utilidades,
  servicios de API, hooks, contextos, componentes, containers y páginas.
- `npm run test:coverage`: cobertura con `@vitest/coverage-v8` y reporte HTML navegable.
- `npm run lint`: oxlint sin errores.
- `npm run build`: build de producción sin errores.
- Cada cambio se integra a `main` mediante Pull Request.

## Despliegue

En producción el build (`npm run build`) se sirve con **nginx** en una instancia
**AWS EC2**. nginx entrega los archivos de `dist/` y reenvía las rutas `/api` al API
Gateway, por lo que frontend y backend comparten el mismo origen.

---

**Integrantes (Grupo 6): Alejandro Maturana · Braulio Gómez**
