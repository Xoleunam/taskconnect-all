import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from '../Logo';
import './navBar.css';
import { useAuth } from '../../hooks/useAuth'

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false); // Estado para controlar el desplegable
    const location = useLocation();
    const { user, logout } = useAuth()

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    const isActive = (path) => location.pathname === path ? 'active' : '';

    return (
        <nav className="navbar">
            <div className="navbar-left">
                <Link to="/" className={`navbar-logo ${isActive('/')}`}>
                    <Logo tam="chico" />
                    <p className='app-title' >TaskConnect</p>
                </Link>
                <div className="navbar-links">
                    <Link to="/" className={`navbar-link ${isActive('/')}`}>
                        Mis Tareas
                    </Link>
                    <Link to="/equipos" className={`navbar-link ${isActive('/equipos')}`}>
                        Equipos
                    </Link>
                </div>
            </div>

            <div className="navbar-right">
                <div className="navbar-link" onClick={toggleDropdown}>
                    {user.name} {user.lastname}
                </div>
                {isDropdownOpen && (
                    <div className="dropdown-menu">
                        <button onClick={() => logout()} className="logout-button">Cerrar Sesión</button>
                    </div>
                )}
            </div>

            <div className="hamburger" onClick={toggleMenu}>
                <div className="bar"></div>
                <div className="bar"></div>
                <div className="bar"></div>
            </div>

            {isMenuOpen && (
                <div className="mobile-menu">
                    <Link to="/" className={`mobile-link ${isActive('/')}`} onClick={toggleMenu}>
                        Mis Tareas
                    </Link>
                    <Link to="/equipos" className={`mobile-link ${isActive('/equipos')}`} onClick={toggleMenu}>
                        Equipos
                    </Link>
                    <Link to="" className={`mobile-link`} onClick={() => logout()}>
                        Cerrar Sesión
                    </Link>
                </div>
            )}
        </nav>
    );
}

export default Navbar;
