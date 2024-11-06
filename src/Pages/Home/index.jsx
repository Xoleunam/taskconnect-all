import React from 'react';
import NavBar from '../../components/NavBar';
import { Link } from 'react-router-dom';
import ImgHome from '../../assets/imgHome.png';
import './home.css';
import { useTeam } from '../../context/TeamContext';

const Home = () => {
  const { teamId, setTeamId } = useTeam();



  return (
    <div>
      <NavBar />
      <div className='home-container'>
        <div className='card-misTareas'>
          {/* {!teamId ? (
            <>
              <p className='mensaje-seleccionarEquipo'>Para ver tus tareas primero selecciona un equipo</p>
              <Link to="/equipos" className='btn-seleccionarEquipo'>
                Selecciona un equipo
              </Link>
            </>
          ) : ( */}
            <>
              <div className='equipo-header'>
                <p className='equipo-title'>Mi Equipo</p>
                {/* <Link to="/equipos" className=''>
                  Cambiar
                </Link> */}
              </div>
              <ul className='lista-tareas'>
                <li className='tarea'>Crear login</li>
                <li className='tarea'>Probar funcionalidad</li>
                <li className='tarea'>Crear login</li>
                <li className='tarea'>Probar funcionalidad</li>
              </ul>
            </>
          {/* )} */}
        </div>
        <img className='imgHome' src={ImgHome} alt="Logo" height='400px' />
      </div>
    </div>
  );
};

export default Home;
