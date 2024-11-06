import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from '../Logo';
import './navBar.css';

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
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
                <Link to="/perfil" className={`navbar-link ${isActive('/perfil')}`}>
                    Perfil
                </Link>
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
                    <Link to="/perfil" className={`mobile-link ${isActive('/perfil')}`} onClick={toggleMenu}>
                        Perfil
                    </Link>
                </div>
            )}
        </nav>
    );
}

export default Navbar;
