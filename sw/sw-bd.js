import { storageController } from "../src/services/token";

const dbTareas = new PouchDB('tareas');
const dbEquipos = new PouchDB('equipos');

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
            const data = {
                name: doc.name,
                description: doc.description,
                status: doc.status
            };
            const fetchProm = fetch('https://ana-final-one.vercel.app/api/projects/task', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            }).then(() => dbTareas.remove(doc));
            tareasPost.push(fetchProm);
        });
        return Promise.all(tareasPost);
    });
};

// Postear equipos al recuperar conexión
const postearEquipos = () => {
    const equiposPost = [];
    const token = storageController.getToken();
    return dbEquipos.allDocs({ include_docs: true }).then(docs => {
        docs.rows.forEach(row => {
            const doc = row.doc;
            console.log("Documento actual:", doc);
            const data = {
                name: doc.name, // Nombre del equipo
                description: doc.description, // Descripción del equipo
                members: doc.members, // Lista de correos electrónicos de los miembros
                leader: doc.leader // Correo electrónico del líder
            };
            const fetchProm = fetch('https://ana-final-one.vercel.app/api/projects', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'x-access-token': token
                 },
                body: JSON.stringify(data)
            }).then(resp => {
                console.log("Conexión recuperada enviando notas al servidor ...", resp.json());
                //Eliminar notas de indexDB
                return dbEquipos.remove(doc)
        });    
            equiposPost.push(fetchProm);
        })
        return Promise.all(equiposPost);
    });
}
