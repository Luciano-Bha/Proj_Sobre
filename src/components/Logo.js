import React from 'react';

const Logo = ({ className = "", width = 200, height = 80 }) => {
  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <svg
        width={width}
        height={height}
        viewBox="0 0 200 80"
        className={className}
        xmlns="http://www.w3.org/2000/svg"
        style={{
          filter: 'drop-shadow(0 8px 32px rgba(59, 130, 246, 0.3))',
          transition: 'all 0.3s ease'
        }}
      >
        {/* Gradiente de fundo */}
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="50%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
          <linearGradient id="textGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#e0e7ff" />
          </linearGradient>
        </defs>

        {/* Fundo com gradiente */}
        <rect width="200" height="80" rx="16" fill="url(#logoGradient)" />

        {/* Efeito de brilho */}
        <rect width="200" height="40" rx="16" fill="url(#logoGradient)" opacity="0.3" />

        Texto MCA
        <text
          x="100"
          y="38"
          textAnchor="middle"
          fill="url(#textGradient)"
          fontSize="28"
          fontWeight="900"
          fontFamily="Inter, Arial, sans-serif"
          letterSpacing="2px"
        >
          MCA
        </text>

        {/* Subtítulo */}
        <text
          x="100"
          y="58"
          textAnchor="middle"
          fill="#e0e7ff"
          fontSize="9"
          fontFamily="Inter, Arial, sans-serif"
          letterSpacing="1px"
          fontWeight="500"
        >
          CONTABILIDADE DIGITAL
        </text>

        {/* Elementos decorativos animados */}
        <circle cx="20" cy="20" r="6" fill="#ffffff" opacity="0.4">
          <animate attributeName="opacity" values="0.4;0.8;0.4" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="180" cy="60" r="4" fill="#ffffff" opacity="0.6">
          <animate attributeName="opacity" values="0.6;1;0.6" dur="1.5s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  );
};

