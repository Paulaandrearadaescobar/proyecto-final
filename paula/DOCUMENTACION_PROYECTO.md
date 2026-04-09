# Documentacion Completa del Proyecto Nexus Kickz

## 1. Resumen ejecutivo
Nexus Kickz es una aplicacion web front-end (SPA) para una tienda de sneakers. Simula un e-commerce completo del lado cliente con navegacion por secciones, filtros avanzados, detalle de producto, carrito, checkout simulado, cuenta de usuario, buscador y paginas informativas.

Este documento sirve para:
- Entender la funcionalidad de punta a punta.
- Entender la estructura tecnica del proyecto.
- Repasar el codigo y poder responder preguntas tecnicas/funcionales.

## 2. Objetivo funcional
Permitir que una persona:
1. Explore productos por categorias y marcas.
2. Filtre y ordene el catalogo.
3. Revise detalle y variantes (color/talla).
4. Agregue productos al carrito y simule compra.
5. Consulte informacion de cuenta, pedidos y seguimiento.
6. Use buscador por nombre o SKU.

## 3. Alcance del sistema
Incluye:
- Home con banners, categorias, destacados y reseñas.
- Catalogo con filtros + ordenamiento + paginacion.
- Ficha de producto.
- Carrito y checkout simulado.
- Cuenta de usuario (pedidos/tracking/direcciones/perfil).
- Wishlist.
- Secciones de informacion (Sobre Nosotros, Contacto, FAQ, Devoluciones).

No incluye (por ahora):
- Backend real.
- Autenticacion real.
- Base de datos.
- Pasarela de pago real.

## 4. Stack tecnico
- HTML5
- CSS3
- JavaScript vanilla
- Tailwind CSS via CDN
- Font Awesome via CDN
- Google Fonts (Plus Jakarta Sans)

## 5. Estructura del proyecto

```text
paula/
├─ index.html
├─ DOCUMENTACION_PROYECTO.md
├─ css/
│  └─ styles.css
├─ javascript/
│  └─ app.js
└─ html/
   ├─ index.html
   ├─ home.html
   ├─ catalogo.html
   ├─ producto.html
   ├─ carrito.html
   ├─ cuenta.html
   ├─ sobre-nosotros.html
   ├─ contacto.html
   ├─ preguntas-frecuentes.html
   └─ politicas-de-devolucion.html
```

### 5.1 Papel de cada carpeta
- html/: vistas/entradas del modulo publico.
- css/: estilos visuales globales y componentes UI.
- javascript/: logica de datos, estado y render dinamico.

### 5.2 Entradas importantes
- index.html (raiz): redirecciona a html/index.html.
- html/index.html: app principal (SPA real).

## 6. Arquitectura general
La app usa arquitectura SPA por secciones:
- Cada modulo es un section con clase section-view.
- showSection(id) activa/oculta secciones.
- El estado se maneja en memoria (variables globales en app.js).
- El HTML dinamico de listas/tarjetas se genera con template strings e innerHTML.

## 7. Modelo de datos
En javascript/app.js se definen:
- products: arreglo de productos (catalogo).
- cart: carrito de compras.
- wishlist: favoritos.
- orders: historial simulado.
- addresses: direcciones del usuario.
- faqs, testimonials: datos de contenido.

## 8. Estado global
Variables relevantes:
- filterCat, filterBrandVal, filterPriceMax, filterSizeVal, filterColorVal.
- currentDetailId, shareId.
- currentCatalogPage.
- catalogPageSize = 12.

Nota: el estado no persiste tras recargar (no hay LocalStorage aun).

## 9. Modulos funcionales

## 9.1 Home
- Hero principal.
- Banners promocionales.
- Categorias de marca con iconos.
- Destacados.
- Bloque comunidad/reseñas.

Funciones relacionadas:
- showSection(...)
- filterBy(...)
- init() para render inicial.

