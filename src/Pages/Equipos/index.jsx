import React, { useEffect, useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import Navbar from '../../components/NavBar';
import { EquiposServiceSystem } from '../../services/equipos';
import { notification, Modal, Button, List, Select, Input, Form } from 'antd';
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
    const [teamDetails, setTeamDetails] = useState(null);
    const [newTask, setNewTask] = useState("");
    const [newTaskDescription, setNewTaskDescription] = useState("");
    const [assignedTo, setAssignedTo] = useState(null);
    const [form] = Form.useForm();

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

        console.log(team);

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

    const handleAddTask = () => {
        if (newTask.trim() && assignedTo) {
            EquiposServiceSystem.addTaskToTeam({
                title: newTask,
                description: newTaskDescription,
                assignedToEmails: assignedTo,
                project: selectedTeam._id
            }).then((response) => {
                const nuevaTask = response.task;

            
            setTeamDetails((prevDetails) => ({
                ...prevDetails,
                tasks: [...(prevDetails.tasks || []), nuevaTask] 
            }));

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
                                <h3>{equipo.name}</h3>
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
                           
        <List.Item key={task._id} style={{ borderBottom: '1px solid #e0e0e0', padding: '0.75em 0' }}>
            <List.Item.Meta
                title={<strong style={{ color: '#666390' }}>{task.title}</strong>}
                description={<p style={{ margin: 0 }}>{task.description}</p>}
            />
            <div style={{ marginTop: '1em' }}>
                <p style={{ margin: '0.5em 0', color: '#888888' }}>
                    Estado: <span style={{ color: '#666390' }}>{task.status}</span>
                </p>
                <p style={{ margin: '0.5em 0', color: '#888888' }}>
                    Asignado a:
                </p>
                <div style={{ marginLeft: '1em' }}>
                    {task.assignedTo.map((persona, index) => (
                        <p key={index} style={{ color: '#666390', marginBottom: '0.5em' }}>
                            {persona.name+" "+persona.lastname}
                        </p>
                    ))}
                </div>
            </div>
        </List.Item>
    )}
/>

                        
                </Modal>
            )}

            <Modal
                title="Agregar Tarea"
                visible={isTaskModalVisible}
                onCancel={handleCancelModaltask}
                onOk={() => {
                    form
                        .validateFields()
                        .then(() => {
                            form.resetFields();
                            handleAddTask();
                        })
                        .catch((info) => {
                            console.log('Validate Failed:', info);
                        });
                }}
            >
                <Form
                form={form}
                layout='vertical'
                >
                <Form.Item
                label="Nombre:"
                name="nombre"
                rules={[{ required: true, message: 'Por favor ingrese el nombre!' }]}
                >
                <Input

                    placeholder="Nombre de la tarea"
                    value={newTask}
                    style={{ width: '100%', marginTop: 16 }}
                    onChange={(e) => setNewTask(e.target.value)}
                />
                </Form.Item>
                <Form.Item
                name="descripcion"
                label="Descripcion:"
                rules={[{ required: true, message: 'Por favor ingrese la descripcion!' }]}
                >
                <Input
                    placeholder="Descripcion de la tarea"
                    value={newTaskDescription}
                    style={{ width: '100%', marginTop: 16 }}
                    onChange={(e) => setNewTaskDescription(e.target.value)}
                />
                </Form.Item>
                <Form.Item
                name="asignar"
                label="Asignar a:"
                rules={[{ required: true, message: 'Por favor ingrese el responsables!' }]}>
                <Select
                mode='multiple'

                    placeholder="Asignar a"
                    style={{ width: '100%', marginTop: 16 }}
                    value={assignedTo}
                    onChange={(value) => setAssignedTo(value)}
                >
                    {teamDetails?.project.members?.map((member) => (
                        <Select.Option key={member._id} value={member.email}>
                            {`${member.name} ${member.lastname} `}
                        </Select.Option>
                    ))}
                </Select>
                </Form.Item>

                </Form>
            </Modal>
        </>
    );
};

export default Equipos;
