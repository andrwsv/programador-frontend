import React from 'react';
import './Layout.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-section">
                    <h3>programador.net</h3>
                    <p>Potenciando desarrolladores con soluciones de IA.</p>
                </div>
                <div className="footer-section">
                    <p>&copy; {new Date().getFullYear()} programador.net. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