## 9.2 Catalogo
Incluye:
- Grid de productos.
- Filtros por categoria, marca, precio, talla y color.
- Ordenamiento.
- Tags de filtros activos.
- Paginacion (12 por pagina).

Funciones clave:
- applyFilters(resetPage = true)
- renderGrid(data)
- renderCatalogPagination(total, totalPages, start, end)
- goToCatalogPage(page)
- resetFilters()
- renderActiveTags()

## 9.3 Ficha de producto
Incluye:
- Galeria de imagenes.
- Info tecnica y descripcion.
- Variantes (color/talla).
- Cantidad.
- Relacionados.

Funciones:
- goDetail(id)
- switchImg(...)
- selectColor(...)
- selectSize(...)
- changeQty(...)

## 9.4 Carrito y checkout
Carrito:
- Agregar, eliminar, modificar cantidad, vaciar.
- Total y drawer lateral.

Checkout:
- Resumen de orden.
- Simulacion de confirmacion.

Funciones:
- addToCart(...), addToCartDirect(...)
- changeCartQty(...), removeCart(...), clearCart()
- updateCart(), updateCheckout(), processOrder()

## 9.5 Cuenta
Tabs:
- Pedidos.
- Seguimiento.
- Direcciones.
- Perfil.

Funciones:
- showAccountTab(tab)
- renderOrders()
- simulateTracking()
- renderAddresses(), saveAddress(), deleteAddress()

## 9.6 Wishlist
Funciones:
- toggleWish(...)
- toggleWishFromDetail()
- renderWishlist()
- clearWishlist()

## 9.7 Busqueda
- Input desktop con sugerencias.
- Overlay para busqueda amplia.
- Match por nombre o SKU.

Funciones:
- handleSearch(), showNavSuggestions()
- handleOverlaySearch(), showSearchSuggestions()

## 9.8 Informacion
Pestanias:
- Sobre Nosotros
- Contacto
- FAQ
- Devoluciones

Funciones:
- showInfoTab(tab)
- renderFAQ()
- toggleFaq(el)

## 10. Paginacion del catalogo (nuevo)
Regla implementada:
- Se muestran 12 productos por pagina.

Comportamiento:
1. applyFilters() calcula el resultado filtrado total.
2. Calcula totalPages = ceil(total/catalogPageSize).
3. Selecciona el slice de la pagina actual:
   - start = (currentCatalogPage - 1) * catalogPageSize
   - end = start + catalogPageSize
4. renderGrid() pinta solo los elementos de esa pagina.
5. renderCatalogPagination() dibuja:
   - Info de pagina (ej: pagina 2 de 7)
   - Botones numericos
   - Boton anterior/siguiente
6. goToCatalogPage(page) cambia pagina y vuelve a aplicar filtros sin resetear.

Reset de pagina:
- Cuando cambian filtros u orden, applyFilters() resetea a pagina 1.

## 11. Explicacion del codigo por bloques

## 11.1 Bloque DATA
Define constantes base:
- Marcas, colores, tallas.
- Metadatos visuales de marca.
- Datos sinteticos de productos.

Importante:
- products se genera con Array.from para crear un catalogo amplio y variado.

## 11.2 Bloque STATE
Guarda estado actual de la app:
- Carrito, wishlist, filtros, pagina actual del catalogo.

Importante:
- Este estado vive en memoria JS; no hay persistencia al cerrar pestaña.

## 11.3 Navegacion
showSection(id):
- Quita .active de todas las secciones.
- Activa la seccion objetivo.
- Ejecuta renders auxiliares segun modulo (checkout/wishlist/account).
- Sincroniza hash URL.

## 11.4 Filtros y ordenamiento
applyFilters(resetPage):
- Aplica cada condicion de filtrado.
- Aplica sort seleccionado.
- Gestiona paginacion final del resultado.
- Actualiza contador de resultados.

renderActiveTags():
- Muestra chips de filtros activos.
- Permite limpiar filtro puntual desde la UI.

