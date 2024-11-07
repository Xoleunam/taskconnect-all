import React, { useEffect, useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import Navbar from '../../components/NavBar';
import { EquiposServiceSystem } from '../../services/equipos';
import { notification, Modal, Button, Input, List } from 'antd';
import TeamForm from './TeamForm';
import './equipos.css';

const Equipos = () => {
    const { user } = useAuth();
    const [equipos, setEquipos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [isDetailModalVisible, setIsDetailModalVisible] = useState(false);
    const [isTaskModalVisible, setIsTaskModalVisible] = useState(false);
    const [selectedTeam, setSelectedTeam] = useState(null);
    const [newTask, setNewTask] = useState("");

    useEffect(() => {
        fetchEquipos();
    }, []);

    const fetchEquipos = async () => {
        try {
            const data = await EquiposServiceSystem.getEquipos(user._id);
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

    const handleCreateTeam = async (newTeam) => {
        try {
            const response = await EquiposServiceSystem.addEquipo(newTeam);
            notification.success({
                message: 'Éxito',
                description: 'Equipo creado correctamente.',
                placement: 'topRight',
            });
            fetchEquipos();
            setIsModalVisible(false);
        } catch (error) {
            notification.error({
                message: 'Error',
                description: 'No se pudo crear el equipo.',
                placement: 'topRight',
            });
        }
    };

    const handleShowTeamDetail = (team) => {
        setSelectedTeam(team);
        setIsDetailModalVisible(true);
    };

    const handleAddTask = () => {
        if (newTask.trim()) {
            EquiposServiceSystem.addTaskToTeam(selectedTeam._id, newTask).then(() => {
                notification.success({
                    message: 'Éxito',
                    description: 'Tarea agregada correctamente.',
                    placement: 'topRight',
                });
                fetchEquipos();
                setNewTask("");
                setIsTaskModalVisible(false);
            }).catch(() => {
                notification.error({
                    message: 'Error',
                    description: 'No se pudo agregar la tarea.',
                    placement: 'topRight',
                });
            });
        }
    };

    const showModal = () => {
        setIsModalVisible(true);
    };

    const handleCancel = () => {
        setIsModalVisible(false);
        setIsDetailModalVisible(false);
        setIsTaskModalVisible(false);
    };

    return (
        <>
            <Navbar />
            <div className='equipos-container'>
                <h2 className='equipos-titulo'>Mis Equipos</h2>
                <Button type="primary" onClick={showModal}>
                    Crear Nuevo Equipo
                </Button>
                <Modal
                    className='modal-equipos'
                    title="Crear Nuevo Equipo"
                    visible={isModalVisible}
                    onCancel={handleCancel}
                    footer={null}
                >
                    <TeamForm onCreate={handleCreateTeam} userEmail={user.email} />
                </Modal>

                <div className='lista-equipos'>
                    {loading ? (
                        <p>Cargando...</p>
                    ) : (
                        equipos.map((equipo) => (
                            <div
                                key={equipo._id}
                                className='equipo-card'
                                onClick={() => handleShowTeamDetail(equipo)}
                            >
                                <h3>{equipo.name}</h3>
                                <p>{equipo.description}</p>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {selectedTeam && (
                <Modal
                    title={`Detalles del equipo: ${selectedTeam.name}`}
                    visible={isDetailModalVisible}
                    onCancel={handleCancel}
                    footer={[
                        <Button key="addTask" onClick={() => setIsTaskModalVisible(true)}>
                            Agregar Tarea
                        </Button>
                    ]}
                >
                    <h3>Miembros</h3>
                    <List
                        dataSource={selectedTeam.members}
                        renderItem={(member) => <List.Item>{member}</List.Item>}
                    />

                    <h3>Tareas</h3>
                    <List
                        dataSource={selectedTeam.tasks}
                        renderItem={(task) => <List.Item>{task}</List.Item>}
                    />
                </Modal>
            )}

            <Modal
                title="Agregar Tarea"
                visible={isTaskModalVisible}
                onCancel={handleCancel}
                onOk={handleAddTask}
            >
                <Input
                    placeholder="Nombre de la tarea"
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                />
            </Modal>
        </>
    );
};

export default Equipos;
