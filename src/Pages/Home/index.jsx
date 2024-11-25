import React, { useState, useEffect } from 'react';
import NavBar from '../../components/NavBar';
import { notification, Modal, Select } from 'antd';
import { Link } from 'react-router-dom';
import ImgHome from '../../assets/imgHome.png';
import { EquiposServiceSystem } from '../../services/equipos';
import { TareasServiceSystem } from '../../services/tareas';
import { useAuth } from '../../hooks/useAuth';
import './home.css';

const { Option } = Select;

const Home = () => {
  const { user } = useAuth();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [tareaSeleccionada, setTareaSeleccionada] = useState(null);
  const [tareas, setTareas] = useState({});
  const [equipos, setEquipos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEquipos()
  }, []);

  const fetchEquipos = async () => {
    try {
      const data = await EquiposServiceSystem.getEquipos(user._id);
      setEquipos(data.projects);
      fetchTareasPorEquipos(data.projects);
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

  const fetchTareasPorEquipos = (equipos) => {
    const tasksPromises = equipos.map(async (equipo) => {
      try {
        const data = await EquiposServiceSystem.getEquipo(equipo._id);
        const tareasUsuario = data.tasks.filter((task) =>
          task.assignedTo.some((assignee) => assignee._id === user._id)
        );
        setTareas((tareasPrev) => ({
          ...tareasPrev,
          [equipo._id]: tareasUsuario,
        }));
      } catch (error) {
        console.error('Error al obtener tareas del equipo:', error);
      }
    });
    Promise.all(tasksPromises).finally(() => setLoading(false));
  };

  const showModal = (tarea) => {
    // console.log('TAREA SELECCIONADA:')
    // console.log(tarea)
    setTareaSeleccionada(tarea);
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };

  const handleStatusChange = async (tarea, nuevoStatus) => {
    const tareaActualizada = {
      ...tarea,
      status: nuevoStatus
    };

    await TareasServiceSystem.editarTarea(tareaActualizada);
    
    setTareaSeleccionada((prevTarea) => ({
      ...prevTarea,
      status: nuevoStatus,
    }))
    
    fetchTareasPorEquipos(equipos);
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'Pending':
        return 'tarea pendiente';
      case 'In Progress':
        return 'tarea en-progreso';
      case 'Completed':
        return 'tarea completada';
      default:
        return '';
    }
  };

  return (
    <div>
      <NavBar />

      <div className='home-container'>
        <div className='cardsTareas-container'>
          {loading ? (
            <p>Cargando proyectos y tareas...</p>
          ) : equipos?.length === 0 ? (
            <p>No tienes equipos asignados.</p>
          ) : (
            equipos.map((equipo) => (
              <div key={equipo._id} className='card-misTareas'>
                <div className='equipo-header'>
                  <p className='equipo-title'>{equipo.name}</p>
                </div>

                {tareas[equipo._id]?.length === 0 ? (
                  <p>No tienes tareas asignadas en este equipo.</p>
                ) : (
                  <ul className='lista-tareas'>
                    {tareas[equipo._id]?.map((tarea) => (
                      <div key={tarea._id} className='tarea-container'>
                        <li className={getStatusClass(tarea.status)} onClick={() => showModal(tarea)}>
                          {tarea.title}
                        </li>

                      </div>
                    ))}
                  </ul>
                )}
              </div>
            ))
          )}
        </div>

        <img className='imgHome' src={ImgHome} alt='Logo' height='400px' />
      </div>

      <Modal
        title={`${tareaSeleccionada?.title}`}
        visible={isModalVisible}
        onCancel={handleCancel}
        footer={null}

      >
        <p><strong>Descripción:</strong> {tareaSeleccionada?.description}</p>
        <Select
          className='select-status'
          value={tareaSeleccionada?.status || ""}
          onChange={(value) => handleStatusChange(tareaSeleccionada, value)}
        >
          <Option value="Pending">Pendiente</Option>
          <Option value="In Progress">En Progreso</Option>
          <Option value="Completed">Completeda</Option>
        </Select>
      </Modal>
    </div>
  );
};

export default Home;