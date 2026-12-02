import React from 'react';

// ---------- Versão compacta para celular (cabe em uma tela) ----------
const fonteC = 'Inter, Arial, sans-serif';

const BlocoC = ({ icone, titulo, cor, gradiente, fundo, borda, texto, children }) => (
  <div style={{
    marginBottom: '10px',
    padding: '12px',
    background: fundo,
    borderRadius: '14px',
    border: `1px solid ${borda}`
  }}>
    <div style={{ display: 'flex', alignItems: 'center', marginBottom: texto || children ? '8px' : 0 }}>
      <div style={{
        fontSize: '18px',
        marginRight: '10px',
        padding: '7px',
        background: gradiente,
        borderRadius: '10px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {icone}
      </div>
      <h3 style={{ fontSize: '15px', fontWeight: '700', color: cor, fontFamily: fonteC, margin: 0, lineHeight: 1.25 }}>
        {titulo}
      </h3>
    </div>
    {texto && (
      <p style={{ fontSize: '12.5px', color: '#e2e8f0', lineHeight: 1.45, fontFamily: fonteC, margin: children ? '0 0 8px 0' : 0 }}>
        {texto}
      </p>
    )}
    {children}
  </div>
);

const ItemC = ({ icone, texto, destaque }) => (
  <div style={{
    display: 'flex',
    alignItems: 'flex-start',
    gap: '6px',
    padding: '7px 8px',
    background: 'rgba(255, 255, 255, 0.04)',
    borderRadius: '10px',
    border: '1px solid rgba(255, 255, 255, 0.08)'
  }}>
    <span style={{ fontSize: '14px', lineHeight: 1.35 }}>{icone}</span>
    <span style={{ fontSize: '12px', color: '#e2e8f0', lineHeight: 1.3, fontFamily: fonteC }}>
      {destaque && <strong style={{ color: '#ffffff' }}>{destaque} </strong>}
      {texto}
    </span>
  </div>
);

const CartorialCelular = ({ onClose }) => (
  <div
    style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      zIndex: 10000
    }}
    onClick={onClose}
  >
    <div
      style={{
        background: 'linear-gradient(135deg, rgba(15, 15, 35, 0.98) 0%, rgba(26, 26, 46, 0.98) 100%)',
        height: '100dvh',
        overflowY: 'auto',
        padding: '16px 14px',
        position: 'relative'
      }}
      onClick={(e) => e.stopPropagation()}
    >
      <button
        onClick={onClose}
        style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          background: 'rgba(255, 255, 255, 0.1)',
          border: 'none',
          borderRadius: '50%',
          width: '34px',
          height: '34px',
          color: '#ffffff',
          fontSize: '20px'
        }}
      >
        ×
      </button>

      <div style={{ textAlign: 'center', marginBottom: '12px', padding: '0 30px' }}>
        <div style={{ fontSize: '26px', marginBottom: '4px' }}>📋</div>
        <h2 style={{
          fontSize: '1.25rem',
          lineHeight: 1.2,
          fontWeight: '800',
          fontFamily: fonteC,
          margin: '0 0 6px 0',
          background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          Contabilidade Cartorial
        </h2>
        <div style={{ width: '70px', height: '3px', background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)', margin: '0 auto', borderRadius: '2px' }} />
      </div>

      <BlocoC
        icone="⭐"
        titulo="Mais de 20 anos em atividade cartorial"
        cor="#3b82f6"
        gradiente="linear-gradient(135deg, #3b82f6, #8b5cf6)"
        fundo="rgba(59, 130, 246, 0.1)"
        borda="rgba(59, 130, 246, 0.2)"
        texto="Conhecimento profundo das rotinas, normas e desafios do setor, com foco na segurança dos processos contábeis e fiscais dos tabeliães."
      />

      <BlocoC
        icone="💻"
        titulo="Sistema contábil completo para cartórios"
        cor="#8b5cf6"
        gradiente="linear-gradient(135deg, #8b5cf6, #06b6d4)"
        fundo="rgba(139, 92, 246, 0.1)"
        borda="rgba(139, 92, 246, 0.2)"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <ItemC icone="🔗" destaque="Integração com o e-CAC:" texto="Carnê-Leão, ISSQN e outras obrigações geradas e enviadas no prazo." />
          <ItemC icone="🛡️" destaque="Segurança:" texto="escrituração correta dos atos, sem inconsistências e com menos risco de multas." />
          <ItemC icone="📊" destaque="Relatórios:" texto="fecham com as exigências do Tribunal de Contas e da Receita Federal." />
        </div>
      </BlocoC>

      <BlocoC
        icone="🎯"
        titulo="Benefícios"
        cor="#22c55e"
        gradiente="linear-gradient(135deg, #22c55e, #16a34a)"
        fundo="rgba(34, 197, 94, 0.1)"
        borda="rgba(34, 197, 94, 0.2)"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <ItemC icone="✅" destaque="Confiança:" texto="contabilidade em dia e conforme a legislação." />
          <ItemC icone="⚡" destaque="Eficiência:" texto="menos trabalho manual e burocracia." />
          <ItemC icone="🔍" destaque="Transparência:" texto="prestação de contas simples com os órgãos fiscalizadores." />
        </div>
      </BlocoC>
    </div>
  </div>
);
// ---------- fim da versão para celular ----------


const ContabilidadeCartorialModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  if (typeof window !== 'undefined' && window.innerWidth < 768) {
    return <CartorialCelular onClose={onClose} />;
  }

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

        {/* Título Principal */}
        <div style={{
          textAlign: 'center',
          marginBottom: '40px'
        }}>
          <div style={{
            fontSize: '48px',
            marginBottom: '16px'
          }}>
            📋
          </div>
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
            Contabilidade Cartorial
          </h2>
          <div style={{
            width: '120px',
            height: '4px',
            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
            margin: '0 auto',
            borderRadius: '2px'
          }} />
        </div>

        {/* Síntese Profissional */}
        <div style={{
          marginBottom: '32px',
          padding: '32px',
          background: 'rgba(59, 130, 246, 0.1)',
          borderRadius: '20px',
          border: '1px solid rgba(59, 130, 246, 0.2)'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '20px'
          }}>
            <div style={{
              fontSize: '32px',
              marginRight: '16px',
              padding: '16px',
              background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
              borderRadius: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              ⭐
            </div>
            <h3 style={{
              fontSize: '24px',
              fontWeight: '700',
              color: '#3b82f6',
              fontFamily: 'Inter, Arial, sans-serif',
              margin: 0
            }}>
              Síntese Profissional: Mais de 20 Anos em Atividade Cartorial
            </h3>
          </div>
          <p style={{
            fontSize: '16px',
            color: '#e2e8f0',
            lineHeight: '1.7',
            fontFamily: 'Inter, Arial, sans-serif',
            margin: 0
          }}>
            Com mais de duas décadas de experiência na atividade cartorial, adquiri um profundo conhecimento das rotinas, regulamentações e desafios do setor. Durante este período, direcionei meu foco para a otimização e a segurança dos processos contábeis e fiscais, com o objetivo de oferecer uma solução robusta e confiável para tabeliães.
          </p>
        </div>

        {/* Desenvolvimento de Sistema */}
        <div style={{
          marginBottom: '32px',
          padding: '32px',
          background: 'rgba(139, 92, 246, 0.1)',
          borderRadius: '20px',
          border: '1px solid rgba(139, 92, 246, 0.2)'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '20px'
          }}>
            <div style={{
              fontSize: '32px',
              marginRight: '16px',
              padding: '16px',
              background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
              borderRadius: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              💻
            </div>
            <h3 style={{
              fontSize: '22px',
              fontWeight: '700',
              color: '#8b5cf6',
              fontFamily: 'Inter, Arial, sans-serif',
              margin: 0
            }}>
              Desenvolvimento de Sistema Contábil para Cartórios
            </h3>
          </div>
          <p style={{
            fontSize: '16px',
            color: '#e2e8f0',
            lineHeight: '1.7',
            fontFamily: 'Inter, Arial, sans-serif',
            margin: 0
          }}>
            Minha principal realização foi o desenvolvimento e implementação de um sistema contábil completo e especializado para cartórios. Este sistema não é apenas uma ferramenta de gestão, mas uma solução estratégica desenhada para atender às complexas necessidades fiscais e operacionais.
          </p>
        </div>

        {/* Características do Sistema */}
        <div style={{
          marginBottom: '32px',
          padding: '32px',
          background: 'rgba(6, 182, 212, 0.1)',
          borderRadius: '20px',
          border: '1px solid rgba(6, 182, 212, 0.2)'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '24px'
          }}>
            <div style={{
              fontSize: '32px',
              marginRight: '16px',
              padding: '16px',
              background: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
              borderRadius: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              🔧
            </div>
            <h3 style={{
              fontSize: '22px',
              fontWeight: '700',
              color: '#06b6d4',
              fontFamily: 'Inter, Arial, sans-serif',
              margin: 0
            }}>
              Características Principais
            </h3>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {[
              {
                icon: '🔗',
                title: 'Integração e Conformidade Fiscal',
                description: 'O sistema conta com integração direta com o portal e-CAC da Receita Federal, garantindo que todas as declarações e obrigações acessórias (Carnê Leão, ISSQN e outros) sejam geradas e enviadas de forma precisa e dentro do prazo.'
              },
              {
                icon: '🛡️',
                title: 'Segurança e Prevenção de Erros',
                description: 'A plataforma foi projetada para trazer segurança tanto ao tabelião interino quanto ao titular. Ela assegura a escrituração correta de todos os atos praticados, eliminando inconsistências e minimizando o risco de multas ou penalidades.'
              },
              {
                icon: '📊',
                title: 'Relatórios e Conciliação',
                description: 'Todos os relatórios gerados pelo sistema são desenvolvidos para um fechamento perfeito com as exigências tanto do Tribunal de Contas quanto da Receita Federal. Isso proporciona transparência total, facilitando auditorias e garantindo a conformidade regulatória.'
              }
            ].map((item, index) => (
              <div key={index} style={{
                display: 'flex',
                alignItems: 'flex-start',
                padding: '20px',
                background: 'rgba(255, 255, 255, 0.05)',
                borderRadius: '16px',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <div style={{
                  fontSize: '24px',
                  marginRight: '16px',
                  padding: '12px',
                  background: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minWidth: '48px',
                  height: '48px'
                }}>
                  {item.icon}
                </div>
                <div>
                  <h4 style={{
                    fontSize: '18px',
                    fontWeight: '600',
                    color: '#ffffff',
                    marginBottom: '8px',
                    fontFamily: 'Inter, Arial, sans-serif'
                  }}>
                    {item.title}
                  </h4>
                  <p style={{
                    fontSize: '15px',
                    color: '#94a3b8',
                    lineHeight: '1.6',
                    fontFamily: 'Inter, Arial, sans-serif',
                    margin: 0
                  }}>
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Benefícios e Impacto */}
        <div style={{
          padding: '32px',
          background: 'rgba(34, 197, 94, 0.1)',
          borderRadius: '20px',
          border: '1px solid rgba(34, 197, 94, 0.2)'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '24px'
          }}>
            <div style={{
              fontSize: '32px',
              marginRight: '16px',
              padding: '16px',
              background: 'linear-gradient(135deg, #22c55e, #16a34a)',
              borderRadius: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              🎯
            </div>
            <h3 style={{
              fontSize: '22px',
              fontWeight: '700',
              color: '#22c55e',
              fontFamily: 'Inter, Arial, sans-serif',
              margin: 0
            }}>
              Benefícios e Impacto
            </h3>
          </div>
          
          <p style={{
            fontSize: '16px',
            color: '#e2e8f0',
            lineHeight: '1.7',
            fontFamily: 'Inter, Arial, sans-serif',
            marginBottom: '20px'
          }}>
            A solução desenvolvida traz um impacto significativo para a gestão cartorial, proporcionando:
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              {
                icon: '✅',
                title: 'Confiança',
                description: 'O tabelião tem a certeza de que sua contabilidade está em dia e em total conformidade com a legislação.'
              },
              {
                icon: '⚡',
                title: 'Eficiência',
                description: 'A automatização de processos reduz a carga de trabalho manual e o tempo gasto com tarefas burocráticas.'
              },
              {
                icon: '🔍',
                title: 'Transparência',
                description: 'A facilidade de conciliação com os órgãos fiscalizadores simplifica a prestação de contas.'
              }
            ].map((benefit, index) => (
              <div key={index} style={{
                display: 'flex',
                alignItems: 'center',
                padding: '16px 20px',
                background: 'rgba(255, 255, 255, 0.05)',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <div style={{
                  fontSize: '20px',
                  marginRight: '16px',
                  padding: '8px',
                  background: 'linear-gradient(135deg, #22c55e, #16a34a)',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minWidth: '36px',
                  height: '36px'
                }}>
                  {benefit.icon}
                </div>
                <div>
                  <h5 style={{
                    fontSize: '16px',
                    fontWeight: '600',
                    color: '#22c55e',
                    marginBottom: '4px',
                    fontFamily: 'Inter, Arial, sans-serif'
                  }}>
                    {benefit.title}
                  </h5>
                  <p style={{
                    fontSize: '14px',
                    color: '#94a3b8',
                    lineHeight: '1.5',
                    fontFamily: 'Inter, Arial, sans-serif',
                    margin: 0
                  }}>
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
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

export default ContabilidadeCartorialModal;