import axios from 'axios';
import { ENV } from "../utils/constanst.js"
import { storageController } from "./token.js";

const editarTarea = async (tarea) => {
    try {
        const token = storageController.getToken();
        const response = await axios.put(`${ENV.API_URL}/${ENV.ENDPOINTS.TAREAS}/${tarea._id} `, tarea, {
            headers: {
                'x-access-token': token,
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error actualizando tarea:', error);
        throw error;
    }
};




export const TareasServiceSystem = { editarTarea };


