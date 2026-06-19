const WA_LINK = 'https://wa.me/5521997032047?text=Olá!%20Quero%20saber%20mais%20sobre%20o%20serviço%20de%20';

const services = [
  {
    icon: '⚙️',
    title: 'Conserto Industrial',
    desc: 'Reparo e manutenção em máquinas de alta performance: reta, overlock, galoneira e travete para a indústria de confecção.',
    cta: 'Solicitar Orçamento',
    wa: WA_LINK + 'conserto%20industrial.',
  },
  {
    icon: '🏠',
    title: 'Conserto Doméstico',
    desc: 'Manutenção e reparos para sua máquina de costura doméstica de todas as marcas, com atendimento ágil e garantido.',
    cta: 'Falar com Especialista',
    wa: WA_LINK + 'conserto%20doméstico.',
  },
  {
    icon: '🏭',
    title: 'Venda de Máquinas JACK',
    desc: 'Máquinas novas da marca JACK — líder em inovação e durabilidade — com garantia de fábrica e suporte técnico especializado.',
    cta: 'Ver Modelos',
    wa: WA_LINK + 'venda%20de%20máquinas%20JACK.',
    highlight: true,
  },
  {
    icon: '✅',
    title: 'Máquinas Seminovas',
    desc: 'Opções de máquinas usadas, totalmente revisadas e prontas para uso, com preço acessível e garantia do serviço.',
    cta: 'Ver Estoque',
    wa: WA_LINK + 'máquinas%20seminovas.',
  },
  {
    icon: '🔩',
    title: 'Peças e Acessórios',
    desc: 'Venda de peças originais de reposição e acessórios para máquinas industriais e domésticas de todas as marcas.',
    cta: 'Comprar Peças',
    wa: WA_LINK + 'peças%20e%20acessórios.',
  },
  {
    icon: '📍',
    title: 'Atendimento no Local',
    desc: 'Visita técnica na sua oficina ou ateliê. Cobrimos Bangu, Campo Grande, Taquara, Duque de Caxias e Nova Iguaçu.',
    cta: 'Agendar Visita',
    wa: WA_LINK + 'atendimento%20no%20local.',
  },
];

