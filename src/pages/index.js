import Head from 'next/head';
import { useState, useEffect, useRef } from 'react';
import Header from '../components/Header';
import ContactButton from '../components/ContactButton';
import FormacaoModal from '../components/FormacaoModal';
import ContabilidadeCartorialModal from '../components/ContabilidadeCartorialModal';
import SoftwareGerencialModal from '../components/SoftwareGerencialModal';
import Logo from '../components/Logo';
import MobileHome from '../components/MobileHome';
import GestaoGadoModal from '../components/GestaoGadoModal';

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState({});
  const [isFormacaoModalOpen, setIsFormacaoModalOpen] = useState(false);
  const [isContabilidadeCartorialModalOpen, setIsContabilidadeCartorialModalOpen] = useState(false);
  const [isSoftwareModalOpen, setIsSoftwareModalOpen] = useState(false);
  const [isGadoModalOpen, setIsGadoModalOpen] = useState(false);
  const [abaCelular, setAbaCelular] = useState('inicio');

  // Botão "voltar" do celular: fecha a janela aberta ou sobe para o início;
  // só sai da página quando já estiver no início.
  const modaisRef = useRef({ algumAberto: false });
  modaisRef.current.algumAberto = isFormacaoModalOpen || isContabilidadeCartorialModalOpen || isSoftwareModalOpen || isGadoModalOpen;
  modaisRef.current.abaCelular = abaCelular;

  useEffect(() => {
    const GUARDA = { guardaVoltar: true };
    window.history.pushState(GUARDA, '', window.location.href);

    const fecharModais = () => {
      setIsFormacaoModalOpen(false);
      setIsContabilidadeCartorialModalOpen(false);
      setIsSoftwareModalOpen(false);
      setIsGadoModalOpen(false);
    };

    const aoVoltar = (e) => {
      const naGuarda = e.state && e.state.guardaVoltar;
      const foraDoInicio = modaisRef.current.abaCelular !== 'inicio' && window.innerWidth < 768;
      const precisaAgir = modaisRef.current.algumAberto || foraDoInicio || window.scrollY > 100;

      if (precisaAgir) {
        if (modaisRef.current.algumAberto) {
          fecharModais();
        } else if (foraDoInicio) {
          setAbaCelular('inicio');
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        if (!naGuarda) {
          window.history.pushState(GUARDA, '', window.location.href);
        }
      } else if (!naGuarda) {
        // Já está no início e sem janela aberta: sai da página.
        window.removeEventListener('popstate', aoVoltar);
        window.history.back();
      }
    };

    window.addEventListener('popstate', aoVoltar);
    return () => window.removeEventListener('popstate', aoVoltar);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        setIsVisible(prev => ({
          ...prev,
          [entry.target.id]: entry.isIntersecting
        }));
      });
    }, observerOptions);

    // Observe all sections
    const sections = document.querySelectorAll('[data-animate]');
    sections.forEach(section => observer.observe(section));

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      observer.disconnect();
    };
  }, []);

  const contadorInfo = {
    nome: "Luciano Alvarenga",
    celular: "(66)9.9632-3432",
    email: "luciano.bha@gmail.com",
    cidade: "Rondonópolis - MT"
  };

  const servicos = [
    {
      name: "Abertura e Encerramento Empresa",
      icon: "🏢",
      description: "Processos completos para iniciar ou encerrar sua empresa",
      isClickable: false
    },
    {
      name: "Planejamento Tributário",
      icon: "📊",
      description: "Estratégias para otimizar sua carga tributária",
      isClickable: false
    },
    {
      name: "Desenvolvimento de Software para área gerencial",
      icon: "💻",
      description: "Sistemas de gestão rural, holding e emissão de nota fiscal",
      isClickable: true,
      modal: "software"
    },
    {
      name: "Contabilidade Cartorial",
      icon: "📋",
      description: "Serviços cartoriais especializados",
      isClickable: true,
      modal: "cartorial"
    },
    {
      name: "Gestão Gado",
      icon: "🐄",
      description: "Controle de animais com relatórios completos",
      isClickable: true,
      modal: "gado"
    },
    {
      name: "Gestão Financeira",
      icon: "💰",
      description: "Controle completo das suas finanças",
      isClickable: false
    }
  ];

  const abrirServico = (s) => {
    if (s.modal === 'software') setIsSoftwareModalOpen(true);
    else if (s.modal === 'gado') setIsGadoModalOpen(true);
    else setIsContabilidadeCartorialModalOpen(true);
  };

  return (
    <>
      <Head>
        <title>Marca Contábil - Assessoria empresarial e Cartorial - Luciano Alvarenga</title>
        <meta name="description" content="Transformando sua empresa, utilizando a contabilidade digital" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        {/* Cartão de visita na prévia do WhatsApp */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://proj-sobre.vercel.app/" />
        <meta property="og:title" content="Luciano Alvarenga - Contador" />
        <meta property="og:description" content="Toque para ver meu currículo e meus serviços - Marca Contábil, Rondonópolis-MT" />
        <meta property="og:image" content="https://proj-sobre.vercel.app/cartao-whatsapp.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </Head>

      <div className="so-desktop">
      {/* Cursor personalizado */}
      <div
        style={{
          position: 'fixed',
          left: mousePosition.x - 10,
          top: mousePosition.y - 10,
          width: '20px',
          height: '20px',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.8), rgba(139, 92, 246, 0.4))',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9999,
          transition: 'transform 0.1s ease',
          transform: 'scale(1)',
          mixBlendMode: 'difference'
        }}
      />

      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Partículas de fundo animadas */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `
            radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(6, 182, 212, 0.05) 0%, transparent 50%)
          `,
          animation: 'float 20s ease-in-out infinite'
        }} />

        <Header />

        {/* Hero Section */}
        <section
          id="hero"
          data-animate
          style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            paddingTop: '100px',
            background: `
              linear-gradient(135deg, 
                rgba(59, 130, 246, 0.1) 0%, 
                rgba(139, 92, 246, 0.1) 50%, 
                rgba(6, 182, 212, 0.1) 100%
              )
            `
          }}
        >
          <div style={{
            maxWidth: '1400px',
            margin: '0 auto',
            padding: '0 24px',
            textAlign: 'center',
            position: 'relative',
            zIndex: 2
          }}>
            <div style={{
              transform: isVisible.hero ? 'translateY(0) scale(1)' : 'translateY(50px) scale(0.9)',
              opacity: isVisible.hero ? 1 : 0,
              transition: 'all 1s cubic-bezier(0.4, 0, 0.2, 1)',
            }}>
              {/* Logo da Empresa */}
              <Logo />

              <h1 style={{
                fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
                fontWeight: '700',
                marginBottom: '16px',
                lineHeight: '1.2',
                color: '#ffffff',
                fontFamily: 'Inter, Arial, sans-serif',
                letterSpacing: '-1px'
              }}>
                Transformando sua empresa
              </h1>

              <h2 style={{
                fontSize: 'clamp(1.8rem, 4vw, 3rem)',
                fontWeight: '400',
                marginBottom: '50px',
                color: '#e2e8f0',
                fontFamily: 'Inter, Arial, sans-serif',
                letterSpacing: '0.5px'
              }}>
                utilizando a <span style={{
                  background: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontWeight: '600'
                }}>contabilidade digital</span>
              </h2>

              <div style={{
                display: 'flex',
                justifyContent: 'center',
                marginBottom: '60px',
                transform: isVisible.hero ? 'translateY(0)' : 'translateY(30px)',
                opacity: isVisible.hero ? 1 : 0,
                transition: 'all 1.2s cubic-bezier(0.4, 0, 0.2, 1) 0.3s'
              }}>
                <ContactButton
                  phoneNumber={contadorInfo.celular}
                  message="Olá! Gostaria de saber mais sobre os serviços de contabilidade digital."
                />
              </div>
            </div>
          </div>

          {/* Elementos flutuantes decorativos */}
          <div style={{
            position: 'absolute',
            top: '20%',
            left: '10%',
            width: '100px',
            height: '100px',
            background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(139, 92, 246, 0.1))',
            borderRadius: '50%',
            animation: 'float 6s ease-in-out infinite',
            filter: 'blur(1px)'
          }} />

          <div style={{
            position: 'absolute',
            bottom: '30%',
            right: '15%',
            width: '150px',
            height: '150px',
            background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.1), rgba(59, 130, 246, 0.1))',
            borderRadius: '30%',
            animation: 'float 8s ease-in-out infinite reverse',
            filter: 'blur(2px)'
          }} />
        </section>

        {/* Informações do Contador */}
        <section
          id="sobre"
          data-animate
          style={{
            padding: '120px 0',
            position: 'relative'
          }}
        >
          <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px' }}>
            <div style={{
              textAlign: 'center',
              marginBottom: '80px',
              transform: isVisible.sobre ? 'translateY(0)' : 'translateY(50px)',
              opacity: isVisible.sobre ? 1 : 0,
              transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)'
            }}>
              <h2 style={{
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                fontWeight: '800',
                color: '#ffffff',
                marginBottom: '20px',
                fontFamily: 'Inter, Arial, sans-serif',
                letterSpacing: '-1px'
              }}>
                Sobre o Contador
              </h2>
              <div style={{
                width: '120px',
                height: '6px',
                background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                margin: '0 auto',
                borderRadius: '3px'
              }} />
            </div>

            <div style={{
              maxWidth: '800px',
              margin: '0 auto',
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(20px)',
              borderRadius: '32px',
              padding: '60px 40px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
              transform: isVisible.sobre ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.95)',
              opacity: isVisible.sobre ? 1 : 0,
              transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.2s'
            }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                {[
                  { icon: '👤', label: 'Contador', value: contadorInfo.nome, isClickable: true },
                  { icon: '📱', label: 'Celular', value: contadorInfo.celular, isClickable: false },
                  { icon: '✉️', label: 'E-mail', value: contadorInfo.email, isClickable: false },
                  { icon: '📍', label: 'Cidade', value: contadorInfo.cidade, isClickable: false }
                ].map((item, index) => (
                  <div
                    key={index}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      padding: '20px',
                      background: 'rgba(255, 255, 255, 0.03)',
                      borderRadius: '16px',
                      border: '1px solid rgba(255, 255, 255, 0.05)',
                      transition: 'all 0.3s ease',
                      cursor: item.isClickable ? 'pointer' : 'default'
                    }}
                    onClick={item.isClickable ? () => setIsFormacaoModalOpen(true) : undefined}
                    onMouseEnter={(e) => {
                      if (item.isClickable) {
                        e.currentTarget.style.background = 'rgba(59, 130, 246, 0.15)';
                        e.currentTarget.style.transform = 'translateX(12px) scale(1.02)';
                        e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.4)';
                        e.currentTarget.style.boxShadow = '0 10px 25px -5px rgba(59, 130, 246, 0.3)';
                      } else {
                        e.currentTarget.style.background = 'rgba(59, 130, 246, 0.1)';
                        e.currentTarget.style.transform = 'translateX(8px)';
                        e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.3)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                      e.currentTarget.style.transform = 'translateX(0) scale(1)';
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <div style={{
                      fontSize: '32px',
                      marginRight: '24px',
                      padding: '16px',
                      background: item.isClickable
                        ? 'linear-gradient(135deg, #3b82f6, #8b5cf6)'
                        : 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                      borderRadius: '16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      minWidth: '64px',
                      height: '64px',
                      boxShadow: item.isClickable ? '0 8px 20px -5px rgba(59, 130, 246, 0.4)' : 'none'
                    }}>
                      {item.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{
                        fontSize: '16px',
                        color: '#94a3b8',
                        fontWeight: '500',
                        marginBottom: '4px',
                        fontFamily: 'Inter, Arial, sans-serif'
                      }}>
                        {item.label}
                      </div>
                      <div style={{
                        fontSize: '20px',
                        color: '#ffffff',
                        fontWeight: '600',
                        fontFamily: 'Inter, Arial, sans-serif',
                        position: 'relative'
                      }}>
                        {item.value}
                        {item.isClickable && (
                          <span style={{
                            marginLeft: '8px',
                            fontSize: '14px',
                            color: '#3b82f6',
                            fontWeight: '500',
                            opacity: 0.8
                          }}>
                            (clique para ver formação)
                          </span>
                        )}
                      </div>
                    </div>
                    {item.isClickable && (
                      <div style={{
                        fontSize: '20px',
                        color: '#3b82f6',
                        marginLeft: '12px',
                        transition: 'transform 0.3s ease'
                      }}>
                        →
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Serviços */}
        <section
          id="servicos"
          data-animate
          style={{
            padding: '120px 0',
            position: 'relative'
          }}
        >
          <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px' }}>
            <div style={{
              textAlign: 'center',
              marginBottom: '80px',
              transform: isVisible.servicos ? 'translateY(0)' : 'translateY(50px)',
              opacity: isVisible.servicos ? 1 : 0,
              transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)'
            }}>
              <h2 style={{
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                fontWeight: '800',
                color: '#ffffff',
                marginBottom: '20px',
                fontFamily: 'Inter, Arial, sans-serif',
                letterSpacing: '-1px'
              }}>
                Nossos Serviços
              </h2>
              <div style={{
                width: '120px',
                height: '6px',
                background: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
                margin: '0 auto',
                borderRadius: '3px'
              }} />
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
              gap: '32px'
            }}>
              {servicos.map((servico, index) => (
                <div
                  key={index}
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    backdropFilter: 'blur(20px)',
                    borderRadius: '24px',
                    padding: '40px 32px',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    cursor: servico.isClickable ? 'pointer' : 'default',
                    position: 'relative',
                    overflow: 'hidden',
                    transform: isVisible.servicos ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.95)',
                    opacity: isVisible.servicos ? 1 : 0,
                    transitionDelay: `${index * 0.1}s`
                  }}
                  onClick={servico.isClickable ? () => abrirServico(servico) : undefined}
                  onMouseEnter={(e) => {
                    if (servico.isClickable) {
                      e.currentTarget.style.transform = 'translateY(-12px) scale(1.05)';
                      e.currentTarget.style.boxShadow = '0 40px 80px -12px rgba(59, 130, 246, 0.5)';
                      e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.5)';
                    } else {
                      e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                      e.currentTarget.style.boxShadow = '0 32px 64px -12px rgba(59, 130, 246, 0.4)';
                      e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.3)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0) scale(1)';
                    e.currentTarget.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.25)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                  }}
                >
                  {/* Efeito de brilho no hover */}
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: '-100%',
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent)',
                    transition: 'left 0.6s ease',
                  }} />

                  <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: '24px' }}>
                    <div style={{
                      fontSize: '48px',
                      marginRight: '20px',
                      padding: '20px',
                      background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                      borderRadius: '20px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      minWidth: '80px',
                      height: '80px',
                      boxShadow: '0 10px 25px -5px rgba(59, 130, 246, 0.4)'
                    }}>
                      {servico.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <h3 style={{
                        fontSize: '22px',
                        fontWeight: '700',
                        color: '#ffffff',
                        marginBottom: '12px',
                        fontFamily: 'Inter, Arial, sans-serif',
                        lineHeight: '1.3'
                      }}>
                        {servico.name}
                        {servico.isClickable && (
                          <span style={{
                            marginLeft: '8px',
                            fontSize: '14px',
                            color: '#3b82f6',
                            fontWeight: '500',
                            opacity: 0.8
                          }}>
                            (clique para detalhes)
                          </span>
                        )}
                      </h3>
                      <p style={{
                        fontSize: '16px',
                        color: '#94a3b8',
                        lineHeight: '1.6',
                        fontFamily: 'Inter, Arial, sans-serif'
                      }}>
                        {servico.description}
                      </p>
                    </div>
                    {servico.isClickable && (
                      <div style={{
                        fontSize: '24px',
                        color: '#3b82f6',
                        marginLeft: '12px',
                        transition: 'transform 0.3s ease'
                      }}>
                        →
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contato */}
        <section
          id="contato"
          data-animate
          style={{
            padding: '120px 0',
            background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
            position: 'relative'
          }}
        >
          <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
            <div style={{
              transform: isVisible.contato ? 'translateY(0)' : 'translateY(50px)',
              opacity: isVisible.contato ? 1 : 0,
              transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)'
            }}>
              <h2 style={{
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                fontWeight: '800',
                marginBottom: '32px',
                color: '#ffffff',
                fontFamily: 'Inter, Arial, sans-serif',
                letterSpacing: '-1px'
              }}>
                Entre em Contato
              </h2>
              <p style={{
                fontSize: '24px',
                marginBottom: '48px',
                color: '#e2e8f0',
                fontFamily: 'Inter, Arial, sans-serif',
                maxWidth: '600px',
                margin: '0 auto 48px auto',
                lineHeight: '1.6'
              }}>
                Pronto para transformar sua empresa com a <span style={{
                  background: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontWeight: '600'
                }}>contabilidade digital</span>?
              </p>
              <ContactButton
                phoneNumber={contadorInfo.celular}
                message="Olá! Gostaria de agendar uma consulta sobre os serviços contábeis."
              />
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer style={{
          background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 100%)',
          color: '#ffffff',
          padding: '60px 0 40px 0',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
            <p style={{
              fontSize: '18px' ,
              marginBottom: '12px',
              fontFamily: 'Inter, Arial, sans-serif',
              fontWeight: '500'
            }}>
              &copy; 2025 Marca Contábil. Todos os direitos reservados.
            </p>
            <p style={{
              color: '#94a3b8',
              fontSize: '16px',
              fontFamily: 'Inter, Arial, sans-serif'
            }}>
              {contadorInfo.nome} - {contadorInfo.cidade}
            </p>
          </div>
        </footer>
      </div>
      </div>

      {/* Layout exclusivo para celular */}
      <div className="so-mobile">
        <MobileHome
          contadorInfo={contadorInfo}
          servicos={servicos}
          aba={abaCelular}
          setAba={setAbaCelular}
          onAbrirServico={abrirServico}
          onWhatsApp={() => {
            const fone = '55' + contadorInfo.celular.replace(/\D/g, '');
            const msg = encodeURIComponent('Olá! Gostaria de saber mais sobre os serviços de contabilidade digital.');
            window.open(`https://wa.me/${fone}?text=${msg}`, '_blank');
          }}
        />
      </div>

      <style jsx global>{`
        .so-mobile { display: none; }
        @media (max-width: 767px) {
          .so-desktop { display: none; }
          .so-mobile { display: block; }
        }
      `}</style>

      {/* Modal de Formação */}
      <FormacaoModal
        isOpen={isFormacaoModalOpen}
        onClose={() => setIsFormacaoModalOpen(false)}
      />

      {/* Modal de Contabilidade Cartorial */}
      <ContabilidadeCartorialModal
        isOpen={isContabilidadeCartorialModalOpen}
        onClose={() => setIsContabilidadeCartorialModalOpen(false)}
      />

      {/* Modal de Desenvolvimento de Software */}
      <SoftwareGerencialModal
        isOpen={isSoftwareModalOpen}
        onClose={() => setIsSoftwareModalOpen(false)}
      />

      {/* Modal de Gestão de Gado */}
      <GestaoGadoModal
        isOpen={isGadoModalOpen}
        onClose={() => setIsGadoModalOpen(false)}
      />

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.8; }
        }
        
        * {
          scrollbar-width: thin;
          scrollbar-color: rgba(59, 130, 246, 0.5) transparent;
        }
        
        *::-webkit-scrollbar {
          width: 8px;
        }
        
        *::-webkit-scrollbar-track {
          background: transparent;
        }
        
        *::-webkit-scrollbar-thumb {
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          border-radius: 4px;
        }
        
        *::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(135deg, #2563eb, #7c3aed);
        }
      `}</style>
    </>
  );
}