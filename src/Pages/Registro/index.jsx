import React from 'react';
import { Form, Input, Button } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import Logo from "../../components/Logo";
import './registro.css';

const Registro = () => {
    return (
        <div className="registro-container">
            <div className='card-registro'>
                <div className="form-container">
                    <div className="logo-container">
                        <Logo />
                        <h2 className="app-title">TaskConnect</h2>
                    </div>
                    <Form
                        name="registro-form"
                        className='registro-form'
                    >
                        <Form.Item
                            name="nombre"
                            rules={[{ required: true, message: 'Por favor ingrese su nombre' }]}
                        >
                            <Input prefix={<UserOutlined />} placeholder='Nombre' />
                        </Form.Item>
                        <Form.Item
                            name="apellido"
                            rules={[{ required: true, message: 'Por favor ingrese su apellido' }]}
                        >
                            <Input prefix={<UserOutlined />} placeholder='Apellido' />
                        </Form.Item>
                        <Form.Item
                            name="email"
                            rules={[{ required: true, message: 'Por favor ingrese su email' }, { type: 'email', message: 'El email no es válido' }]}
                        >
                            <Input prefix={<UserOutlined />} placeholder='Email' />
                        </Form.Item>
                        <Form.Item
                            name="password"
                            rules={[{ required: true, message: 'Por favor ingrese su contraseña' }]}
                        >
                            <Input.Password prefix={<LockOutlined />} placeholder='Contraseña' />
                        </Form.Item>
                        <Form.Item
                            name="confirmPassword"
                            rules={[{ required: true, message: 'Por favor confirme su contraseña' }]}
                        >
                            <Input.Password prefix={<LockOutlined />} placeholder='Confirmar Contraseña' />
                        </Form.Item>
                        <Form.Item className="btn-registro-container">
                            <Button type='primary' htmlType='submit' className='registro-form-button registro-btn'>
                                Registrarse
                            </Button>
                        </Form.Item>
                        ¿Ya tienes cuenta? <a href='/login' className='link'>Inicia sesión</a>
                    </Form>
                </div>
            </div>
        </div>
    );
};

export default Registro;
