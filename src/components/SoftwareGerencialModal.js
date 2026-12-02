import React from 'react';

const fonte = 'Inter, Arial, sans-serif';

const Projeto = ({ icone, titulo, cor, gradiente, fundo, borda, descricao: descricaoTela, descricaoCelular, itens, m }) => {
  const descricao = m && descricaoCelular !== undefined ? descricaoCelular : descricaoTela;
  return (
  <div style={{
    marginBottom: m ? '10px' : '32px',
    padding: m ? '14px' : '32px',
    background: fundo,
    borderRadius: m ? '14px' : '20px',
    border: `1px solid ${borda}`
  }}>
    <div style={{ display: 'flex', alignItems: 'center', marginBottom: m ? '8px' : '20px' }}>
      <div style={{
        fontSize: m ? '20px' : '32px',
        marginRight: m ? '10px' : '16px',
        padding: m ? '8px' : '16px',
        background: gradiente,
        borderRadius: m ? '10px' : '16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {icone}
      </div>
      <h3 style={{ fontSize: m ? '16px' : '22px', fontWeight: '700', color: cor, fontFamily: fonte, margin: 0, lineHeight: 1.25 }}>
        {titulo}
      </h3>
    </div>

    {descricao && (
      <p style={{
        fontSize: m ? '13px' : '16px',
        color: '#e2e8f0',
        lineHeight: m ? '1.45' : '1.7',
        fontFamily: fonte,
        margin: itens ? (m ? '0 0 10px 0' : '0 0 20px 0') : 0
      }}>
        {descricao}
      </p>
    )}

    {itens && (
      <div style={{
        display: 'grid',
        gridTemplateColumns: m ? '1fr 1fr' : 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: m ? '6px' : '12px'
      }}>
        {itens.filter((item) => !(m && item.soTela)).map((item, i) => (
          <div key={i} style={{
            gridColumn: m && item.largo && !item.textoCelular ? '1 / -1' : 'auto',
            display: 'flex',
            alignItems: 'flex-start',
            gap: m ? '6px' : '10px',
            padding: m ? '8px' : '14px 16px',
            background: 'rgba(255, 255, 255, 0.04)',
            borderRadius: m ? '10px' : '12px',
            border: '1px solid rgba(255, 255, 255, 0.08)'
          }}>
            <span style={{ fontSize: m ? '15px' : '20px', lineHeight: '1.4' }}>{item.icone}</span>
            <span style={{ fontSize: m ? '12px' : '15px', color: '#e2e8f0', lineHeight: m ? '1.3' : '1.5', fontFamily: fonte }}>
              {m && item.textoCelular ? item.textoCelular : item.texto}
            </span>
          </div>
        ))}
      </div>
    )}
  </div>
  );
};

const SoftwareGerencialModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  const m = typeof window !== 'undefined' && window.innerWidth < 768;

  const gestaoRural = [
    { icone: '📤', texto: 'Contas a pagar' },
    { icone: '📥', texto: 'Contas a receber' },
    { icone: '🔄', texto: 'Integração com o caixa', textoCelular: 'Integração com caixa' },
    { icone: '📒', texto: 'Livro Caixa' },
    { icone: '🏛️', texto: 'Geração do arquivo do Livro Caixa Digital do Produtor Rural (LCDPR) para a Receita Federal', largo: true, textoCelular: 'Arquivo LCDPR (Receita)' },
    { icone: '📈', texto: 'DRE – Demonstrativo do Resultado', textoCelular: 'DRE' },
    { icone: '⚖️', texto: 'Demonstrativo comparando o gerencial, o fiscal e o particular', largo: true, textoCelular: 'Gerencial x fiscal x particular' }
  ];

  const holding = [
    { icone: '👨‍👩‍👧', texto: 'Holding familiar' },
    { icone: '🏢', texto: 'Holding imobiliária' },
    { icone: '🏠', texto: 'Imóveis e bens móveis', textoCelular: 'Imóveis e móveis' },
    { icone: '⚖️', texto: 'Segurança jurídica e legal', textoCelular: 'Segurança jurídica' },
    { icone: '🔑', texto: 'Controle total nas mãos do empresário, sem depender de terceiros', largo: true, soTela: true }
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
        padding: m ? '0' : '20px',
        animation: 'fadeIn 0.3s ease-out'
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: 'linear-gradient(135deg, rgba(15, 15, 35, 0.95) 0%, rgba(26, 26, 46, 0.95) 100%)',
          backdropFilter: 'blur(20px)',
          borderRadius: m ? '0' : '24px',
          padding: m ? '16px 14px' : '40px',
          maxWidth: '900px',
          width: '100%',
          height: m ? '100dvh' : 'auto',
          maxHeight: m ? '100dvh' : '85vh',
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
            top: m ? '10px' : '20px',
            right: m ? '10px' : '20px',
            background: 'rgba(255, 255, 255, 0.1)',
            border: 'none',
            borderRadius: '50%',
            width: m ? '34px' : '40px',
            height: m ? '34px' : '40px',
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
        <div style={{ textAlign: 'center', marginBottom: m ? '12px' : '40px', padding: m ? '0 30px' : 0 }}>
          <div style={{ fontSize: m ? '26px' : '48px', marginBottom: m ? '4px' : '16px' }}>💻</div>
          <h2 style={{
            fontSize: m ? '1.15rem' : '2.2rem',
            lineHeight: 1.2,
            fontWeight: '800',
            color: '#ffffff',
            marginBottom: m ? '6px' : '8px',
            fontFamily: fonte,
            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Desenvolvimento de Software para Área Gerencial
          </h2>
          <div style={{
            width: m ? '70px' : '120px',
            height: m ? '3px' : '4px',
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
          descricaoCelular=""
          itens={gestaoRural}
          m={m}
        />

        <Projeto
          icone="🏛️"
          titulo="Gestão de Holding"
          cor="#f59e0b"
          gradiente="linear-gradient(135deg, #f59e0b, #ef4444)"
          fundo="rgba(245, 158, 11, 0.1)"
          borda="rgba(245, 158, 11, 0.2)"
          descricao="Solução para a gestão de holdings familiares e imobiliárias, que garante ao empresário segurança patrimonial e jurídica sobre seus bens imóveis e móveis, com controle total do patrimônio e independência de terceiros."
          descricaoCelular="Segurança patrimonial e jurídica, com controle total nas mãos do empresário."
          itens={holding}
          m={m}
        />

        <Projeto
          icone="🧾"
          titulo="Emissor de Nota Fiscal de Serviço (NFS-e)"
          cor="#8b5cf6"
          gradiente="linear-gradient(135deg, #8b5cf6, #3b82f6)"
          fundo="rgba(139, 92, 246, 0.1)"
          borda="rgba(139, 92, 246, 0.2)"
          descricao="Emissão pelo Padrão Nacional, com certificado digital A1."
          m={m}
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
