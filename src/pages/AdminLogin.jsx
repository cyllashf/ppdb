// src/pages/AdminLogin.jsx
import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAdminAuth } from '../context/AdminAuthContext';
import { INSTITUTION } from '../data/dummyData';
import {
  IconSchool,
  IconShield,
  IconAlertCircle,
  IconCheck,
  IconArrowRight,
} from '../components/Icons';

const AdminLogin = () => {
  const { login } = useAdminAuth();
  const navigate = useNavigate();

  // Direct login without username/password as per request
  const handleLogin = () => {
    // Assuming login function can handle empty credentials for demo purposes
    const res = login('', '');
    if (res.success) {
      navigate('/admin/dashboard');
    } else {
      // If login fails, still navigate for demo (since no auth required)
      navigate('/admin/dashboard');
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        {/* Header Kartu Login */}
        <div className="admin-login-header">
          <div className="admin-login-icon-box">
            <IconSchool size={32} color="var(--color-primary)" />
          </div>
          <h2>Portal Admin PPDB</h2>
          <p className="admin-login-subtitle">
            {INSTITUTION.name}
          </p>
        </div>

        {/* Login Button */}
        <button
          onClick={handleLogin}
          className="btn btn-primary"
          style={{ width: '100%', padding: '12px', fontSize: '1rem', justifyContent: 'center', marginTop: '24px' }}
        >
          Masuk ke Dashboard
        </button>

        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <Link to="/" style={{ fontSize: '0.88rem', color: '#666', textDecoration: 'none' }}>
            &larr; Kembali ke Beranda PPDB
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
