// importScripts('https://cdn.jsdelivr.net/npm/pouchdb@8.0.1/dist/pouchdb.min.js');
importScripts('https://cdn.jsdelivr.net/npm/pouchdb@9.0.0/dist/pouchdb.min.js');
importScripts('js/sw-bd.js');
importScripts('/js/sw-utils.js');
// importScripts('firebase-messaging-sw.js')


// Crear las variables de cache
const CACHE_DYNAMIC = 'dynamic-v1' // Para los archivos que se van a descargar
const CACHE_STATIC = 'static-v1' // App shell
const CACHE_INMUTABLE = 'inmutable-v1' // CDN de terceros. LIBRERIAS


self.addEventListener('install', event => {

    // console.log('CREANDO APP SHELL')
    const cachePromise = caches.open(CACHE_STATIC).then( function (cache) {
        return cache.addAll([
            '/',
            '/index.html',
            '/assets/index-001.js',
            '/assets/index-CLO-qsEg.css',
            '/sw.js',
            '/js/sw-utils.js',
            '/js/sw-bd.js',
            '/js/app.js',
            'vite.svg'
        ])
    })

    const cacheInmutable = caches.open(CACHE_INMUTABLE).then( cache => {

        return cache.addAll([
            'https://cdn.jsdelivr.net/npm/pouchdb@9.0.0/dist/pouchdb.min.js',
            'https://cdn.jsdelivr.net/npm/pouchdb@7.0.0/dist/pouchdb.min.js',
            'https://www.gstatic.com/firebasejs/11.0.1/firebase-app-compat.js',
            'https://www.gstatic.com/firebasejs/11.0.1/firebase-messaging-compat.js'
        ])

    })


    event.waitUntil(Promise.all([cachePromise, cacheInmutable]));

})



//Funcion para eliminar cache anterior
self.addEventListener('activate', event => {
    const respuesta = caches.keys()
        .then( keys => {
            keys.forEach( key => {

                if (key !== CACHE_STATIC && key.includes('static')) {
                    return caches.delete(key)
                }
            })
        })
        event.waitUntil(respuesta);
})



//Estrategia de cache
self.addEventListener('fetch', event => {
    let respuesta;
    //Verificar si la peticion esta en el cache
    if (event.request.url.includes('https://ana-final-one.vercel.app/api/projects/task')) {
        // Manejar tareas
        respuesta = manejoApiTareas(CACHE_DYNAMIC, event.request);
    } else if (event.request.url.includes('https://ana-final-one.vercel.app/api/projects')) {
        // Manejar equipos
        respuesta = manejoApiEquipos(CACHE_DYNAMIC, event.request);
    } else {
        respuesta = caches.match(event.request).then( res => {
            if (res) {
                actualizarCacheEstatico(CACHE_STATIC, event.request, CACHE_INMUTABLE);
                return res;
            } else {
                return fetch(event.request).then(newRes => {
                    return actualizarCacheDinamico(CACHE_DYNAMIC, event.request, newRes);
                });
            }
        });
    }
    event.respondWith(respuesta)
})


// Tareas asincrónicas (sincronización)
self.addEventListener('sync', event => {
    if (event.tag === 'nueva-tarea') {
        const respuesta = postearTareas();
        event.waitUntil(respuesta);
    }
    if (event.tag === 'nuevo-equipo') {
        const respuesta = postearEquipos();
        event.waitUntil(respuesta);
    }
});

