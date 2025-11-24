import React, { useState } from 'react';
import { Lock, LogIn } from 'lucide-react';
import { login } from '../../utils/auth';
import '../Features/Features.css';

const Login = ({ onLoginSuccess, onSwitchToRegister }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const result = login(email, password);
        if (result.success) {
            onLoginSuccess();
        } else {
            setError(result.error);
        }
    };

    return (
        <div className="request-form-container" style={{ maxWidth: '400px', marginTop: '2rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <div style={{
                    display: 'inline-flex',
                    padding: '1rem',
                    background: 'rgba(99, 102, 241, 0.1)',
                    borderRadius: '50%',
                    marginBottom: '1rem',
                    color: 'var(--accent-primary)'
                }}>
                    <Lock size={32} />
                </div>
                <h3 className="form-title">Bienvenido de Nuevo</h3>
                <p className="form-subtitle">Por favor inicia sesión para ver tus solicitudes.</p>
            </div>

            <form onSubmit={handleSubmit} className="request-form">
                <div className="form-group">
                    <label>Correo Electrónico</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        placeholder="Ingresa tu correo"
                    />
                </div>

                <div className="form-group">
                    <label>Contraseña</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        placeholder="Ingresa tu contraseña"
                    />
                </div>

                {error && (
                    <div className="error-message" style={{ marginBottom: '1rem' }}>
                        {error}
                    </div>
                )}

                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginBottom: '1rem' }}>
                    Iniciar Sesión <LogIn size={18} />
                </button>

                <div style={{ textAlign: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>¿No tienes una cuenta?</p>
                    <button
                        type="button"
                        className="btn btn-outline"
                        style={{ width: '100%' }}
                        onClick={onSwitchToRegister}
                    >
                        Crear Cuenta
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Login;
