import React from 'react';

const FormacaoModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const formacaoData = {
    mba: {
      titulo: "MBA em Holding e Planejamento Societário",
      instituicao: "EBPÓS – Escola Brasileira de Pós Graduação",
      ano: "2024"
    },
    posGraduacao: {
      titulo: "Pós-Graduação em Administração Estratégica em Finanças",
      instituicao: "Faculdade do Sul de Mato Grosso, CESUR",
      ano: "2007/2008"
    },
    graduacoes: [
      {
        titulo: "Ciências Contábeis",
        instituicao: "Faculdade do Sul de Mato Grosso, CESUR",
        ano: "2007/2008"
      },
      {
        titulo: "Administração de Empresas",
        instituicao: "Faculdade do Sul de Mato Grosso, CESUR",
        ano: "2005/2006"
      }
    ],
    tecnico: {
      titulo: "Técnico em Contabilidade",
      instituicao: "Colégio Armstrong – Minas Gerais",
      ano: "Concluído em 23/12/1994"
    }
  };

  return (
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        backdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10000,
        padding: '20px',
        animation: 'fadeIn 0.3s ease-out'
      }}
      onClick={onClose}
    >
      <div 
        style={{
          background: 'linear-gradient(135deg, rgba(15, 15, 35, 0.95) 0%, rgba(26, 26, 46, 0.95) 100%)',
          backdropFilter: 'blur(20px)',
          borderRadius: '24px',
          padding: '40px',
          maxWidth: '700px',
          width: '100%',
          maxHeight: '80vh',
          overflowY: 'auto',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
          position: 'relative',
          animation: 'slideUp 0.3s ease-out'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Botão de fechar */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'rgba(255, 255, 255, 0.1)',
            border: 'none',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: '#ffffff',
            fontSize: '20px',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'rgba(239, 68, 68, 0.2)';
            e.target.style.transform = 'scale(1.1)';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'rgba(255, 255, 255, 0.1)';
            e.target.style.transform = 'scale(1)';
          }}
        >
          ×
        </button>

        {/* Título */}
        <div style={{
          textAlign: 'center',
          marginBottom: '40px'
        }}>
          <h2 style={{
            fontSize: '2.5rem',
            fontWeight: '800',
            color: '#ffffff',
            marginBottom: '8px',
            fontFamily: 'Inter, Arial, sans-serif',
            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Formação Acadêmica
          </h2>
          <div style={{
            width: '80px',
            height: '4px',
            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
            margin: '0 auto',
            borderRadius: '2px'
          }} />
        </div>

        {/* MBA */}
        <div style={{
          marginBottom: '32px',
          padding: '24px',
          background: 'rgba(59, 130, 246, 0.1)',
          borderRadius: '16px',
          border: '1px solid rgba(59, 130, 246, 0.2)'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '16px'
          }}>
            <div style={{
              fontSize: '24px',
              marginRight: '12px',
              padding: '12px',
              background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              🎓
            </div>
            <h3 style={{
              fontSize: '20px',
              fontWeight: '700',
              color: '#3b82f6',
              fontFamily: 'Inter, Arial, sans-serif',
              margin: 0
            }}>
              MBA
            </h3>
          </div>
          <h4 style={{
            fontSize: '18px',
            fontWeight: '600',
            color: '#ffffff',
            marginBottom: '8px',
            fontFamily: 'Inter, Arial, sans-serif'
          }}>
            {formacaoData.mba.titulo}
          </h4>
          <p style={{
            fontSize: '16px',
            color: '#94a3b8',
            marginBottom: '4px',
            fontFamily: 'Inter, Arial, sans-serif'
          }}>
            {formacaoData.mba.instituicao}
          </p>
          <p style={{
            fontSize: '14px',
            color: '#3b82f6',
            fontWeight: '600',
            fontFamily: 'Inter, Arial, sans-serif'
          }}>
            {formacaoData.mba.ano}
          </p>
        </div>

        {/* Pós-Graduação */}
        <div style={{
          marginBottom: '32px',
          padding: '24px',
          background: 'rgba(139, 92, 246, 0.1)',
          borderRadius: '16px',
          border: '1px solid rgba(139, 92, 246, 0.2)'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '16px'
          }}>
            <div style={{
              fontSize: '24px',
              marginRight: '12px',
              padding: '12px',
              background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              📚
            </div>
            <h3 style={{
              fontSize: '20px',
              fontWeight: '700',
              color: '#8b5cf6',
              fontFamily: 'Inter, Arial, sans-serif',
              margin: 0
            }}>
              Pós-Graduação
            </h3>
          </div>
          <h4 style={{
            fontSize: '18px',
            fontWeight: '600',
            color: '#ffffff',
            marginBottom: '8px',
            fontFamily: 'Inter, Arial, sans-serif'
          }}>
            {formacaoData.posGraduacao.titulo}
          </h4>
          <p style={{
            fontSize: '16px',
            color: '#94a3b8',
            marginBottom: '4px',
            fontFamily: 'Inter, Arial, sans-serif'
          }}>
            {formacaoData.posGraduacao.instituicao}
          </p>
          <p style={{
            fontSize: '14px',
            color: '#8b5cf6',
            fontWeight: '600',
            fontFamily: 'Inter, Arial, sans-serif'
          }}>
            {formacaoData.posGraduacao.ano}
          </p>
        </div>

        {/* Graduações */}
        <div style={{
          padding: '24px',
          background: 'rgba(6, 182, 212, 0.1)',
          borderRadius: '16px',
          border: '1px solid rgba(6, 182, 212, 0.2)'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '20px'
          }}>
            <div style={{
              fontSize: '24px',
              marginRight: '12px',
              padding: '12px',
              background: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              🎯
            </div>
            <h3 style={{
              fontSize: '20px',
              fontWeight: '700',
              color: '#06b6d4',
              fontFamily: 'Inter, Arial, sans-serif',
              margin: 0
            }}>
              Graduação
            </h3>
          </div>
          
          {formacaoData.graduacoes.map((graduacao, index) => (
            <div key={index} style={{
              marginBottom: index < formacaoData.graduacoes.length - 1 ? '20px' : '0',
              paddingBottom: index < formacaoData.graduacoes.length - 1 ? '20px' : '0',
              borderBottom: index < formacaoData.graduacoes.length - 1 ? '1px solid rgba(255, 255, 255, 0.1)' : 'none'
            }}>
              <h4 style={{
                fontSize: '18px',
                fontWeight: '600',
                color: '#ffffff',
                marginBottom: '8px',
                fontFamily: 'Inter, Arial, sans-serif'
              }}>
                {graduacao.titulo}
              </h4>
              <p style={{
                fontSize: '16px',
                color: '#94a3b8',
                marginBottom: '4px',
                fontFamily: 'Inter, Arial, sans-serif'
              }}>
                {graduacao.instituicao}
              </p>
              <p style={{
                fontSize: '14px',
                color: '#06b6d4',
                fontWeight: '600',
                fontFamily: 'Inter, Arial, sans-serif'
              }}>
                {graduacao.ano}
              </p>
            </div>
          ))}
        </div>

        {/* Curso Técnico */}
        <div style={{
          marginTop: '32px',
          padding: '24px',
          background: 'rgba(16, 185, 129, 0.1)',
          borderRadius: '16px',
          border: '1px solid rgba(16, 185, 129, 0.2)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
            <div style={{
              fontSize: '24px',
              marginRight: '12px',
              padding: '12px',
              background: 'linear-gradient(135deg, #10b981, #06b6d4)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              📊
            </div>
            <h3 style={{
              fontSize: '20px',
              fontWeight: '700',
              color: '#10b981',
              fontFamily: 'Inter, Arial, sans-serif',
              margin: 0
            }}>
              Curso Técnico
            </h3>
          </div>
          <h4 style={{
            fontSize: '18px',
            fontWeight: '600',
            color: '#ffffff',
            marginBottom: '8px',
            fontFamily: 'Inter, Arial, sans-serif'
          }}>
            {formacaoData.tecnico.titulo}
          </h4>
          <p style={{
            fontSize: '16px',
            color: '#94a3b8',
            marginBottom: '4px',
            fontFamily: 'Inter, Arial, sans-serif'
          }}>
            {formacaoData.tecnico.instituicao}
          </p>
          <p style={{
            fontSize: '14px',
            color: '#10b981',
            fontWeight: '600',
            fontFamily: 'Inter, Arial, sans-serif'
          }}>
            {formacaoData.tecnico.ano}
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </div>
  );
};

export default FormacaoModal;