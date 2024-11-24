//guardar el cache dinamico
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


//cache with network update
const actualizarCacheStatico = (estaticoCache,req,appshell_Inmutable) => {

    if (appshell_Inmutable.includes(req.url)) {
        //no hace falta actualizar el cache

    } else {
        return fetch(req)
        .then(res => {
            return actualizarCacheDinamico(estaticoCache,req,res)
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
