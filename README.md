# Vitrina - Catálogo de productos

**Estudiante:** Radhika Dasi Munera Hernández  
**Curso:** JavaScript Avanzado y Frameworks Frontend  
**Actividad:** Semana 3 - Desarrollo de interfaz funcional

## Descripción

Vitrina es una aplicación web para consultar un catálogo de productos. Permite buscar por nombre, filtrar por categoría, ordenar por precio o nombre y consultar los detalles de cada producto. También se pueden guardar productos en una lista de favoritos. Es un catálogo de práctica, no una tienda que procesa compras.

## Tecnologías y API

- React 18 con componentes funcionales.
- Vite como herramienta de desarrollo.
- React Router para la navegación.
- CSS para el diseño adaptable a diferentes tamaños de pantalla.
- `fetch` para consumir la API DummyJSON.

URL base: `https://dummyjson.com`  
Endpoint: `https://dummyjson.com/products?limit=0`

Se muestran los datos que devuelve la API: nombre, categoría, descripción, precio, inventario, imagen y valoración. Los precios se presentan en dólares estadounidenses. Los nombres y las descripciones de los productos conservan el idioma de los datos originales.

## Instalación y ejecución

Requisitos: Node.js 20.19 o superior (se recomienda Node.js 22.12 o superior), npm y conexión a Internet.

1. Descomprimir el archivo ZIP.
2. Abrir la carpeta del proyecto en Visual Studio Code o en una terminal.
3. Instalar las dependencias:

   ```bash
   npm install
   ```

4. Iniciar el servidor de desarrollo:

   ```bash
   npm run dev
   ```

5. Abrir la dirección que aparece en la terminal, normalmente `http://localhost:5173`.

### Apertura rápida en Windows

También se puede abrir `index.html` con doble clic. En este modo se carga una copia generada de los mismos componentes React y las bibliotecas desde CDN (jsDelivr o unpkg), por lo que necesita Internet. Si el navegador bloquea alguna biblioteca, aparece un mensaje con la opción de reintentar. Para una ejecución local más estable, abrir `INICIAR_VITRINA.bat`; este instala las dependencias si faltan y abre el servidor Vite. Mantener abierta la ventana de comandos durante el uso.

El desarrollo normal utiliza Vite y los archivos de `src/`. Si se modifica el código, actualizar la copia de apertura directa con `npm run direct` después de instalar las dependencias. Esta copia está en `public/direct-app.js`. No es necesario modificarla manualmente.

Para generar una compilación de producción y revisarla localmente:

```bash
npm run build
npm run preview
```

## Organización del proyecto

```text
src/
  main.jsx             Entrada de React y configuración de rutas
  App.jsx              Estado de favoritos y rutas principales
  styles.css           Estilos de toda la aplicación
  components/          Navegación, filtros, tarjetas, cuadrícula y mensajes
  pages/               Catálogo, favoritos y detalle de producto
  hooks/useProducts.js Carga de datos y estados de la consulta
  services/products.js Petición a DummyJSON
  utils/catalog.js     Búsqueda, filtros, orden y formato de precios
public/                Icono de la aplicación
tests/                 Pruebas de lógica y servicio
```

## Navegación

| Ruta | Función |
| --- | --- |
| `/#/` | Catálogo, búsqueda, filtro y orden de productos |
| `/#/producto/:id` | Detalle de un producto específico |
| `/#/favoritos` | Productos guardados |

Se utiliza `HashRouter` para que las rutas puedan funcionar en servidores estáticos sin configurar redirecciones especiales. Si un producto o una ruta no existe, se muestra un mensaje con una opción para volver al catálogo.

## Componentes y estado

`Navbar` se utiliza en todas las pantallas. `ProductGrid` genera una lista de componentes `ProductCard`, tanto en el catálogo como en favoritos. `ProductImage` muestra un mensaje alternativo si la imagen no está disponible. `Filters` recibe los filtros y las funciones de actualización mediante propiedades. `Status` se reutiliza para mensajes de carga, error y resultados vacíos.

El hook `useProducts` usa `useState` para los productos, la carga, el error y el intento de consulta. `useEffect` llama al servicio cuando se monta la aplicación o se solicita reintentar. La consulta se cancela si el componente se desmonta para evitar actualizaciones innecesarias.

En `Catalog` los filtros y la cantidad visible se guardan con `useState`. Los resultados se calculan a partir del arreglo original, por lo que cambiar los filtros no necesita realizar otra petición a la API. Se muestran 12 productos inicialmente y se pueden cargar más con un botón.

`App` guarda los identificadores favoritos y los comparte con las pantallas mediante propiedades. Un efecto sincroniza la selección con `localStorage` para que se conserve al recargar el navegador. Si el almacenamiento no está disponible, la aplicación permite guardar favoritos mientras permanezca abierta.

## Decisiones técnicas

Se separa la petición HTTP de los componentes visuales para facilitar el mantenimiento. Las funciones de búsqueda y ordenamiento están en un módulo aparte para poder probarlas sin abrir el navegador. El estado de favoritos se mantiene en el componente principal porque se necesita en más de una vista; los filtros se mantienen en la pantalla del catálogo porque solo se utilizan allí. No hace falta agregar una biblioteca de estado global para este alcance.

El diseño usa una cuadrícula de CSS que cambia de cuatro a tres, dos o una columna según el ancho de la pantalla. Los controles tienen etiquetas, los botones de favoritos indican su estado y las imágenes tienen texto alternativo. Los colores y el espacio entre elementos ayudan a distinguir las acciones del contenido.

## Manejo de datos y errores

- Mientras se consulta la API, se muestra un mensaje de carga.
- Si la petición falla, se muestra un error y un botón para reintentar.
- Si la API devuelve una lista vacía, se informa que el catálogo está vacío.
- Si la búsqueda no encuentra coincidencias, se pueden limpiar los filtros.
- Las imágenes que no cargan muestran un mensaje alternativo.

## Pruebas

Las pruebas de lógica y servicio se ejecutan con:

```bash
npm test
```

Estas pruebas utilizan datos de ejemplo y respuestas HTTP simuladas, por lo que no necesitan conectarse a DummyJSON. Comprueban búsqueda, filtrado combinado, ordenamiento, resultados vacíos, categorías, precios y respuestas válidas o erróneas del servicio.

Para verificar la interfaz en el navegador después de instalar las dependencias:

1. Abrir el catálogo y comprobar que se muestran productos reales.
2. Buscar un nombre, cambiar la categoría y ordenar por menor precio.
3. Buscar un término que no exista y limpiar los filtros.
4. Abrir un detalle, guardar el producto, ir a favoritos y recargar la página.
5. Quitar un producto de favoritos y comprobar que la lista cambia.
6. Probar la vista móvil con las herramientas del navegador.
7. Desactivar la conexión, recargar, verificar el mensaje de error y volver a conectar para reintentar.

## Fuente de los datos

DummyJSON: https://dummyjson.com/docs/products
