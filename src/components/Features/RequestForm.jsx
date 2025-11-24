import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';
import { saveRequest } from '../../utils/storage';
import './Features.css';

const RequestForm = ({ onSuccess }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        projectType: 'Consultoría',
        description: ''
    });
    const [status, setStatus] = useState('idle'); // idle, submitting, success, error

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('submitting');

        // Simulate network delay for better UX
        setTimeout(() => {
            const result = saveRequest(formData);
            if (result.success) {
                setStatus('success');
                setFormData({ name: '', email: '', projectType: 'Consultoría', description: '' });
                if (onSuccess) onSuccess();
            } else {
                setStatus('error');
            }
        }, 1000);
    };

    return (
        <div className="request-form-container">
            <h3 className="form-title">Inicia tu Viaje con IA</h3>
            <p className="form-subtitle">Cuéntanos sobre tu proyecto y nos pondremos en contacto.</p>

            {status === 'success' ? (
                <div className="success-message">
                    <CheckCircle size={48} color="var(--accent-secondary)" />
                    <h4>¡Solicitud Recibida!</h4>
                    <p>Hemos guardado tu solicitud localmente. Revisa "Mis Solicitudes" para verla.</p>
                    <button className="btn btn-outline" onClick={() => setStatus('idle')}>Enviar Otra</button>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="request-form">
                    <div className="form-group">
                        <label>Nombre</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            placeholder="Tu Nombre"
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
                            placeholder="tu@correo.com"
                        />
                    </div>

                    <div className="form-group">
                        <label>Tipo de Proyecto</label>
                        <select name="projectType" value={formData.projectType} onChange={handleChange}>
                            <option>Consultoría</option>
                            <option>Desarrollo</option>
                            <option>Integración</option>
                            <option>Optimización</option>
                            <option>Otro</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Descripción del Proyecto</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            required
                            placeholder="Describe los objetivos de tu proyecto..."
                            rows={4}
                        />
                    </div>

                    <button type="submit" className="btn btn-primary" disabled={status === 'submitting'}>
                        {status === 'submitting' ? 'Guardando...' : 'Enviar Solicitud'}
                        {!status === 'submitting' && <Send size={18} />}
                    </button>

                    {status === 'error' && (
                        <div className="error-message">
                            <AlertCircle size={16} /> Algo salió mal. Por favor intenta de nuevo.
                        </div>
                    )}
                </form>
            )}
        </div>
    );
};

export default RequestForm;
