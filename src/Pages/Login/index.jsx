import { useState } from "react";
import { Form, Input, Button, Card, notification } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate } from "react-router-dom";
import authService from '/src/services/auth';
import { useAuth } from '/src/hooks/useAuth';
import Logo from "../../components/Logo";
import ImgLogin from '../../assets/imgLogin.png';
import './login.css'

const Login = () => {

    const [loginError, setLoginError] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();
    const useAuthData = useAuth();
    const { login } = useAuthData;

    const onFinishFailed = (errorInfo) => {
        // console.log('Failed:', errorInfo);
        setLoginError(true);
    };

    const onFinish = async (values) => {
        setIsLoading(true);
        try {
            const response = await authService.login(values.email, values.password);
            if (response && response.data) {
                console.log('Login successful:', response.data);
                setIsLoading(false);
                setLoginError(false);
                localStorage.setItem('token', response.data.token);
                login(response.data.token);
                notification.success({
                    message: 'Inicio de sesión exitoso',
                    description: 'Bienvenido de nuevo.',
                    placement: 'topRight',
                });
                navigate('/');
            } else {
                console.error("Error en el inicio de sesión, respuesta inesperada");
                setLoginError(true);
            }
        } catch (error) {
            console.error('Error during login:', error);
            setIsLoading(false);
            setLoginError(true);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="login-container" >
            <div className='card-login'>
                <div className="form-container" >

                    <div className="logo-container">
                        <Logo />
                        <h2 className="app-title" >TaskConnect</h2>
                    </div>
                    <Form
                        name="normal-login"
                        className='login-form'
                        initialValues={{ remember: true }}
                        onFinish={onFinish}
                        onFinishFailed={onFinishFailed}
                    >
                        <Form.Item
                            name="email"
                            rules={[{ required: true, message: 'Por favor ingrese su email' }]}
                        >
                            <Input
                                prefix={<UserOutlined />}
                                placeholder='Email'
                                style={{}}
                            />
                        </Form.Item>

                        <Form.Item
                            name="password"
                            rules={[{ required: true, message: 'Por favor ingrese su contraseña' }]}
                        >
                            <Input.Password prefix={<LockOutlined />} placeholder='Contraseña' />
                        </Form.Item>

                        {loginError && <div className="login-error">Usuario o contraseña incorrectos</div>}

                        <Form.Item className="btn-login-container">
                            <Button type='primary' htmlType='submit' className='login-form-button login-btn' loading={isLoading}>
                                Iniciar Sesión
                            </Button>
                        </Form.Item>
                        ¿Aún no tienes cuenta? <a href='/registro' className='link' >Regístrate</a>
                        <br />
                    </Form>

                </div>

                {/* <div className="imgLogin-container" >
                    <img className='imgLogin' src={ImgLogin} alt="imgLogin" />
                </div> */}

            </div>
        </div>
    );
};

export default Login;