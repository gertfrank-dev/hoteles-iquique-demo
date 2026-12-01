# Demos de hoteles para Iquique — Bymax

Demo en vivo: https://hoteles-iquique-demo.vercel.app

Sitio estático (HTML, CSS y JS sin framework) con cuatro estilos de hotel que comparten las mismas funciones de demostración:

- Portada con buscador de disponibilidad, habitaciones, servicios, experiencias, eventos y mapa.
- Reserva en 3 pasos con extras (traslado, estacionamiento, late check-out).
- Login de huésped con "Mis reservas" y login de administrador.
- Panel admin: resumen (ocupación, llegadas, ingresos, canales), reservas, calendario, edición de precios y visibilidad de habitaciones, y mensajes del formulario de contacto.
- Español e inglés.

Todo funciona con datos falsos guardados en el navegador (localStorage). No hay servidor ni cobros reales.

## Rutas

| Ruta | Qué muestra |
|---|---|
| `/` | Vitrina con los cuatro estilos |
| `/salitrero` | Casona Baquedano Hotel (estilo salitrero) |
| `/sostenible` | Hotel Brisa Pampa (estilo sostenible) |
| `/vip` | Cavancha Grand Hotel & Spa (estilo VIP) |
| `/andino` | Tambo Tarapacá, Pica (estilo andino) |
| `/salitrero?showroom` | Lo mismo, con el botón flotante para cambiar de estilo en una reunión |

Cuentas de prueba: `huesped@demo.cl` / `demo1234` y `admin@demo.cl` / `demo1234` (también se muestran en la pantalla de login).

## Re-marcar para un cliente

Todo está en `js/config.js`:

1. Copia un tema dentro de `TEMAS` y cámbiale `id`, `nombre`, `monograma`, `colores` y `fuentes`.
2. Cambia `habitaciones` (precios, unidades, fotos), `servicios`, `experiencias`, `eventos` y `contacto`.
3. Agrega las fotos del cliente en `FOTOS` o reemplaza `IMG()` para usar archivos propios en `/img`.
4. Copia `index.html` como `<id-del-tema>.html` para que exista la ruta `/<id-del-tema>`.

## Fotos

Fotos libres de Wikimedia Commons, acreditadas en `#creditos` dentro de cada demo. Las fotos de habitaciones son referenciales; en una versión para cliente se reemplazan por las reales.

## Desplegar

Es un sitio estático: subir la carpeta a Vercel sin comando de build.
