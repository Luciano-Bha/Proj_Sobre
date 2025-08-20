import React from 'react';

export default function ServiceIcon({ name }) {
  // Ícones SVG simples para cada serviço
  switch (name) {
    case 'Abertura e Encerramento Empresa':
      return <span style={iconStyle}>🏢</span>;
    case 'Planejamento Tributário':
      return <span style={iconStyle}>📊</span>;
    case 'Desenvolvimento de Software':
      return <span style={iconStyle}>💻</span>;
    case 'Contabilidade Cartorial':
      return <span style={iconStyle}>📑</span>;
    case 'Gestão Gado':
      return <span style={iconStyle}>🐄</span>;
    case 'Gestão Financeira':
      return <span style={iconStyle}>💰</span>;
    default:
      return <span style={iconStyle}>✔️</span>;
  }
}

const iconStyle = {
  fontSize: 28,
  marginRight: 12,
  verticalAlign: 'middle',
};
