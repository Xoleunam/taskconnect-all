import React from 'react'
import Navbar from '../../components/NavBar'
import { useAuth } from '../../hooks/useAuth'

const Perfil = () => {
    
    const { user, logout } = useAuth()
    
    // console.log(user);

    return (
        <div>
            <Navbar />
            <p>Nombre: {user.name}</p>
            <p>Apellido: {user.lastname}</p>
            <button onClick={() => logout()} >Cerrar Sesión</button>
        </div>
    )
}

export default Perfil
