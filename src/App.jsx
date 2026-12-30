// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Registration from './pages/Registration.jsx';
import Announcements from './pages/Announcements.jsx';
import AdminLogin from './pages/AdminLogin.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import { PublicDataProvider } from './context/PublicDataContext.jsx';
import { AdminAuthProvider } from './context/AdminAuthContext.jsx';
import { AdminDataProvider } from './context/AdminDataContext.jsx';
import './styles/admin.css';

const App = () => {
  return (
    <PublicDataProvider>
      <AdminAuthProvider>
        <AdminDataProvider>
          <Router>
            <Routes>
              {/* Rute Khusus Admin Dashboard (Tanpa Header/Footer Publik) */}
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />

              {/* Rute Publik & Login Admin dengan Header & Footer */}
              <Route
                path="*"
                element={
                  <div className="app-container">
                    <Header />
                    <main className="main-content">
                      <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/registration" element={<Registration />} />
                        <Route path="/status" element={<Navigate to="/" replace />} />
                        <Route path="/announcements" element={<Announcements />} />
                        <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
                        <Route path="/admin/login" element={<AdminLogin />} />
                        {/* fallback to home */}
                        <Route path="*" element={<Navigate to="/" replace />} />
                      </Routes>
                    </main>
                    <Footer />
                  </div>
                }
              />
            </Routes>
          </Router>
        </AdminDataProvider>
      </AdminAuthProvider>
    </PublicDataProvider>
  );
};

export default App;
