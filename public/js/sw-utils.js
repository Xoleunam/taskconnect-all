//Guardar en el cache dinámico
const actualizarCacheDinamico = (dynamicCache, req, res) => {
    if (res.ok) {
        return caches.open(dynamicCache).then(cache => {
            cache.put(req, res.clone())
            return res.clone()
        });
    } else {
        //Si falla la peticion, devuelve el error
        return res
    }
}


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


const manejoApiNotas = (cacheName, req) => {
    if (req.clone().method === 'POST') {
        if(self.registration.sync) {
            return req.clone().text().then(body => {
                const bodyObj = JSON.parse(body);
                return guardarNota(bodyObj);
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
                return caches.match(req)
            }
        }).catch(err => {
            return caches.match(req);
        })
    }

}