const ServicesSection = () => {
  return (
    <section
      id="servicos"
      style={{
        background: 'var(--gray-light)',
        padding: '7rem 2rem 6rem',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span style={{
            display: 'inline-block',
            color: 'var(--blue)',
            fontFamily: 'var(--font-body)',
            fontWeight: 700,
            fontSize: '0.8rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            marginBottom: '0.75rem',
          }}>
            Soluções Completas
          </span>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            color: 'var(--text-dark)',
            lineHeight: 1.1,
            letterSpacing: '-0.01em',
          }}>
            NOSSOS SERVIÇOS DE<br />
            <span style={{ color: 'var(--blue)' }}>CONSERTO E VENDA</span>
          </h2>
          <p style={{
            color: 'var(--gray-text)',
            fontSize: '1rem',
            maxWidth: 540,
            margin: '1rem auto 0',
            lineHeight: 1.7,
          }}>
            Soluções completas para manter sua produção rodando sem parar.
            De pequenos reparos a equipamentos novos JACK.
          </p>
        </div>

        {/* Photo highlight + service intro */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '3rem',
          alignItems: 'center',
          marginBottom: '4rem',
          background: '#fff',
          borderRadius: 16,
          overflow: 'hidden',
          boxShadow: '0 8px 40px rgba(0,0,0,0.07)',
        }}
          className="services-about-grid"
        >
          {/* Client photo */}
          <div style={{ position: 'relative', minHeight: 380 }}>
            <img
              src="/cliente-maquina.png"
              alt="Sidarta com máquina de costura JACK"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center top',
                display: 'block',
              }}
            />
            <div style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              background: 'linear-gradient(to top, rgba(13,13,13,0.85) 0%, transparent 100%)',
              padding: '2rem 1.5rem 1.5rem',
            }}>
              <div style={{
                fontFamily: 'var(--font-display)',
                color: '#fff',
                fontWeight: 700,
                fontSize: '1.4rem',
                letterSpacing: '0.02em',
              }}>
                SIDARTA
              </div>
              <div style={{
                color: 'rgba(255,255,255,0.7)',
                fontSize: '0.85rem',
              }}>
                Especialista em Máquinas de Costura · 30+ anos
              </div>
            </div>
          </div>

          {/* Text */}
          <div style={{ padding: '3rem 2.5rem 3rem 1rem' }} className="services-about-text">
            <span style={{
              display: 'inline-block',
              background: 'rgba(44,127,196,0.1)',
              color: 'var(--blue)',
              fontWeight: 700,
              fontSize: '0.75rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              padding: '0.3rem 0.8rem',
              borderRadius: 100,
              marginBottom: '1rem',
            }}>
              Sobre o Especialista
            </span>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: '2rem',
              color: 'var(--text-dark)',
              lineHeight: 1.15,
              marginBottom: '1rem',
            }}>
              SEU ESPECIALISTA EM<br />
              MÁQUINAS DE COSTURA
            </h3>
            <p style={{
              color: 'var(--gray-text)',
              fontSize: '0.95rem',
              lineHeight: 1.8,
              marginBottom: '1.5rem',
            }}>
              Com mais de <strong style={{ color: 'var(--text-dark)' }}>30 anos de experiência</strong>, sou especialista
              em conserto e venda de máquinas JACK e todas as marcas do mercado.
              Meu objetivo é garantir que sua produção nunca pare, com serviços de alta qualidade
              e suporte ágil em toda a Zona Oeste e Baixada Fluminense.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                'Reparo em máquinas industriais e domésticas',
                'Especialista certificado em máquinas JACK',
                'Atendimento com visita no local',
                'Peças originais com garantia',
              ].map(item => (
                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.9rem', color: 'var(--text-dark)' }}>
                  <span style={{
                    width: 20,
                    height: 20,
                    borderRadius: '50%',
                    background: 'var(--blue)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    color: '#fff',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                  }}>✓</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Service Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '1.25rem',
        }}
          className="services-grid"
        >
          {services.map(svc => (
            <ServiceCard key={svc.title} {...svc} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .services-about-grid { grid-template-columns: 1fr !important; }
          .services-about-text { padding: 2rem !important; }
          .services-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 580px) {
          .services-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

interface ServiceCardProps {
  icon: string;
  title: string;
  desc: string;
  cta: string;
  wa: string;
  highlight?: boolean;
}

const ServiceCard = ({ icon, title, desc, cta, wa, highlight }: ServiceCardProps) => (
  <a
    href={wa}
    target="_blank"
    rel="noopener noreferrer"
    style={{
      display: 'block',
      background: highlight ? 'var(--blue)' : '#fff',
      borderRadius: 12,
      padding: '1.75rem',
      boxShadow: '0 2px 16px rgba(0,0,0,0.06)',
      border: highlight ? 'none' : '1px solid var(--gray-mid)',
      transition: 'transform 0.2s, box-shadow 0.2s',
      cursor: 'pointer',
    }}
    onMouseEnter={e => {
      (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
      (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 32px rgba(0,0,0,0.12)';
    }}
    onMouseLeave={e => {
      (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
      (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 16px rgba(0,0,0,0.06)';
    }}
  >
    <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{icon}</div>
    <h3 style={{
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: '1.2rem',
      color: highlight ? '#fff' : 'var(--text-dark)',
      marginBottom: '0.6rem',
      letterSpacing: '0.01em',
    }}>
      {title}
    </h3>
    <p style={{
      color: highlight ? 'rgba(255,255,255,0.8)' : 'var(--gray-text)',
      fontSize: '0.88rem',
      lineHeight: 1.7,
      marginBottom: '1.25rem',
    }}>
      {desc}
    </p>
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.3rem',
      color: highlight ? '#fff' : 'var(--blue)',
      fontWeight: 600,
      fontSize: '0.85rem',
      borderBottom: `1px solid ${highlight ? 'rgba(255,255,255,0.4)' : 'var(--blue)'}`,
      paddingBottom: 2,
    }}>
      {cta} →
    </span>
  </a>
);

export default ServicesSection;
