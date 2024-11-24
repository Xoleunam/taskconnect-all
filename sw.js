importScripts('https://cdn.jsdelivr.net/npm/pouchdb@9.0.0/dist/pouchdb.min.js');
importScripts('sw/sw-bd.js');
importScripts('sw/sw-utils.js');
//creacion del appshell el cascaron del proyecto evita que se caiga y se vea el dinosaurio
const cacheStatic = 'static-v1'; //appshell aplicacion de recursos que la app necesita para funcionar
const cacheDynamic = 'dynamic-v1';//recursos que cambian con el tiempo
const cacheInmutable = 'inmutable-v1';//recursos que no cambian con el tiempo


/*
const limpiarcache = (cacheName, numberitem) => {
    caches.open(cacheName)
    .then(cache => {
        cache.keys()
        .then(keys => {
            if (keys.length > numberitem) {
                cache.delete(keys[0])
                .then(limpiarcache(cacheName,numberitem))
            }
        })
    })
    
}
*/


self.addEventListener('install', event => {


    

    const cacheEstatico = caches.open(cacheStatic)
    .then(cache => {
        return cache.addAll([
            '/',
            'index.html',
            '/src/assets/image-not-found.png',
            '/src/assets/gatomeme.jpg',
            '/src/pages/offline.html',
            '/sw.js',
            '/sw/sw-utils.js',
            '/sw/sw-bd.js',
            '/sw/app.js'



        ])
    })
   




    const cacheInmutable2 = caches.open(cacheInmutable)
    .then(cache => {
        return cache.addAll([
            //'https://cdn.jsdelivr.net/npm/pouchdb@9.0.0/dist/pouchdb.min.js',
            //"https://www.gstatic.com/firebasejs/11.0.1/firebase-app-compat.js",
            //"https://www.gstatic.com/firebasejs/11.0.1/firebase-messaging-compat.js"
            'https://cdn.jsdelivr.net/npm/pouchdb@9.0.0/dist/pouchdb.min.js',
            'https://cdn.jsdelivr.net/npm/pouchdb@7.0.0/dist/pouchdb.min.js',
            'https://www.gstatic.com/firebasejs/11.0.1/firebase-app-compat.js',
            'https://www.gstatic.com/firebasejs/11.0.1/firebase-messaging-compat.js'
        ])
    })
    event.waitUntil(Promise.all([cacheEstatico,cacheInmutable2]))
})


self.addEventListener('activate', event => {
    const respuesta = caches.keys()
        .then(keys => {
            keys.forEach(key => {
                if (key !== cacheStatic && key.includes('static')) {
                    return caches.delete(key);
                }
            })
        })
    event.waitUntil(respuesta);
})

//estrategias de cache

//1.- cache only

/*
self.addEventListener('fetch', event => {
    //Cache only todo lo que es servido desde el cache
    event.respondWith(caches.match(event.request))
})
*/

//2.- cache networkFallback
//sirve para guardar los elementos de la red y en caso de encotrarlos los guarda en el cache 
//siempre trata de usar los datos de cache en vez de usar principalmente los de red
//obviamente primero tiene que obtener los datos de la red para guardarlos en el cache
/*
self.addEventListener('fetch', event => {
    
    const respuesta = caches.match(event.request)
    .then(response => {
        //Lo que existe en un cache lo retorna
        if(response) return response
        //si no existe en cache lo busca en la red
        return fetch(event.request).then(
            newResponse => {
                caches.open(cacheStatic)
                .then(cache => {
                    cache.put(event.request, newResponse)
                })
                return newResponse.clone()
             }
        )

    })
    event.respondWith(respuesta)
})


*/





//3.- cache dynamic

/*
self.addEventListener('fetch', event => {
    
    const respuesta = caches.match(event.request)
    .then(response => {
        //Lo que existe en un cache lo retorna
        if(response) return response
        //si no existe en cache lo busca en la red
        return fetch(event.request).then(
            newResponse => {
                caches.open(cacheDynamic)
                .then(cache => {
                    cache.put(event.request, newResponse)
                    limpiarcache(cacheDynamic,5)
                })
                return newResponse.clone()
             }
        )

    })
    event.respondWith(respuesta)
})

*/



