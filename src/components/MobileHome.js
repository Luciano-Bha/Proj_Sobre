import React from 'react';

// Layout exclusivo para celular: tudo cabe em uma tela, com abas embaixo.
const fonte = 'Inter, Arial, sans-serif';

const formacao = [
  { icone: '🎓', tipo: 'MBA', titulo: 'Holding e Planejamento Societário', local: 'EBPÓS', ano: '2024', cor: '#3b82f6' },
  { icone: '📚', tipo: 'Pós-Graduação', titulo: 'Administração Estratégica em Finanças', local: 'CESUR', ano: '2007/2008', cor: '#8b5cf6' },
  { icone: '🎯', tipo: 'Graduação', titulo: 'Ciências Contábeis', local: 'CESUR', ano: '2007/2008', cor: '#06b6d4' },
  { icone: '🎯', tipo: 'Graduação', titulo: 'Administração de Empresas', local: 'CESUR', ano: '2005/2006', cor: '#06b6d4' },
  { icone: '📊', tipo: 'Curso Técnico', titulo: 'Técnico em Contabilidade', local: 'Colégio Armstrong – MG', ano: '23/12/1994', cor: '#10b981' }
];

const abas = [
  { id: 'inicio', icone: '🏠', nome: 'Início' },
  { id: 'servicos', icone: '🧰', nome: 'Serviços' },
  { id: 'formacao', icone: '🎓', nome: 'Formação' },
  { id: 'whatsapp', icone: '💬', nome: 'WhatsApp' }
];

const MobileHome = ({ contadorInfo, servicos, aba, setAba, onAbrirServico, onWhatsApp }) => {
  const tocarAba = (id) => (id === 'whatsapp' ? onWhatsApp() : setAba(id));

  return (
    <div style={{
      height: '100dvh',
      display: 'flex',
      flexDirection: 'column',
      background: 'linear-gradient(160deg, #0f0f23 0%, #1a1a2e 55%, #16213e 100%)',
      fontFamily: fonte,
      color: '#fff',
      overflow: 'hidden'
    }}>
      {/* Cabeçalho compacto */}
      <div style={{ padding: '18px 16px 12px', textAlign: 'center', flexShrink: 0 }}>
        <div style={{
          fontSize: '1.7rem',
          fontWeight: 800,
          lineHeight: 1.1,
          background: 'linear-gradient(135deg, #ffffff 0%, #3b82f6 50%, #8b5cf6 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          Marca Contábil
        </div>
        <div style={{ fontSize: '0.85rem', color: '#cbd5e1', fontWeight: 600, marginTop: '2px' }}>
          {contadorInfo.nome} · Contador
        </div>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '6px 14px',
          marginTop: '8px',
          fontSize: '0.78rem',
          color: '#94a3b8'
        }}>
          <a href={`tel:+55${contadorInfo.celular.replace(/\D/g, '')}`}>📱 {contadorInfo.celular}</a>
          <a href={`mailto:${contadorInfo.email}`}>✉️ {contadorInfo.email}</a>
          <span>📍 {contadorInfo.cidade}</span>
        </div>
      </div>

      {/* Conteúdo da aba */}
      <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', padding: '4px 14px 12px' }}>
        {aba === 'inicio' && (
          <div style={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            gap: '18px'
          }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, lineHeight: 1.15 }}>
              Transformando<br />sua empresa
            </div>
            <div style={{ fontSize: '1.1rem', color: '#cbd5e1' }}>
              utilizando a{' '}
              <span style={{ color: '#38bdf8', fontWeight: 700 }}>contabilidade digital</span>
            </div>
            <button onClick={onWhatsApp} style={{
              marginTop: '6px',
              padding: '14px 26px',
              borderRadius: '999px',
              border: 'none',
              background: 'linear-gradient(135deg, #22c55e, #16a34a)',
              color: '#fff',
              fontSize: '1rem',
              fontWeight: 700,
              boxShadow: '0 10px 25px -8px rgba(34, 197, 94, 0.6)'
            }}>
              💬 Fale conosco pelo WhatsApp
            </button>
            <button onClick={() => setAba('servicos')} style={{
              background: 'none',
              border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: '999px',
              padding: '10px 20px',
              color: '#cbd5e1',
              fontSize: '0.9rem'
            }}>
              Ver serviços →
            </button>
          </div>
        )}

        {aba === 'servicos' && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '10px',
            alignContent: 'start'
          }}>
            {servicos.map((s, i) => (
              <div
                key={i}
                onClick={s.isClickable ? () => onAbrirServico(s) : undefined}
                style={{
                  padding: '14px 10px',
                  borderRadius: '16px',
                  background: s.isClickable ? 'rgba(59, 130, 246, 0.12)' : 'rgba(255, 255, 255, 0.05)',
                  border: `1px solid ${s.isClickable ? 'rgba(59, 130, 246, 0.35)' : 'rgba(255, 255, 255, 0.1)'}`,
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  minHeight: '108px'
                }}
              >
                <div style={{ fontSize: '28px' }}>{s.icon}</div>
                <div style={{ fontSize: '0.82rem', fontWeight: 700, lineHeight: 1.25 }}>{s.name}</div>
                {s.isClickable && (
                  <div style={{ fontSize: '0.7rem', color: '#60a5fa' }}>toque para detalhes →</div>
                )}
              </div>
            ))}
          </div>
        )}

        {aba === 'formacao' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {formacao.map((f, i) => (
              <div key={i} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '10px 12px',
                borderRadius: '14px',
                background: 'rgba(255, 255, 255, 0.05)',
                borderLeft: `4px solid ${f.cor}`
              }}>
                <div style={{ fontSize: '24px' }}>{f.icone}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '0.7rem', color: f.cor, fontWeight: 700, textTransform: 'uppercase' }}>
                    {f.tipo}
                  </div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 700, lineHeight: 1.25 }}>{f.titulo}</div>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{f.local} · {f.ano}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Barra de abas */}
      <div style={{
        flexShrink: 0,
        display: 'flex',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        background: 'rgba(15, 15, 35, 0.95)',
        paddingBottom: 'env(safe-area-inset-bottom)'
      }}>
        {abas.map((a) => {
          const ativa = aba === a.id;
          const ehZap = a.id === 'whatsapp';
          return (
            <button
              key={a.id}
              onClick={() => tocarAba(a.id)}
              style={{
                flex: 1,
                padding: '10px 0 8px',
                background: 'none',
                border: 'none',
                color: ehZap ? '#22c55e' : ativa ? '#60a5fa' : '#94a3b8',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '2px',
                fontSize: '0.72rem',
                fontWeight: ativa ? 700 : 500
              }}
            >
              <span style={{ fontSize: '20px' }}>{a.icone}</span>
              {a.nome}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default MobileHome;
