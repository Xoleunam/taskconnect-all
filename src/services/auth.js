import axios from 'axios';
import { ENV } from '../utils/constanst';


const register = async (name, lastname, email, password) => {
    return await axios.post(`${ENV.API_URL}/${ENV.ENDPOINTS.REGISTER}`, {
        name,
        lastname,
        email,
        password
    })
};
const login = async (email, password) => {
    return await axios.post(`${ENV.API_URL}/${ENV.ENDPOINTS.LOGIN}`, { email, password }, {
        headers: { 'Content-Type': 'application/json' }
    });


};

export default { register, login };