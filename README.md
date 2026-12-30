# Eclipsor — tienda demo

Proyecto estático responsive en HTML, CSS y JavaScript. Incluye filtros, búsqueda, selectores de talla/color, carrito lateral persistente con `localStorage` y pedidos por WhatsApp.

## Probar localmente
1. Descomprime la carpeta.
2. Abre `index.html` en un navegador. Para una experiencia más consistente, sirve la carpeta con cualquier servidor estático (por ejemplo, VS Code Live Server).

## Antes de publicar — importante
Edita `script.js`, en el objeto `STORE`:
- `whatsapp`: reemplaza `573008152266` por tu número real en formato internacional, solo números.
- `instagram`: agrega el enlace real de Eclipsor.

También revisa el catálogo de ejemplo en el arreglo `products`: nombres, precios, fotos, tallas y colores son demostrativos y deben sustituirse por tu inventario real. El precio del combo y los horarios/políticas del footer también son textos de muestra que debes confirmar. No se configura pasarela de pago: el cierre del pedido se hace por WhatsApp.

## Estructura
- `index.html` — estructura y secciones.
- `styles.css` — estilos responsive.
- `script.js` — catálogo, filtros, carrito y WhatsApp.
- `assets/logo-eclipsor.png` — logo suministrado.


## Catálogo actualizado
Se cargaron 7 fotografías reales de conjuntos deportivos. Todos tienen precio de $299.000 COP. Las tallas de muestra configuradas son S, M, L, XL y XXL; confirma y ajusta la disponibilidad real antes de publicar.


**Importante:** los tenis que aparecen en las fotografías son únicamente decorativos y no están incluidos. Cada producto de $299.000 COP incluye solamente el conjunto (chaqueta y pantalón). Esta aclaración aparece en las tarjetas y en el mensaje de compra por WhatsApp.
