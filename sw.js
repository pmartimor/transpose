// =====================================================================
//  USO SIN CONEXIÓN
// ---------------------------------------------------------------------
//  El navegador ejecuta este archivo aparte de la página. Guarda una copia
//  de la aplicación y la entrega cuando no hay Internet.
//
//  Con conexión se usa siempre la versión de la web, y de paso se renueva la
//  copia: al publicar cambios no hay que tocar nada aquí.
//  Las canciones no pasan por aquí: se leen directamente del aparato.
// =====================================================================
const COPIA = 'transpose';
const ESPERA_MS = 4000; // con mala cobertura, no esperar más que esto

// Primera visita: guardar la página principal
self.addEventListener('install', (evento) => {
    evento.waitUntil(
        caches.open(COPIA)
            .then(copia => copia.add('./'))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (evento) => {
    evento.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (evento) => {
    // Solo interesa la página en sí (todo lo demás va dentro de ella)
    if (evento.request.mode !== 'navigate') return;
    evento.respondWith(abrirPagina(evento));
});

async function abrirPagina(evento) {
    const copia = await caches.open(COPIA);

    const desdeInternet = fetch(evento.request).then(async (respuesta) => {
        if (respuesta.ok) await copia.put('./', respuesta.clone());
        return respuesta;
    });
    // Si la web tarda, se enseña la copia, pero la descarga sigue por detrás
    evento.waitUntil(desdeInternet.catch(() => { }));

    const demasiadoLento = new Promise((_, rechazar) => setTimeout(rechazar, ESPERA_MS));
    try {
        return await Promise.race([desdeInternet, demasiadoLento]);
    } catch (e) {
        // Sin conexión o muy lenta: la copia guardada; si no hay, seguir esperando
        return (await copia.match('./')) || desdeInternet;
    }
}
