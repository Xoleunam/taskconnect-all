/*if(navigator.serviceWorker){
    console.log("Este navegador soporta SW");
}*/

//Registrar el SW (solo funciona en https o en localhost)
if(navigator.serviceWorker){
    navigator.serviceWorker.register('./sw.js')
    .then(reg => {
        console.log("Registrado");

        // Obtener el token y enviarlo al Service Worker
        const token = localStorage.getItem('token');
        if (token) {
        navigator.serviceWorker.controller.postMessage({ type: 'SET_TOKEN', token });
        }

        console.log(token);
    })
    .catch(err => {
        console.log("Falló");
    })
}

if(window.caches){
    console.log('tenemos caches');
    
}