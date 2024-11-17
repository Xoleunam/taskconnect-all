//guardar el cache dinamico
const actualizarCacheDinamico = (dynamicCache, req, res) => {
    if (res.ok) {
        return caches.open(dynamicCache).then(cache => {
            cache.put(req,res.clone())
            return res.clone()
        })
    } else {
        //si falla la peticion, devuelvo error
        return res
    }
}


//cache with network update
const actualizarCacheEstatico = (estaticoCache,req,appshell_Inmutable) => {

    if (appshell_Inmutable.includes(req.url)) {
        //no hace falta actualizar el cache

    } else {
        return fetch(req)
        .then(res => {
            return actualizarCacheDinamico(estaticoCache,req,res)
        })
    }

}




const manejoApinotas = (cacheName, req) => {

    if (req.clone().method === 'POST') {
        if (self.registration.sync) {
            return req.clone().text().then(body => {
                const bodyObj = JSON.parse(body);
                return guardarNota(bodyObj);
            });
        } else {
            return fetch(req);
        }

    } else {
        return fetch(req).then(resp => {
            if(resp.ok) {
                actualizarCacheDinamico(cacheName,req,resp.clone());
                return resp.clone();
            } else {
                return caches.match(req);
            }

        }).catch(err => {
            return caches.match(req);
        });
    }

}