## 11.5 Render de catalogo
renderGrid(data):
- Recibe solo data de la pagina actual.
- Construye tarjetas con:
  - imagen
  - marca/SKU
  - precio
  - boton favorito
  - boton compartir

## 11.6 Paginacion
renderCatalogPagination(...):
- Genera HTML de controles de pagina.
- Activa/desactiva anterior/siguiente.
- Marca pagina actual.

goToCatalogPage(page):
- Cambia currentCatalogPage.
- Recalcula y rerenderiza grid.

## 11.7 Ficha producto
goDetail(id):
- Busca producto.
- Pinta datos detallados.
- Configura stock, variantes y relacionados.

## 11.8 Carrito
updateCart():
- Recalcula contador y total.
- Renderiza items del carrito.
- Muestra estado vacio si aplica.

## 11.9 Cuenta e info
Funciones de render por tab mantienen cada seccion desacoplada y facil de mantener.

## 12. Sistema visual y diseño
Lenguaje visual:
- Dark premium + glassmorphism.
- Cards redondeadas y sombras suaves.
- Iconografia profesional con Font Awesome.

Componentes importantes:
- .glass
- .filter-chip
- .pager-btn (nuevo para paginacion)
- modales, toasts, drawer, timeline tracking

## 13. Responsividad
Se apoya en breakpoints Tailwind:
- sm, md, lg, xl

Comportamientos:
- Navbar y buscador adaptables.
- Grids que cambian columnas segun ancho.
- Controles de paginacion adaptados para mobile/desktop.

## 14. Navegacion por hash
handleInitialRoute() permite abrir secciones con URL tipo:
- #home
- #catalogo
- #carrito
- #cuenta
- #contacto
- #preguntas-frecuentes

Esto habilita accesos directos desde paginas html auxiliares.

## 15. Flujo de usuario (end-to-end)
1. Home.
2. Catalogo con filtros.
3. Cambio de pagina en catalogo (12 por pagina).
4. Ficha de producto.
5. Agregar al carrito.
6. Checkout.
7. Revisar cuenta y seguimiento.
8. Consultar FAQ/Devoluciones.

## 16. Limitaciones actuales
- Datos mock en frontend.
- Sin backend.
- Sin autenticacion real.
- Sin persistencia local/remota.

## 17. Recomendaciones para siguiente iteracion
- Persistir carrito/favoritos en LocalStorage.
- API real para productos/stock.
- Backend de pedidos y usuarios.
- Testing unitario en filtros/paginacion/carrito.
- Mejoras de accesibilidad (aria-label, teclado).

## 18. Preguntas tipicas y respuestas cortas
Pregunta: Como filtra el catalogo?
Respuesta: Con applyFilters(), que aplica condiciones por categoria, marca, precio, talla y color, luego ordena y pagina resultados.

Pregunta: Donde se define cuántos productos se ven por pagina?
Respuesta: En javascript/app.js, variable catalogPageSize = 12.

Pregunta: Como se cambia la pagina actual?
Respuesta: Con goToCatalogPage(page), que actualiza currentCatalogPage y relanza applyFilters(false).

Pregunta: Es SPA o multipagina?
Respuesta: SPA principal en html/index.html; las demas paginas html son accesos que redirigen por hash.

Pregunta: Donde se modifica el look del paginador?
Respuesta: En css/styles.css con clase .pager-btn.

## 19. Guia de ejecucion local
1. Abrir carpeta del proyecto en VS Code.
2. Ejecutar con Live Server sobre html/index.html (o abrir index.html raiz).
3. Probar catalogo, filtros y paginacion.

## 20. Checklist de QA rapido
- El catalogo muestra maximo 12 cards por pagina.
- Se ven botones de paginacion y funcionan.
- Al cambiar filtro, vuelve a pagina 1.
- Al quitar filtros, recalcula paginas.
- Carrito sigue funcionando correctamente.
- Busqueda y detalle siguen operativos.

---
Documento actualizado con explicacion funcional y tecnica del codigo, incluyendo paginacion del catalogo (12 por pagina).
