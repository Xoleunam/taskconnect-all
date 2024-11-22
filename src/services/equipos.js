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
        const response = await axios.post(`${ENV.API_URL}/${ENV.ENDPOINTS.EQUIPOS}`, data, {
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


const getEquipo = async ( equipoId ) => {
    try {
        const token = storageController.getToken();
        const response = await axios.get(`${ENV.API_URL}/${ENV.ENDPOINTS.GET_EQUIPO}/${equipoId}`, {
            headers: {
                'x-access-token': token,
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching equipo:', error);
        throw error;
    }
};


const addTaskToTeam = async ( data ) => {
    try {
        const token = storageController.getToken();
        const response = await axios.post(`${ENV.API_URL}/${ENV.ENDPOINTS.TAREAS}`,data, {
            headers: {
                'x-access-token': token,
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching equipo:', error);
        throw error;
    }
};



const deleteEquipo = async (projectId, userId) => {
    try {
        const token = storageController.getToken();
        const response = await axios.delete(`${ENV.API_URL}/${ENV.ENDPOINTS.DEL_MEM}/${projectId}/users/${userId}`, {
            headers: {
                'x-access-token': token,
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error deleting equipo:', error);
        throw error;
    }
};



export const EquiposServiceSystem = { getEquipos, addEquipo, getEquipo, addTaskToTeam, deleteEquipo };


