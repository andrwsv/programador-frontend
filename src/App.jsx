import React, { useState, useEffect } from 'react';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import Hero from './components/Sections/Hero';
import Services from './components/Sections/Services';
import About from './components/Sections/About';
import RequestForm from './components/Features/RequestForm';
import RequestList from './components/Features/RequestList';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import { isAuthenticated, logout } from './utils/auth';
import { LogOut } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  useEffect(() => {
    setIsLoggedIn(isAuthenticated());
  }, [activeTab]);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setShowRegister(false);
  };

  const handleLogout = () => {
    logout();
    setIsLoggedIn(false);
    setActiveTab('home');
  };

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      setActiveTab('home');
      setTimeout(() => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <>
            <Hero setActiveTab={setActiveTab} onStartClick={scrollToContact} />
            <Services />
            <About />
            <section id="contact" style={{ padding: '6rem 0' }}>
              <div className="container">
                <RequestForm onSuccess={() => setActiveTab('requests')} />
              </div>
            </section>
          </>
        );
      case 'services':
        return (
          <>
            <div style={{ paddingTop: '80px' }}>
              <Services />
            </div>
            <section id="contact" style={{ padding: '6rem 0' }}>
              <div className="container">
                <RequestForm onSuccess={() => setActiveTab('requests')} />
              </div>
            </section>
          </>
        );
      case 'requests':
        return (
          <div className="container" style={{ paddingTop: '120px', minHeight: '80vh', paddingBottom: '4rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <div>
                <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>Mis Solicitudes</h2>
                <p className="section-subtitle" style={{ margin: 0, textAlign: 'left' }}>
                  Gestiona las consultas y el estado de tus proyectos.
                </p>
              </div>
              {isLoggedIn && (
                <button className="btn btn-outline" onClick={handleLogout}>
                  Cerrar Sesión <LogOut size={16} />
                </button>
              )}
            </div>

            {isLoggedIn ? (
              <RequestList />
            ) : showRegister ? (
              <Register
                onRegisterSuccess={handleLoginSuccess}
                onSwitchToLogin={() => setShowRegister(false)}
              />
            ) : (
              <Login
                onLoginSuccess={handleLoginSuccess}
                onSwitchToRegister={() => setShowRegister(true)}
              />
            )}
          </div>
        );
      default:
        return <Hero setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="app">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      <main>
        {renderContent()}
      </main>
      <Footer />
    </div>
  );
}

export default App;
