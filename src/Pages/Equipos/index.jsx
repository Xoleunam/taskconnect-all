import React, { useEffect, useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import Navbar from '../../components/NavBar';
import { EquiposServiceSystem } from '../../services/equipos';
import { notification, Modal, Button, List, Select, Input, Form } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';
import TeamForm from './TeamForm';
import './equipos.css';
import { getAuth, signInAnonymously } from 'firebase/auth';
import { getToken, onMessage } from 'firebase/messaging';
import { messaging } from '../../firebase';
import { ToastContainer, toast } from 'react-toastify';
import { message } from 'antd';

const Equipos = () => {
    const dat = () => {
        signInAnonymously(getAuth()).then((usuario) => console.log(usuario));
    };

    const { user } = useAuth();
    const [equipos, setEquipos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [isDetailModalVisible, setIsDetailModalVisible] = useState(false);
    const [isTaskModalVisible, setIsTaskModalVisible] = useState(false);
    const [selectedTeam, setSelectedTeam] = useState(null);
    const [teamDetails, setTeamDetails] = useState(null);
    const [newTask, setNewTask] = useState("");
    const [newTaskDescription, setNewTaskDescription] = useState("");
    const [assignedTo, setAssignedTo] = useState(null);
    const [form] = Form.useForm();

    // Función para obtener el token de notificación
    const getTokenNotification = async () => {
        const token = await getToken(messaging, {
            vapidKey: "BHmt_oupCPIDlXd9-KjyIKXJmTNz_D-h2mkSMvgl6dGnG0Y0QLtYn91RnR5S00hQPkHdT8L3xb_Fv_HcyFvftC8"
        }).catch((err) => console.log("No se pudo obtener el token", err));

        if (token) {
            console.log('Token: ', token);
        } else {
            console.log('No hay token disponible');
        }
    };

    // Función para manejar la solicitud de permisos de notificación
    const notificame = () => {
        if (!window.Notification) {
            console.log('Este navegador no soporta notificaciones');
            return;
        }
        if (Notification.permission === 'granted') {
            getTokenNotification();
        } else if (Notification.permission !== 'denied' || Notification.permission === 'default') {
            Notification.requestPermission((permission) => {
                console.log(permission);
                if (permission === 'granted') {
                    getTokenNotification();
                }
            });
        }
    };

    // Lógica para escuchar mensajes en primer plano
    useEffect(() => {
        getTokenNotification();
        onMessage(messaging, message => {
            console.log('onMessage: ', message);
            toast(message.notification.title);
        });
    }, []);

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

    const handleShowTeamDetail = async (team) => {
        try {
            const details = await EquiposServiceSystem.getEquipo(team._id);
            setSelectedTeam(team);
            setTeamDetails(details);
            setIsDetailModalVisible(true);
        } catch (error) {
            notification.error({
                message: 'Error',
                description: 'No se pudo cargar la información del equipo.',
                placement: 'topRight',
            });
        }
    };

    const handleDeleteTeam = async (teamId) => {
        Modal.confirm({
            title: '¿Estás seguro de eliminar este equipo?',
            content: 'Esta acción no se puede deshacer.',
            okText: 'Sí, eliminar',
            cancelText: 'Cancelar',
            onOk: async () => {
                try {
                    await EquiposServiceSystem.deleteEquipo(teamId, user._id);
                    notification.success({
                        message: 'Éxito',
                        description: 'Equipo eliminado correctamente.',
                        placement: 'topRight',
                    });
                    setEquipos((prevEquipos) => prevEquipos.filter((equipo) => equipo._id !== teamId));
                } catch (error) {
                    notification.error({
                        message: 'Error',
                        description: 'No se pudo eliminar el equipo.',
                        placement: 'topRight',
                    });
                }
            },
        });
    };

    const handleAddTask = () => {
        if (newTask.trim() && assignedTo) {
            EquiposServiceSystem.addTaskToTeam({
                title: newTask,
                description: newTaskDescription,
                assignedToEmails: assignedTo,
                project: selectedTeam._id
            }).then((response) => {
                const nuevaTask = response.task;

                // Obtener token de notificación después de agregar la tarea
                notificame();

                notification.success({
                    message: 'Éxito',
                    description: 'Tarea agregada correctamente.',
                    placement: 'topRight',
                });
                fetchEquipos();
                setNewTask("");
                setNewTaskDescription("");
                setAssignedTo(null);
                setIsTaskModalVisible(false);
                console.log("ID del equipo:", selectedTeam._id);
                handleShowTeamDetail(selectedTeam);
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
    };

    const handleCancelDetailModal = () => {
        setIsDetailModalVisible(false);
    };

    const handleCancelModaltask = () => {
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
                                <div className='equipo-header'>
                                    <h3>{equipo.name}</h3>
                                    <DeleteOutlined
                                        className='delete-icon'
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleDeleteTeam(equipo._id);
                                        }}
                                    />
                                </div>
                                <p>{equipo.description}</p>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {teamDetails && (
                <Modal
                    title={`Detalles del equipo: ${teamDetails.project.name}`}
                    visible={isDetailModalVisible}
                    onCancel={handleCancelDetailModal}
                    footer={[
                        <Button key="addTask" onClick={() => setIsTaskModalVisible(true)}>
                            Agregar Tarea
                        </Button>
                    ]}
                >
                    <h3>Líder del equipo</h3>
                    <p>{`${teamDetails.project.leader.name} ${teamDetails.project.leader.lastname}`}</p>

                    <h3>Miembros del equipo</h3>
                    <List
                        dataSource={teamDetails.project.members}
                        renderItem={(member) => (
                            <List.Item>
                                {`${member.name} ${member.lastname}`}
                            </List.Item>
                        )}
                    />

                    <h3>Tareas</h3>
                    <List
                        dataSource={teamDetails.tasks}
                        renderItem={(task) => (
                            <List.Item key={task._id}>
                                <List.Item.Meta
                                    title={task.title}
                                    description={task.description}
                                />
                            </List.Item>
                        )}
                    />
                </Modal>
            )}

            {/* Modal para agregar una nueva tarea */}
            <Modal
                title={`Agregar Tarea al equipo: ${selectedTeam ? selectedTeam.name : ""}`}
                visible={isTaskModalVisible}
                onCancel={handleCancelModaltask}
                footer={null}
            >
                <Form form={form} onFinish={handleAddTask}>
                    <Form.Item label="Título" name="task">
                        <Input
                            placeholder="Título de la tarea"
                            value={newTask}
                            onChange={(e) => setNewTask(e.target.value)}
                        />
                    </Form.Item>

                    <Form.Item label="Descripción" name="description">
                        <Input
                            placeholder="Descripción de la tarea"
                            value={newTaskDescription}
                            onChange={(e) => setNewTaskDescription(e.target.value)}
                        />
                    </Form.Item>

                    <Form.Item label="Asignar a" name="assignedTo">
                        <Select
                            mode="multiple"
                            placeholder="Selecciona miembros"
                            onChange={(value) => setAssignedTo(value)}
                        >
                            {teamDetails && teamDetails.project.members.map((member) => (
                                <Select.Option key={member.email} value={member.email}>
                                    {`${member.name} ${member.lastname}`}
                                </Select.Option>
                            ))}
                        </Select>
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit">
                            Agregar Tarea
                        </Button>
                    </Form.Item>
                </Form>
            </Modal>
        </>
    );
};

export default Equipos;
