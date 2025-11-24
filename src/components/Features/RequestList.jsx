import React, { useEffect, useState } from 'react';
import { Trash2, Clock, FileText, BarChart2, ChevronUp, ChevronDown } from 'lucide-react';
import { getRequests, deleteRequest } from '../../utils/storage';
import ProjectDashboard from './ProjectDashboard';
import './Features.css';

const RequestList = () => {
    const [requests, setRequests] = useState([]);
    const [expandedId, setExpandedId] = useState(null);

    useEffect(() => {
        loadRequests();
    }, []);

    const loadRequests = () => {
        setRequests(getRequests());
    };

    const handleDelete = (id) => {
        if (window.confirm('¿Estás seguro de que quieres eliminar esta solicitud?')) {
            deleteRequest(id);
            loadRequests();
        }
    };

    const toggleDashboard = (id) => {
        setExpandedId(expandedId === id ? null : id);
    };

    const generateDemoRequest = () => {
        const demoData = {
            id: Date.now().toString(),
            name: 'Proyecto Demo',
            email: 'demo@programador.net',
            projectType: 'Desarrollo Full Stack',
            description: 'Proyecto de demostración generado automáticamente para visualizar el dashboard.',
            timestamp: new Date().toISOString(),
            status: 'Active'
        };

        // Manually save to localStorage since we want to force an update
        // In a real app we would use the saveRequest util, but here we want to bypass the return value check for simplicity in this demo function
        // or just use the util if we imported it. We imported getRequests and deleteRequest.
        // Let's just do it manually to be safe and quick.
        const current = getRequests();
        localStorage.setItem('ai_consultancy_requests', JSON.stringify([...current, demoData]));
        loadRequests();
    };

    if (requests.length === 0) {
        return (
            <div className="empty-state">
                <FileText size={48} color="var(--text-secondary)" />
                <h3>No se encontraron solicitudes</h3>
                <p>Aún no has enviado ninguna solicitud de proyecto.</p>
                <button
                    className="btn btn-primary"
                    style={{ marginTop: '1rem' }}
                    onClick={generateDemoRequest}
                >
                    Generar Solicitud de Prueba
                </button>
            </div>
        );
    }

    return (
        <div className="request-list">
            {requests.map((req) => (
                <div key={req.id} className="request-card-wrapper">
                    <div className="request-card">
                        <div className="request-header">
                            <span className="request-type">{req.projectType}</span>
                            <span className="request-date">
                                <Clock size={14} />
                                {new Date(req.timestamp).toLocaleDateString()}
                            </span>
                        </div>

                        <h4 className="request-name">{req.name}</h4>
                        <p className="request-email">{req.email}</p>
                        <p className="request-desc">{req.description}</p>

                        <div className="request-footer">
                            <span className={`status-badge ${req.status.toLowerCase()}`}>
                                {req.status === 'Pending' ? 'Pendiente' : req.status}
                            </span>
                            <div className="request-actions">
                                <button
                                    className="btn btn-sm btn-outline"
                                    onClick={() => toggleDashboard(req.id)}
                                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.4rem 0.8rem' }}
                                >
                                    <BarChart2 size={16} />
                                    {expandedId === req.id ? 'Ocultar Seguimiento' : 'Ver Seguimiento'}
                                    {expandedId === req.id ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                                </button>
                                <button
                                    className="delete-btn"
                                    onClick={() => handleDelete(req.id)}
                                    title="Eliminar Solicitud"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    </div>

                    {expandedId === req.id && (
                        <ProjectDashboard project={req} />
                    )}
                </div>
            ))}
        </div>
    );
};

export default RequestList;
