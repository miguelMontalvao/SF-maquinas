const expertise = [
  {
    title: 'Técnico Especializado',
    desc: 'Consertos precisos em máquinas domésticas e industriais, com diagnóstico rápido e preciso.',
  },
  {
    title: 'Peças Originais',
    desc: 'Usamos apenas componentes de alta qualidade para garantir maior durabilidade do seu equipamento.',
  },
  {
    title: 'Atendimento no Local',
    desc: 'Realizamos consertos e manutenções direto na sua oficina ou ateliê, sem você precisar se deslocar.',
  },
  {
    title: 'Garantia do Serviço',
    desc: 'Todos os nossos reparos têm garantia, para você ter total tranquilidade e confiança.',
  },
];

const commitment = [
  {
    title: 'Rapidez e Agilidade',
    desc: 'Atendimento em 24h para você não perder tempo nem produção.',
  },
  {
    title: 'Preço Justo',
    desc: 'Orçamentos transparentes e sem surpresas, do início ao fim do serviço.',
  },
  {
    title: 'Suporte Pós-Venda',
    desc: 'Estamos sempre disponíveis para tirar suas dúvidas, mesmo depois do serviço concluído.',
  },
  {
    title: 'Venda de Máquinas JACK',
    desc: 'Oferecemos as melhores máquinas do mercado, com garantia de fábrica.',
  },
];

const ExpertiseSection = () => {
  return (
    <section
      id="sobre"
      style={{
        background: 'var(--dark)',
        padding: '6rem 2rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle accent line texture */}
      <div aria-hidden style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '40%',
        height: '100%',
        background: 'linear-gradient(to left, rgba(44,127,196,0.06), transparent)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span style={{
            display: 'inline-block',
            color: 'var(--blue-light)',
            fontWeight: 700,
            fontSize: '0.8rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            marginBottom: '0.75rem',
          }}>
            Por que escolher a SF Máquinas
          </span>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            color: '#fff',
            lineHeight: 1.1,
          }}>
            EXPERTISE E COMPROMISSO<br />
            <span style={{ color: 'var(--blue-light)' }}>EM CADA SERVIÇO</span>
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '3rem',
        }}
          className="expertise-grid"
        >
          {/* Column 1: Expertise */}
          <div>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '1.4rem',
              color: '#fff',
              marginBottom: '1.75rem',
              paddingBottom: '0.75rem',
              borderBottom: '2px solid var(--blue)',
              display: 'inline-block',
            }}>
              Nossa Expertise
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {expertise.map(item => (
                <FeatureRow key={item.title} {...item} color="var(--blue-light)" />
              ))}
            </div>
          </div>

          {/* Column 2: Compromisso */}
          <div>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '1.4rem',
              color: '#fff',
              marginBottom: '1.75rem',
              paddingBottom: '0.75rem',
              borderBottom: '2px solid var(--red)',
              display: 'inline-block',
            }}>
              Nosso Compromisso
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {commitment.map(item => (
                <FeatureRow key={item.title} {...item} color="#F08080" />
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .expertise-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
        }
      `}</style>
    </section>
  );
};

const FeatureRow = ({ title, desc, color }: { title: string; desc: string; color: string }) => (
  <div style={{ display: 'flex', gap: '1rem' }}>
    <div style={{
      width: 28,
      height: 28,
      borderRadius: '50%',
      background: 'rgba(255,255,255,0.06)',
      border: `1.5px solid ${color}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      marginTop: 2,
    }}>
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
        <path d="M20 6L9 17l-5-5" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
    <div>
      <div style={{ color: '#fff', fontWeight: 700, fontSize: '1rem', marginBottom: '0.3rem' }}>
        {title}
      </div>
      <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.9rem', lineHeight: 1.65 }}>
        {desc}
      </div>
    </div>
  </div>
);

export default ExpertiseSection;
