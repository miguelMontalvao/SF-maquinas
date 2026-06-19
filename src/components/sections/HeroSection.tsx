const WA_LINK = 'https://wa.me/5521997032047?text=Olá!%20Vim%20pelo%20site%20e%20preciso%20de%20um%20orçamento.';

const HeroSection = () => {
  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0D0D0D 0%, #141820 60%, #0f1824 100%)',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        paddingTop: 72,
      }}
    >
      {/* Background texture lines */}
      <div aria-hidden style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          repeating-linear-gradient(
            -45deg,
            transparent,
            transparent 80px,
            rgba(44,127,196,0.03) 80px,
            rgba(44,127,196,0.03) 81px
          )
        `,
        pointerEvents: 'none',
      }} />

      {/* Blue accent glow */}
      <div aria-hidden style={{
        position: 'absolute',
        top: '20%',
        right: '-5%',
        width: '50vw',
        height: '60vh',
        background: 'radial-gradient(ellipse, rgba(44,127,196,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div aria-hidden style={{
        position: 'absolute',
        bottom: '10%',
        left: '-10%',
        width: '40vw',
        height: '40vh',
        background: 'radial-gradient(ellipse, rgba(212,43,43,0.07) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: '4rem 2rem',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '4rem',
        alignItems: 'center',
        width: '100%',
        position: 'relative',
        zIndex: 2,
      }}
        className="hero-grid"
      >
        {/* Left: Text */}
        <div>
          {/* Eyebrow */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: 'rgba(44,127,196,0.15)',
            border: '1px solid rgba(44,127,196,0.3)',
            borderRadius: 100,
            padding: '0.35rem 1rem',
            marginBottom: '1.5rem',
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#25D366', display: 'inline-block' }} />
            <span style={{
              color: 'rgba(255,255,255,0.8)',
              fontSize: '0.8rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              fontFamily: 'var(--font-body)',
            }}>
              Zona Oeste & Baixada Fluminense · RJ
            </span>
          </div>

          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 900,
            fontSize: 'clamp(3rem, 6vw, 5.5rem)',
            lineHeight: 1.0,
            color: '#fff',
            letterSpacing: '-0.01em',
            marginBottom: '0.5rem',
          }}>
            SUA MÁQUINA<br />
            <span style={{
              color: 'transparent',
              WebkitTextStroke: '2px rgba(255,255,255,0.25)',
            }}>PARADA</span>{' '}
            <span style={{ color: 'var(--blue)' }}>É</span><br />
            PREJUÍZO.
          </h1>

          <p style={{
            color: 'rgba(255,255,255,0.6)',
            fontSize: '1.05rem',
            lineHeight: 1.7,
            maxWidth: 480,
            marginTop: '1.5rem',
            marginBottom: '2.5rem',
            fontWeight: 400,
          }}>
            Especialista em <strong style={{ color: '#fff' }}>conserto e venda de máquinas JACK</strong> e
            todas as marcas no Rio de Janeiro. Diagnóstico rápido, peças originais e atendimento no local.
          </p>

          {/* CTA buttons */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: '#25D366',
                color: '#fff',
                fontWeight: 700,
                fontSize: '1rem',
                padding: '0.9rem 2rem',
                borderRadius: 8,
                boxShadow: '0 4px 20px rgba(37,211,102,0.35)',
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 28px rgba(37,211,102,0.5)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 20px rgba(37,211,102,0.35)';
              }}
            >
              <WaIcon /> Orçamento Grátis no WhatsApp
            </a>
            <a
              href="#servicos"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: 'rgba(255,255,255,0.07)',
                border: '1px solid rgba(255,255,255,0.15)',
                color: 'rgba(255,255,255,0.85)',
                fontWeight: 600,
                fontSize: '1rem',
                padding: '0.9rem 1.8rem',
                borderRadius: 8,
                transition: 'background 0.2s, border-color 0.2s',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.12)';
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.3)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.07)';
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.15)';
              }}
            >
              Ver Serviços ↓
            </a>
          </div>

          {/* Trust indicators */}
          <div style={{
            marginTop: '3rem',
            display: 'flex',
            gap: '2rem',
            flexWrap: 'wrap',
          }}>
            {[
              { num: '30+', label: 'Anos de Experiência' },
              { num: '24h', label: 'Atendimento Rápido' },
              { num: '100%', label: 'Garantia no Serviço' },
            ].map(stat => (
              <div key={stat.num}>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: '2rem',
                  color: 'var(--blue)',
                  lineHeight: 1,
                }}>
                  {stat.num}
                </div>
                <div style={{
                  color: 'rgba(255,255,255,0.45)',
                  fontSize: '0.78rem',
                  fontWeight: 500,
                  marginTop: 4,
                  letterSpacing: '0.03em',
                }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Image */}
        <div style={{
          position: 'relative',
          display: 'flex',
          justifyContent: 'center',
        }}>
          {/* Glow behind image */}
          <div aria-hidden style={{
            position: 'absolute',
            inset: '10%',
            background: 'radial-gradient(ellipse, rgba(44,127,196,0.2) 0%, transparent 70%)',
            borderRadius: '50%',
            filter: 'blur(40px)',
          }} />

          {/* JACK badge */}
          <div style={{
            position: 'absolute',
            top: '8%',
            right: '4%',
            background: 'var(--blue)',
            color: '#fff',
            padding: '0.5rem 1rem',
            borderRadius: 6,
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: '0.85rem',
            letterSpacing: '0.1em',
            boxShadow: '0 4px 16px rgba(44,127,196,0.5)',
            zIndex: 3,
          }}>
            ✓ ESPECIALISTA JACK
          </div>

          <img
            src="/cliente-maquina.png"
            alt="Sidarta — especialista em máquinas de costura"
            style={{
              width: '100%',
              maxWidth: 460,
              borderRadius: 16,
              position: 'relative',
              zIndex: 2,
              objectFit: 'cover',
              filter: 'brightness(1.05) contrast(1.02)',
              boxShadow: '0 24px 80px rgba(0,0,0,0.6)',
            }}
          />
        </div>
      </div>

      {/* Bottom diagonal cut */}
      <div aria-hidden style={{
        position: 'absolute',
        bottom: -1,
        left: 0,
        right: 0,
        height: 80,
        background: '#F6F6F6',
        clipPath: 'polygon(0 80px, 100% 0, 100% 80px)',
        zIndex: 1,
      }} />

      <style>{`
        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
      `}</style>
    </section>
  );
};

const WaIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.558 4.115 1.529 5.845L.057 23.07a.75.75 0 00.918.908l5.347-1.462A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.96 0-3.794-.534-5.364-1.462l-.384-.228-3.98 1.088 1.12-3.876-.249-.398A9.953 9.953 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
  </svg>
);

export default HeroSection;
