import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import { GET_ME } from './apollo/queries';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import WishlistDetail from './pages/WishlistDetail';
import FriendsPage from './pages/FriendsPage';
import ActivityFeed from './pages/ActivityFeed';
import { Toaster } from './components/ui/sonner';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const token = localStorage.getItem('accessToken');

  const { data, loading, error } = useQuery(GET_ME, {
    skip: !token,
  });

  useEffect(() => {
    if (token && data?.me) {
      setIsAuthenticated(true);
    } else if (error) {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      setIsAuthenticated(false);
    }
  }, [token, data, error]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            isAuthenticated ? <Navigate to="/dashboard" replace /> : <AuthPage onAuth={() => setIsAuthenticated(true)} />
          }
        />
        <Route
          path="/dashboard"
          element={isAuthenticated ? <Dashboard user={data?.me} /> : <Navigate to="/" replace />}
        />
        <Route
          path="/wishlist/:id"
          element={isAuthenticated ? <WishlistDetail user={data?.me} /> : <Navigate to="/" replace />}
        />
        <Route
          path="/friends"
          element={isAuthenticated ? <FriendsPage user={data?.me} /> : <Navigate to="/" replace />}
        />
        <Route
          path="/activity"
          element={isAuthenticated ? <ActivityFeed user={data?.me} /> : <Navigate to="/" replace />}
        />
      </Routes>
      <Toaster position="top-right" />
    </>
  );
}

export default App;
