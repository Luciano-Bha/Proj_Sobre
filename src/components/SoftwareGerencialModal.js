import React from 'react';

const fonte = 'Inter, Arial, sans-serif';

const Projeto = ({ icone, titulo, cor, gradiente, fundo, borda, descricao, itens }) => (
  <div style={{
    marginBottom: '32px',
    padding: '32px',
    background: fundo,
    borderRadius: '20px',
    border: `1px solid ${borda}`
  }}>
    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
      <div style={{
        fontSize: '32px',
        marginRight: '16px',
        padding: '16px',
        background: gradiente,
        borderRadius: '16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {icone}
      </div>
      <h3 style={{ fontSize: '22px', fontWeight: '700', color: cor, fontFamily: fonte, margin: 0 }}>
        {titulo}
      </h3>
    </div>

    {descricao && (
      <p style={{
        fontSize: '16px',
        color: '#e2e8f0',
        lineHeight: '1.7',
        fontFamily: fonte,
        margin: itens ? '0 0 20px 0' : 0
      }}>
        {descricao}
      </p>
    )}

    {itens && (
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '12px'
      }}>
        {itens.map((item, i) => (
          <div key={i} style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '10px',
            padding: '14px 16px',
            background: 'rgba(255, 255, 255, 0.04)',
            borderRadius: '12px',
            border: '1px solid rgba(255, 255, 255, 0.08)'
          }}>
            <span style={{ fontSize: '20px', lineHeight: '1.4' }}>{item.icone}</span>
            <span style={{ fontSize: '15px', color: '#e2e8f0', lineHeight: '1.5', fontFamily: fonte }}>
              {item.texto}
            </span>
          </div>
        ))}
      </div>
    )}
  </div>
);

const SoftwareGerencialModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const gestaoRural = [
    { icone: '📤', texto: 'Contas a pagar' },
    { icone: '📥', texto: 'Contas a receber' },
    { icone: '🔄', texto: 'Integração com o caixa' },
    { icone: '📒', texto: 'Livro Caixa' },
    { icone: '🏛️', texto: 'Geração do arquivo do Livro Caixa Digital do Produtor Rural (LCDPR) para a Receita Federal' },
    { icone: '📈', texto: 'DRE – Demonstrativo do Resultado do Exercício' },
    { icone: '⚖️', texto: 'Demonstrativo comparando o gerencial, o fiscal e o particular' }
  ];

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
          maxWidth: '900px',
          width: '100%',
          maxHeight: '85vh',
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
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>💻</div>
          <h2 style={{
            fontSize: '2.2rem',
            fontWeight: '800',
            color: '#ffffff',
            marginBottom: '8px',
            fontFamily: fonte,
            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Desenvolvimento de Software para Área Gerencial
          </h2>
          <div style={{
            width: '120px',
            height: '4px',
            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
            margin: '0 auto',
            borderRadius: '2px'
          }} />
        </div>

        <Projeto
          icone="🌾"
          titulo="Controle Financeiro para Gestão Rural"
          cor="#10b981"
          gradiente="linear-gradient(135deg, #10b981, #06b6d4)"
          fundo="rgba(16, 185, 129, 0.1)"
          borda="rgba(16, 185, 129, 0.2)"
          descricao="Sistema completo para a gestão financeira das fazendas, do lançamento no caixa até os relatórios exigidos pela Receita Federal."
          itens={gestaoRural}
        />

        <Projeto
          icone="🧾"
          titulo="Emissor de Nota Fiscal de Serviço (NFS-e)"
          cor="#8b5cf6"
          gradiente="linear-gradient(135deg, #8b5cf6, #3b82f6)"
          fundo="rgba(139, 92, 246, 0.1)"
          borda="rgba(139, 92, 246, 0.2)"
          descricao="Emissão pelo Padrão Nacional, com certificado digital A1."
        />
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

export default SoftwareGerencialModal;
