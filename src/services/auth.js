import axios from 'axios';
import { ENV } from "../ultils/constans.js";


const register = async (name, lastname, email, password) => {
    return await axios.post(`${ENV.API_URL}/${ENV.ENDPOINTS.REGISTER}`, {
        name,
        lastname,
        email,
        password
    })
};
const login = async (email, password) => {
    return await axios.post(`${ENV.API_URL}/${ENV.ENDPOINTS.LOGIN}`, {
        email,
        password
    })

    
};

export default {register, login};