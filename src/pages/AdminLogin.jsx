// src/pages/AdminLogin.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAdminAuth } from '../context/AdminAuthContext';
import { usePublicData } from '../context/PublicDataContext';
import {
  IconSchool,
  IconShield,
  IconAlertCircle,
  IconEye,
  IconEyeOff,
  IconArrowRight,
} from '../components/Icons';

const AdminLogin = () => {
  const { login, isAdminLoggedIn } = useAdminAuth();
  const { institution: INSTITUTION } = usePublicData();
  const navigate = useNavigate();

  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isAdminLoggedIn) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [isAdminLoggedIn, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!username.trim()) {
      setErrorMessage('Silakan masukkan username akun admin.');
      return;
    }

    if (!password) {
      setErrorMessage('Silakan masukkan kata sandi.');
      return;
    }

    setIsLoading(true);
    try {
      const res = await login(username, password);
      if (res.success) {
        navigate('/admin/dashboard');
      } else {
        setErrorMessage(res.message || 'Username atau kata sandi tidak sesuai.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleUseDemo = (demoUsername, demoPassword) => {
    setUsername(demoUsername);
    setPassword(demoPassword);
    setErrorMessage('');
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

        {/* Informasi Akun Demo */}
        <div className="admin-demo-box">
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
            <IconShield size={16} color="#166534" />
            <strong style={{ fontSize: '0.84rem', color: '#166534' }}>Akun Demo Petugas</strong>
          </div>
          <p style={{ fontSize: '0.8rem', color: '#15803d', margin: '0 0 8px 0', lineHeight: 1.45 }}>
            Admin: <code>admin</code> / <code>admin123</code>
            <br />
            Panitia: <code>panitia</code> / <code>panitia123</code>
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => handleUseDemo('admin', 'admin123')}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--color-primary)',
                fontSize: '0.78rem',
                fontWeight: 600,
                cursor: 'pointer',
                padding: 0,
                textDecoration: 'underline'
              }}
            >
              Isi Demo Admin
            </button>
            <button
              type="button"
              onClick={() => handleUseDemo('panitia', 'panitia123')}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--color-primary)',
                fontSize: '0.78rem',
                fontWeight: 600,
                cursor: 'pointer',
                padding: 0,
                textDecoration: 'underline'
              }}
            >
              Isi Demo Panitia
            </button>
          </div>
        </div>

        {/* Pesan Error */}
        {errorMessage && (
          <div className="admin-error-box" role="alert">
            <IconAlertCircle size={18} color="#991b1b" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Form Login dengan Password */}
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label className="form-label" htmlFor="admin-username">
              Username <span className="required">*</span>
            </label>
            <input
              id="admin-username"
              type="text"
              className={`input-field ${errorMessage ? 'input-error' : ''}`}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Masukkan username admin"
              autoComplete="username"
              required
            />
          </div>

          <div className="form-group" style={{ marginBottom: '24px' }}>
            <label className="form-label" htmlFor="admin-password">
              Kata Sandi (Password) <span className="required">*</span>
            </label>
            <div className="password-input-wrapper">
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                className={`input-field ${errorMessage ? 'input-error' : ''}`}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan kata sandi"
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                title={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
              >
                {showPassword ? <IconEyeOff size={18} /> : <IconEye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={isLoading}
            style={{
              width: '100%',
              padding: '12px',
              fontSize: '1rem',
              justifyContent: 'center',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            {isLoading ? 'Memeriksa...' : (
              <>
                <span>Masuk ke Dashboard</span>
                <IconArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <Link to="/" style={{ fontSize: '0.88rem', color: '#64748b', textDecoration: 'none' }}>
            &larr; Kembali ke Beranda PPDB
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
