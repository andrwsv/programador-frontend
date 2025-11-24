import React from 'react';
import { BrainCircuit, Menu, X } from 'lucide-react';
import './Layout.css';

const Header = ({ activeTab, setActiveTab }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const navItems = [
    { id: 'home', label: 'Inicio' },
    { id: 'services', label: 'Servicios' },
    { id: 'requests', label: 'Mis Solicitudes' },
  ];

  return (
    <header className="header">
      <div className="container header-content">
        <div className="logo" onClick={() => setActiveTab('home')}>
          <BrainCircuit size={32} color="var(--accent-primary)" />
          <span>programador.net</span>
        </div>

        <nav className={`nav-menu ${isMenuOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-link ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => {
                setActiveTab(item.id);
                setIsMenuOpen(false);
              }}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button
          className="mobile-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
};

export default Header;
