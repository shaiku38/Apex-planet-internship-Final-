
import React, { useState, useCallback } from 'react';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import { User } from './types';

type View = 'landing' | 'auth' | 'dashboard';

const App: React.FC = () => {
  const [view, setView] = useState<View>('landing');
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = useCallback((loggedInUser: User) => {
    setUser(loggedInUser);
    setView('dashboard');
  }, []);

  const handleLogout = useCallback(() => {
    setUser(null);
    setView('landing');
  }, []);

  const navigateToAuth = useCallback(() => {
    setView('auth');
  }, []);

  const renderView = () => {
    switch (view) {
      case 'landing':
        return <LandingPage onGetStarted={navigateToAuth} />;
      case 'auth':
        return <AuthPage onLogin={handleLogin} />;
      case 'dashboard':
        return user ? <DashboardPage user={user} onLogout={handleLogout} /> : <AuthPage onLogin={handleLogin} />;
      default:
        return <LandingPage onGetStarted={navigateToAuth} />;
    }
  };

  return (
    <div className="min-h-screen">
      {renderView()}
    </div>
  );
};

export default App;
