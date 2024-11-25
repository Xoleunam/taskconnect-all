importScripts('https://cdn.jsdelivr.net/npm/pouchdb@9.0.0/dist/pouchdb.min.js');
const dbTareas = new PouchDB('tareas');
const dbEquipos = new PouchDB('equipos');


// Variable global para almacenar el token
let token;

// Escuchar mensajes desde la aplicación principal
self.addEventListener('message', (event) => {
    if (event.data.type === 'SET_TOKEN') {
        token = event.data.token; // Guardar el token
        // console.log('Token recibido en el Service Worker:', token);
    }
});


// Guardar tareas offline
const guardarTarea = (tarea) => {
    tarea._id = new Date().toISOString();
    return dbTareas.put(tarea).then(() => {
        self.registration.sync.register('nueva-tarea');
        return new Response(JSON.stringify({ ok: true, offline: true }));
    });
};

// Guardar equipos offline
const guardarEquipo = (equipo) => {
    
    equipo._id = new Date().toISOString();
    return dbEquipos.put(equipo).then(() => {
        self.registration.sync.register('nuevo-equipo');
        return new Response(JSON.stringify({ ok: true, offline: true }));
    });
};

// Postear tareas al recuperar conexión
const postearTareas = () => {
    const tareasPost = [];
    return dbTareas.allDocs({ include_docs: true }).then(docs => {
        docs.rows.forEach(row => {
            const doc = row.doc;
            // console.log("Documento actual:", doc);
            const data = {
                title: doc.title,         
                description: doc.description,    
                assignedToEmails: doc.assignedToEmails,
                project: doc.project,               
            };
            const fetchProm = fetch('https://ana-final-one.vercel.app/api/projects/task', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'x-access-token': `${token}`
                 },
                body: JSON.stringify(data)
            }).then(resp => {
                console.log("Conexión recuperada enviando tareas al servidor ...", resp.json());
                //Eliminar equipos de indexDB
                return dbTareas.remove(doc)
        });
            tareasPost.push(fetchProm);
        });
        return Promise.all(tareasPost);
    });
};

// Postear equipos al recuperar conexión
const postearEquipos = () => {
    const equiposPost = [];
    return dbEquipos.allDocs({ include_docs: true }).then(docs => {
        docs.rows.forEach(row => {
            const doc = row.doc;
            // console.log("Documento actual:", doc);
            const data = {
                name: doc.name,
                description: doc.description,
                members: doc.members,
                leader: doc.leader
            };
            const fetchProm = fetch('https://ana-final-one.vercel.app/api/projects', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'x-access-token': `${token}`
                 },
                body: JSON.stringify(data)
            }).then(resp => {
                console.log("Conexión recuperada enviando equipos al servidor ...", resp.json());
                //Eliminar equipos de indexDB
                return dbEquipos.remove(doc)
        });    
            equiposPost.push(fetchProm);
        })
        return Promise.all(equiposPost);
    });
}
