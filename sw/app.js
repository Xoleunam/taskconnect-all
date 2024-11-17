/*if(navigator.serviceWorker){
    console.log("Este navegador soporta SW");
}*/

//Registrar el SW (solo funciona en https o en localhost)
if(navigator.serviceWorker){
    navigator.serviceWorker.register('./sw.js')
    .then(reg => {
        console.log("Registrado");
    })
    .catch(err => {
        console.log("Falló");
    })
}

if(window.caches){
    console.log('tenemos caches');
    
}