import React from 'react';
import { Bot, Code2, Cpu, Rocket, ShieldCheck, Zap } from 'lucide-react';
import './Sections.css';

const services = [
    {
        icon: <Bot size={32} />,
        title: "Consultoría de Estrategia IA",
        description: "Define tu hoja de ruta de IA e identifica casos de uso de alto impacto para tu negocio."
    },
    {
        icon: <Code2 size={32} />,
        title: "Desarrollo de IA a Medida",
        description: "Modelos de aprendizaje automático y aplicaciones de IA adaptadas a tus especificaciones."
    },
    {
        icon: <Cpu size={32} />,
        title: "Integración de LLM",
        description: "Integra sin problemas Modelos de Lenguaje Grande como GPT-4 y Claude en tus flujos de trabajo."
    },
    {
        icon: <Zap size={32} />,
        title: "Optimización de Rendimiento",
        description: "Optimiza tus modelos de IA para velocidad, precisión y eficiencia de costos."
    },
    {
        icon: <ShieldCheck size={32} />,
        title: "Seguridad y Ética de IA",
        description: "Asegura que tus sistemas de IA sean seguros, conformes y éticamente sólidos."
    },
    {
        icon: <Rocket size={32} />,
        title: "Despliegue y Escalado",
        description: "Configuración de infraestructura robusta para manejar el crecimiento de tu aplicación de IA."
    }
];

const Services = () => {
    return (
        <section className="services-section" id="services">
            <div className="container">
                <h2 className="section-title">Nuestra Experiencia</h2>
                <p className="section-subtitle">
                    Servicios integrales de IA diseñados para acelerar tu transformación digital.
                </p>

                <div className="services-grid">
                    {services.map((service, index) => (
                        <div className="service-card" key={index}>
                            <div className="service-icon">
                                {service.icon}
                            </div>
                            <h3 className="service-title">{service.title}</h3>
                            <p className="service-description">{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
