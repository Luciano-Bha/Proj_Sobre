import React from 'react';

export default function ModernMenu() {
  return (
    <nav style={navStyle}>
      <a href="#sobre" style={linkStyle}>Sobre</a>
      <a href="#servicos" style={linkStyle}>Serviços</a>
      <a href="#contato" style={linkStyle}>Contato</a>
    </nav>
  );
}

const navStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100%',
  background: 'rgba(24,28,35,0.95)',
  display: 'flex',
  justifyContent: 'center',
  gap: 32,
  padding: '18px 0 10px 0',
  zIndex: 100,
  boxShadow: '0 2px 12px rgba(0,0,0,0.10)'
};

const linkStyle = {
  color: '#F4F6FA',
  fontWeight: 600,
  fontSize: 18,
  letterSpacing: 1,
  textDecoration: 'none',
  padding: '8px 20px',
  borderRadius: 8,
  transition: 'background 0.2s',
  background: 'transparent',
};
