# Transpositor de acordes

Aplicación web para subir o bajar de tono los acordes de una canción, pensada para adaptarla sobre la marcha a las voces de un coro. Funciona en móvil, tablet y ordenador.

**Abrir la aplicación:** https://pmartimor.github.io/transpose/

## Qué hace

- Sube y baja los acordes de medio en medio tono, incluidos los que llevan bajo (`C/G`).
- Cambia entre cifrado moderno (`C`, `Am`) y tradicional (`DO`, `la`).
- Mantiene cada acorde sobre su sílaba. Si no cabe, avisa y ofrece corregir el espaciado.
- Muestra la canción ajustada a la pantalla, con letra ampliable.
- Permite editar, guardar e imprimir.
- Guarda un cancionero en el propio aparato, con buscador.
- Reúne todo el cancionero en un solo archivo para pasarlo a otro aparato.
- Prepara listas de cantos ordenadas, cada uno en su tono, y pasa de uno a otro con un botón.
- Comparte la lista con un enlace, por ejemplo por WhatsApp.
- Funciona sin conexión después de la primera visita.

## Privacidad

Las canciones se leen y se guardan en el propio aparato. No se envían a ningún sitio.

El enlace de una lista contiene solo su nombre, los títulos y los tonos, nunca la letra. El archivo del cancionero sí contiene las letras: conviene enviarlo solo a quien corresponda. Quien recibe una lista necesita tener las canciones en su aparato, con los mismos nombres de archivo.

Este repositorio no incluye canciones, porque pueden tener derechos de autor.

## Formato de las canciones

Archivos de texto (`.txt`) con una línea de acordes y, debajo, su línea de letra. El título es el nombre del archivo. Hay una muestra en [ejemplo.txt](ejemplo.txt).

```
G              Em
Hoy cantamos juntos
     C       D
esta melodía
```

En cifrado tradicional, las minúsculas indican acordes menores: `la` equivale a `Am`.

## Archivos

| Archivo | Contenido |
|---|---|
| `index.html` | La aplicación completa: HTML, estilos y JavaScript, sin librerías externas |
| `sw.js` | Copia local para usarla sin conexión |
| `ejemplo.txt` | Canción de muestra |

El registro de cambios está al principio del código, en `index.html`.

(c) Pmartimor
