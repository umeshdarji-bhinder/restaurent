import React, { useState } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from 'react-router-dom';

import LoginForm from './LoginForm'; 
import AdItem from './components/AdItem';

const AppContent = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('isLoggedIn') === 'true';
  });

  const location = useLocation();
  const isLoginPage = location.pathname === '/';

  const handleLogin = () => {
    setIsLoggedIn(true);
    localStorage.setItem('isLoggedIn', 'true');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('isLoggedIn');
  };

  return (
    <>
      {!isLoginPage }

      <main className="flex-grow px-4 pt-0 pb-4">
        <Routes>
          <Route
            path="/"
            element={
              isLoggedIn ? (
                <Navigate to="/invoice" replace />
              ) : (
                <LoginForm onLogin={handleLogin} />
              )
            }
          />
          <Route
            path="/add-item"
            element={
              isLoggedIn ? (
                <AdItem />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />
        </Routes>
      </main>

      {!isLoginPage}
    </>
  );
};

const App = () => (
  <Router>
    <AppContent />
  </Router>
);

export default App;

