import React from 'react';

const Logo = () => {
  return (
    <div style={{
      marginBottom: '10px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center'
    }}>
      {/* Informações da Empresa */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(20px)',
        borderRadius: '12px',
        padding: '1px 5px 5px 5px',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        maxWidth: '500px',
        width: '100%'
      }}>
        {/* Imagem do Logo */}
        <div style={{
          marginTop: '-60px',
          marginBottom: '-100px',
          display: 'flex',
          justifyContent: 'center'
        }}>
          <img
            src="/logo_BHA.png"
            alt="Marca Contábil - Assessoria"
            style={{
              maxWidth: '350px',
              width: '100%',
              height: 'auto',
              filter: 'drop-shadow(0 0 20px rgba(59, 130, 246, 0.3))',
              transition: 'all 0.3s ease'
            }}
          />
        </div>

        {/* Nome da Empresa */}
        <h1 style={{
          fontSize: 'clamp(2rem, 4vw, 2.8rem)',
          fontWeight: '800',
          marginBottom: '1px',
          lineHeight: '1.1',
          background: 'linear-gradient(135deg, #ffffff 0%, #3b82f6 50%, #8b5cf6 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          fontFamily: 'Inter, Arial, sans-serif',
          letterSpacing: '-1px'
        }}>
          Marca Contábil
        </h1>

        {/* Subtítulo */}
        <h2 style={{
          fontSize: 'clamp(1.2rem, 2.5vw, 1.6rem)',
          fontWeight: '600',
          marginBottom: '1px',
          color: '#e2e8f0',
          fontFamily: 'Inter, Arial, sans-serif',
          letterSpacing: '0.5px'
        }}>
          Assessoria Empresarial
        </h2>

        {/* Informações de Contato */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}>
          {/* E-mail */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            padding: '12px 20px',
            background: 'rgba(59, 130, 246, 0.1)',
            borderRadius: '12px',
            border: '1px solid rgba(59, 130, 246, 0.2)'
          }}>
            <div style={{
              fontSize: '20px',
              color: '#3b82f6'
            }}>
              ✉️
            </div>
            <span style={{
              fontSize: 'clamp(0.9rem, 2vw, 1.1rem)',
              color: '#ffffff',
              fontWeight: '500',
              fontFamily: 'Inter, Arial, sans-serif'
            }}>
              luciano.bha@gmail.com
            </span>
          </div>

          {/* Telefone */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            padding: '12px 20px',
            background: 'rgba(34, 197, 94, 0.1)',
            borderRadius: '12px',
            border: '1px solid rgba(34, 197, 94, 0.2)'
          }}>
            <div style={{
              fontSize: '20px',
              color: '#22c55e'
            }}>
              📱
            </div>
            <span style={{
              fontSize: 'clamp(0.9rem, 2vw, 1.1rem)',
              color: '#ffffff',
              fontWeight: '500',
              fontFamily: 'Inter, Arial, sans-serif'
            }}>
              Profissional (66)9.9632-3432
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Logo;