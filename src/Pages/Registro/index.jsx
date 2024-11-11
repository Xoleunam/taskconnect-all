import React from 'react';
import { useState } from "react";
import { Form, Input, Button, notification } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate } from "react-router-dom";
import authService from '/src/services/auth';
import Logo from "../../components/Logo";
import './registro.css';

const Registro = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const onFinish = async (values) => {
      setIsLoading(true);
      const { name, lastname, email, password, confirmPassword } = values;

      if (password !== confirmPassword) {
          notification.error({
              message: 'Error de validación',
              description: 'Las contraseñas no coinciden.',
              placement: 'topRight',
          });
          setIsLoading(false);
          return;
      }

      try {
        const response = await authService.register(name, lastname, email, password);
        if (response && response.data) {
            notification.success({
                message: 'Registro exitoso',
                description: 'Tu cuenta ha sido creada exitosamente.',
                placement: 'topRight',
            });
            navigate('/login');
        }
    } catch (error) {
        if (error.response && error.response.status === 400) {
            notification.warning({
                message: 'Advertencia de registro',
                description: 'Este usuario ya está registrado.',
                placement: 'topRight',
            });
        } else {
            notification.error({
                message: 'Error de registro',
                description: 'Hubo un problema al registrar tu cuenta. Inténtalo nuevamente.',
                placement: 'topRight',
            });
        }
    } finally {
        setIsLoading(false);
    }    
  };

      return (
        <div className="registro-container">
            <div className='card-registro'>
                <div className="form-container">
                    <div className="logo-container">
                        <Logo />
                        <h2 className="app-title">TaskConnect - Registro</h2>
                    </div>
                    <Form
                        name="registro-form"
                        className='registro-form'
                        initialValues={{ remember: true }}
                        onFinish={onFinish}
                    >
                        <Form.Item
                            name="name"
                            rules={[{ required: true, message: 'Por favor ingrese su nombre' }]}
                        >
                            <Input
                                prefix={<UserOutlined />}
                                placeholder='Nombre'
                            />
                        </Form.Item>

                        <Form.Item
                            name="lastname"
                            rules={[{ required: true, message: 'Por favor ingrese su apellido' }]}
                        >
                            <Input
                                prefix={<UserOutlined />}
                                placeholder='Apellido'
                            />
                        </Form.Item>

                        <Form.Item
                            name="email"
                            rules={[{ required: true, message: 'Por favor ingrese su email', type: 'email' }]}
                        >
                            <Input
                                prefix={<UserOutlined />}
                                placeholder='Email'
                            />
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
                            <Button type='primary' htmlType='submit' className='registro-form-button registro-btn' loading={isLoading}>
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
