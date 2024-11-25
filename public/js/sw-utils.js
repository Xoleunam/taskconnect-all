//Guardar en el cache dinámico
const actualizarCacheDinamico = (dynamicCache, req, res) => {
    if (res.ok) {
        // Verifica que la solicitud no sea de una extensión
        const url = new URL(req.url);
        if (url.protocol !== 'chrome-extension:') {
            return caches.open(dynamicCache).then(cache => {
                cache.put(req, res.clone());
                return res.clone();
            });
        }
    }
    return res;
};


//Cache with network update
const actualizarCacheEstatico = (estaticoCache, req, APP_SHELL_INMUTABLE) => {

    if (APP_SHELL_INMUTABLE.includes(req.url)) {
        // No hace falta actualizar el inmutable
    } else {
        return fetch(req)
            .then(res => {
                return actualizarCacheDinamico(estaticoCache, req, res)
            })
    }

}


const manejoApiTareas = (cacheName, req) => {
    if (req.clone().method === 'POST') {
        if (self.registration.sync) {
            return req.clone().text().then(body => {
                const bodyObj = JSON.parse(body);
                return guardarTarea(bodyObj);
            });
        } else {
            return fetch(req);
        }
    } else {
        return fetch(req).then(resp => {
            if (resp.ok) {
                actualizarCacheDinamico(cacheName, req, resp.clone());
                return resp.clone();
            } else {
                return caches.match(req);
            }
        }).catch(() => caches.match(req));
    }
};

const manejoApiEquipos = (cacheName, req) => {
    if (req.clone().method === 'POST') {
        if (self.registration.sync) {
            return req.clone().text().then(body => {
                const bodyObj = JSON.parse(body);
                return guardarEquipo(bodyObj);
            });
        } else {
            return fetch(req);
        }
    } else {
        return fetch(req).then(resp => {
            if (resp.ok) {
                actualizarCacheDinamico(cacheName, req, resp.clone());
                return resp.clone();
            } else {
                return caches.match(req);
            }
        }).catch(() => caches.match(req));
    }
};