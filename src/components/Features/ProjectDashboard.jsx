import React from 'react';
import { CheckCircle, Circle, Clock, Activity, Calendar } from 'lucide-react';
import './Features.css';

const ProjectDashboard = ({ project }) => {
    // Mock data for demonstration
    const mockData = {
        progress: 65,
        status: 'En Desarrollo',
        startDate: '2023-11-01',
        estimatedEnd: '2023-12-15',
        phases: [
            { name: 'Descubrimiento', status: 'completed', date: '1 Nov' },
            { name: 'Diseño', status: 'completed', date: '10 Nov' },
            { name: 'Desarrollo', status: 'active', date: 'En progreso' },
            { name: 'Pruebas', status: 'pending', date: 'Est. 5 Dic' },
            { name: 'Despliegue', status: 'pending', date: 'Est. 15 Dic' }
        ],
        activities: [
            { id: 1, text: 'Inicio del desarrollo frontend', date: 'Hace 2 horas', icon: <Activity size={16} /> },
            { id: 2, text: 'Aprobación de prototipos de diseño', date: 'Ayer', icon: <CheckCircle size={16} /> },
            { id: 3, text: 'Reunión de kickoff realizada', date: 'Hace 1 semana', icon: <Calendar size={16} /> }
        ]
    };

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <div>
                    <h4 className="dashboard-title">Seguimiento: {project.name || 'Proyecto Demo'}</h4>
                    <p className="dashboard-subtitle">ID: {project.id ? project.id.slice(0, 8) : 'DEMO-123'}</p>
                </div>
                <div className="status-badge active">
                    {mockData.status}
                </div>
            </div>

            {/* Progress Bar */}
            <div className="progress-section">
                <div className="progress-label">
                    <span>Progreso General</span>
                    <span>{mockData.progress}%</span>
                </div>
                <div className="progress-bar-bg">
                    <div
                        className="progress-bar-fill"
                        style={{ width: `${mockData.progress}%` }}
                    ></div>
                </div>
            </div>

            {/* Timeline */}
            <div className="timeline-section">
                <h5 className="section-header">Línea de Tiempo</h5>
                <div className="timeline">
                    {mockData.phases.map((phase, index) => (
                        <div key={index} className={`timeline-item ${phase.status}`}>
                            <div className="timeline-marker">
                                {phase.status === 'completed' ? (
                                    <CheckCircle size={20} />
                                ) : phase.status === 'active' ? (
                                    <Activity size={20} />
                                ) : (
                                    <Circle size={20} />
                                )}
                            </div>
                            <div className="timeline-content">
                                <span className="phase-name">{phase.name}</span>
                                <span className="phase-date">{phase.date}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Recent Activity */}
            <div className="activity-section">
                <h5 className="section-header">Actividad Reciente</h5>
                <div className="activity-list">
                    {mockData.activities.map((activity) => (
                        <div key={activity.id} className="activity-item">
                            <div className="activity-icon">
                                {activity.icon}
                            </div>
                            <div className="activity-details">
                                <p className="activity-text">{activity.text}</p>
                                <span className="activity-date">{activity.date}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProjectDashboard;
