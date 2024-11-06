import React, { useEffect, useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import Navbar from '../../components/NavBar';
import { EquiposServiceSystem } from '../../services/equipos';
import { notification } from 'antd';
import './equipos.css';

const Equipos = () => {
    const { user } = useAuth();
    const [equipos, setEquipos] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchEquipos();
    }, []);

    const fetchEquipos = async () => {
        try {
            const data = await EquiposServiceSystem.getEquipos(user._id);
            console.log(data);
            setEquipos(data.projects);
        } catch (error) {
            notification.error({
                message: 'Error',
                description: 'Hubo un problema al cargar los Equipos.',
                placement: 'topRight',
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <Navbar />
            <h2>Equipos</h2>
            <div className='equipos-container'>
                {loading ? (
                    <p>Cargando...</p>
                ) : (
                    equipos.map((equipo) => (
                        <div key={equipo._id} className='equipo-card'>
                            <h3>{equipo.name}</h3>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Equipos;

