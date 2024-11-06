import axios from 'axios';
import { ENV } from "../utils/constanst.js"
import { storageController } from "./token.js";


const getEquipos = async ( userId ) => {
    try {
        const token = storageController.getToken();
        const response = await axios.get(`${ENV.API_URL}/${ENV.ENDPOINTS.EQUIPOS}/${userId}`, {
            headers: {
                'x-access-token': token,
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching equipos:', error);
        throw error;
    }
};


const addEquipo = async (data) => {
    try {
        const token = storageController.getToken();
        const response = await axios.post(`${ENV.API_URL}/${ENV.ENDPOINTS.ADD_EQUIPO}`, data, {
            headers: {
                'x-access-token': token,
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error adding equipo:', error);
        throw error;
    }
};


export const EquiposServiceSystem = { getEquipos, addEquipo };


