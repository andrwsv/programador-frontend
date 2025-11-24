import React, { useState } from 'react';
import { UserPlus, ArrowLeft } from 'lucide-react';
import { register } from '../../utils/auth';
import '../Features/Features.css';

const Register = ({ onRegisterSuccess, onSwitchToLogin }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError('Las contraseñas no coinciden');
            return;
        }

        const result = register({
            name: formData.name,
            email: formData.email,
            password: formData.password
        });

        if (result.success) {
            onRegisterSuccess();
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
                    background: 'rgba(168, 85, 247, 0.1)',
                    borderRadius: '50%',
                    marginBottom: '1rem',
                    color: 'var(--accent-secondary)'
                }}>
                    <UserPlus size={32} />
                </div>
                <h3 className="form-title">Crear Cuenta</h3>
                <p className="form-subtitle">Únete a nosotros para gestionar tus proyectos de IA.</p>
            </div>

            <form onSubmit={handleSubmit} className="request-form">
                <div className="form-group">
                    <label>Nombre Completo</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Juan Pérez"
                    />
                </div>

                <div className="form-group">
                    <label>Correo Electrónico</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="juan@ejemplo.com"
                    />
                </div>

                <div className="form-group">
                    <label>Contraseña</label>
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        placeholder="Min 8 caracteres, A-Z, a-z, 0-9"
                    />
                    <small style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', display: 'block', marginTop: '0.25rem' }}>
                        Debe contener mayúsculas, minúsculas y números. Sin caracteres especiales.
                    </small>
                </div>

                <div className="form-group">
                    <label>Confirmar Contraseña</label>
                    <input
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        required
                        placeholder="Confirma tu contraseña"
                    />
                </div>

                {error && (
                    <div className="error-message" style={{ marginBottom: '1rem' }}>
                        {error}
                    </div>
                )}

                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginBottom: '1rem' }}>
                    Registrarse
                </button>

                <button
                    type="button"
                    className="btn btn-outline"
                    style={{ width: '100%' }}
                    onClick={onSwitchToLogin}
                >
                    <ArrowLeft size={16} /> Volver al Inicio de Sesión
                </button>
            </form>
        </div>
    );
};

export default Register;
