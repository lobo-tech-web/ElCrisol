# El Crisol

Landing de panadería y confitería con React + Vite, Material UI y React Router. Creada directamente en esta carpeta, con las mismas dependencias y rangos de versiones del `FoodOrderApp-client` local.

## Desarrollo

Requiere Node.js 24 y npm.

```sh
npm install
npm run dev
```

Abrí la dirección local que indique Vite.

```sh
npm run build
npm run preview
npm run lint
```

## Estructura

- `src/pages/Home.jsx`: presentación, destacados, tradición y contacto.
- `src/pages/Products.jsx`: catálogo informativo con filtros.
- `src/components`: navegación adaptable, galería con detalle y pie.
- `src/data/bakery.js`: datos de contacto y catálogo.
- `src/styles.css`: colores, tipografía y estilos adaptables.
- `public/images`: fotografías y referencias originales compartidas, copiadas con nombres descriptivos. Se omitieron duplicados.

Rutas: `/` y `/productos`. Al alojar el sitio, configurar el servidor para devolver `index.html` para las rutas de React Router.

La dirección, el año de inicio y los teléfonos se tomaron de las piezas compartidas. El enlace de ubicación abre una búsqueda en Maps. Horarios, precios, stock y redes sociales quedan pendientes de confirmación. Los nombres de productos y textos de presentación pueden editarse en el archivo de datos; la landing no gestiona pedidos ni pagos.

Se conservaron todas las dependencias del cliente de FoodOrderApp a pedido, aunque varias no se utilizan en esta primera versión. No se copiaron configuraciones privadas, variables de entorno ni lógica de negocio del otro proyecto.
