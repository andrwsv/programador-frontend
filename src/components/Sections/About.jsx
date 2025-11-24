import React from 'react';
import { Target, Users, Lightbulb } from 'lucide-react';
import './Sections.css';

const About = () => {
    return (
        <section className="about-section" style={{ padding: '6rem 0', background: 'var(--bg-secondary)' }}>
            <div className="container">
                <h2 className="section-title">¿Por Qué Elegirnos?</h2>
                <p className="section-subtitle">
                    Combinamos tecnología de IA de vanguardia con diseño centrado en el humano para ofrecer resultados excepcionales.
                </p>

                <div className="about-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
                    <div className="about-card" style={{ textAlign: 'center', padding: '2rem' }}>
                        <div style={{ display: 'inline-flex', padding: '1rem', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '50%', marginBottom: '1rem', color: 'var(--accent-primary)' }}>
                            <Target size={32} />
                        </div>
                        <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>Orientado a Resultados</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>Nos enfocamos en entregar resultados comerciales tangibles, no solo publicidad.</p>
                    </div>

                    <div className="about-card" style={{ textAlign: 'center', padding: '2rem' }}>
                        <div style={{ display: 'inline-flex', padding: '1rem', background: 'rgba(168, 85, 247, 0.1)', borderRadius: '50%', marginBottom: '1rem', color: 'var(--accent-secondary)' }}>
                            <Users size={32} />
                        </div>
                        <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>Equipo Experto</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>Nuestro equipo consta de investigadores de IA, científicos de datos e ingenieros full-stack.</p>
                    </div>

                    <div className="about-card" style={{ textAlign: 'center', padding: '2rem' }}>
                        <div style={{ display: 'inline-flex', padding: '1rem', background: 'rgba(236, 72, 153, 0.1)', borderRadius: '50%', marginBottom: '1rem', color: '#ec4899' }}>
                            <Lightbulb size={32} />
                        </div>
                        <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>Innovación Primero</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>Nos mantenemos a la vanguardia, aprovechando los últimos avances en IA.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
