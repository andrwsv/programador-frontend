import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import './Sections.css';

const Hero = ({ setActiveTab, onStartClick }) => {
    return (
        <section className="hero-section">
            <div className="hero-background">
                <div className="glow-orb orb-1"></div>
                <div className="glow-orb orb-2"></div>
            </div>

            <div className="container hero-content">
                <div className="hero-badge">
                    <Sparkles size={16} />
                    <span>Desarrollo de IA de Nueva Generación</span>
                </div>

                <h1 className="hero-title">
                    Construye el Futuro con <br />
                    <span className="gradient-text">Soluciones Inteligentes</span>
                </h1>

                <p className="hero-subtitle">
                    Te ayudamos a conceptualizar, construir y desplegar potentes aplicaciones de IA.
                    Desde integraciones simples hasta redes neuronales complejas, somos tus socios en innovación.
                </p>

                <div className="hero-actions">
                    <button
                        className="btn btn-primary"
                        onClick={onStartClick || (() => setActiveTab('requests'))}
                    >
                        Inicia tu Proyecto <ArrowRight size={20} />
                    </button>
                    <button
                        className="btn btn-outline"
                        onClick={() => setActiveTab('services')}
                    >
                        Explorar Servicios
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