//4.- Network with cache fallback
//sirve para guardar los elementos de la red y en caso de encotrarlos los guarda en el cache 
//siempre trata de obtener los datos de red en vez de usar principalmente los de cache
//si de plano no lo logra usa lo que hay en cache
/*
self.addEventListener('fetch', event => {
    
    const respuesta = fetch(event.request)
    .then(res => {
        caches.open(cacheDynamic)
        .then(cache => {
            cache.put(event.request, res)
            limpiarcache(cacheDynamic,5)
        })
        return res.clone()
    }).catch(err => {
        return caches.match(event.request)
    })
    event.respondWith(respuesta)
})
*/

// cache network update
//usado cuando el rendimiento es primordial
//siempre una version antigua de la aplicacion
/*
self.addEventListener('fetch',event => {
    const respuesta = caches.open(cacheStatic)
    .then(cache => {
        fetch(event.request)
        .then(newRes => cache.put(event.request, newRes))

        return cache.match(event.request)
    })

    event.respondWith(respuesta)
})
    */











//Estrategias de cache

// Cache Network race
/*
self.addEventListener('fetch', event => {
    //Construir la promesa que resulva ambas peticiones
    const respuesta = new Promise((resolve, reject) => {
    //
    let peticionRechazada = false
    const falloSolicitud = () => {
    //Si la peticion es rechazada tanto en red coomo en cache
    if (peticionRechazada) {
    if (/\.(png|jpeg)$/i.test(event.request.url)) {
    resolve(caches.match('/assets/not-found.png'))
    } else {
    reject('No se encontro respuesta')
    }
    } else {
    peticionRechazada = true
    }
    }
    //Primero hace la solicitud a la red
    fetch(event.request).then(res => {
    res.ok ? resolve(res) : falloSolicitud()
    }).catch(falloSolicitud)
    //Luego busca en el cache
    caches.match(event.request).then(res => {
    res ? resolve(res) : falloSolicitud()
    }).catch(falloSolicitud)
    
    })
    event.respondWith(respuesta)
    })

*/


/*
//combinarla estrategia de cache
self.addEventListener('fetch', function (event) {
    //cache with network fallback
    const respuesta = caches.match(event.request)
    .then(response => {
        if (response) return response        
        //si no existe el archivo lo descarga de la web
        return fetch(event.request)
        .then(newResponse => {

            caches.open(cacheDynamic)
            .then(cache => {
                cache.put(event.request, newResponse)
                limpiarcache(cacheDynamic,20)
            })
            return newResponse.clone()
        })//To do manejo de errores
        .catch(err => {
            if (event.request.headers.get('accept').includes('text/html')) {
                return caches.match('src/pages/offline.html')
            }
        })
    })
    event.respondWith(respuesta)
})
    */





/*

------------------------------------------
He comentado esto para hacer lo de la petición post, respuesta sin internet
-------------------------------------------

self.addEventListener('fetch', event => {
    // Construir la promesa que resuelva ambas peticiones
    const respuesta = new Promise((resolve, reject) => {
        let peticionRechazada = false;

        const falloSolicitud = () => {
            if (peticionRechazada) {
                if (/\.(png|jpeg)$/i.test(event.request.url)) {
                    resolve(caches.match('src/assets/image-not-found.png'));
                } else {
                    if (event.request.headers.get('accept').includes('text/html')) {
                        resolve(caches.match('src/pages/offline.html'))
                    }
                     else {
                        reject('fallo')
                     }
                }
                
            } else {
                peticionRechazada = true;
            }
        };

        // Primero hace la solicitud a la red
        fetch(event.request)
            .then(res => {
                if (res.ok) {
                    // Guardar en caché dinámico
                    return actualizarCacheDinamico(cacheDynamic, event.request, res).then(resolve);
                } else {
                    falloSolicitud();
                }
            })
            .catch(falloSolicitud);

        
    });

    event.respondWith(respuesta);
});
*/

// Estrategia de caché
self.addEventListener('fetch', (event) => {
    let respuesta;

    if (event.request.url.includes('https://ana-final-one.vercel.app/api/projects/task')) {
        // Manejar tareas
        respuesta = manejoApiTareas(cacheDynamic, event.request);
    } else if (event.request.url.includes('https://ana-final-one.vercel.app/api/projects')) {
        // Manejar equipos
        respuesta = manejoApiEquipos(cacheDynamic, event.request);
    } else {
        // Estrategia estándar para otros recursos
        respuesta = caches.match(event.request).then((response) => {
            if (response) {
                actualizarCacheStatico(cacheStatic, event.request, cacheInmutable);
                return response;
            } else {
                return fetch(event.request).then(newRes => {
                    return actualizarCacheDinamico(cacheDynamic, event.request, newRes);
                });
            }
        });
    }

    event.respondWith(respuesta);
});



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
