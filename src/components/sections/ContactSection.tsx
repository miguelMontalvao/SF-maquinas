const WA_LINK = 'https://wa.me/5521997032047?text=Olá!%20Vim%20pelo%20site%20e%20preciso%20de%20um%20orçamento.';
const IG_LINK = 'https://www.instagram.com/sfmaquinasdecostura?igsh=MTYwdWhkcnJkdWl5cA%3D%3D';
const MAPS_EMBED = 'https://www.google.com/maps?q=Estr.+do+Gericino,+641+-+Bangu,+Rio+de+Janeiro+-+RJ,+21853-000&output=embed';
const MAPS_LINK = 'https://www.google.com/maps/search/?api=1&query=Estr.+do+Gericino,+641+-+Bangu,+Rio+de+Janeiro+-+RJ,+21853-000';

const ContactSection = () => {
  return (
    <section
      id="contato"
      style={{
        background: 'var(--dark)',
        padding: '6rem 2rem 4rem',
        position: 'relative',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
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
            Fale Conosco
          </span>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            color: '#fff',
            lineHeight: 1.1,
          }}>
            SUA MÁQUINA NÃO PODE<br />
            <span style={{ color: 'var(--blue-light)' }}>ESPERAR. FALE AGORA.</span>
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '0.9fr 1.1fr',
          gap: '2.5rem',
          alignItems: 'stretch',
        }}
          className="contact-grid"
        >
          {/* Left: Contact info cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: '#25D366',
                borderRadius: 14,
                padding: '1.75rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1.25rem',
                transition: 'transform 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'}
            >
              <IconCircle bg="rgba(255,255,255,0.2)">
                <WaIcon />
              </IconCircle>
              <div>
                <div style={{ color: '#fff', fontWeight: 700, fontSize: '1.05rem' }}>WhatsApp</div>
                <div style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.9rem' }}>(21) 99703-2047</div>
              </div>
            </a>

            <a
              href={IG_LINK}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: 'linear-gradient(135deg, #405DE6, #C13584, #FD1D1D, #FCAF45)',
                borderRadius: 14,
                padding: '1.75rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1.25rem',
                transition: 'transform 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'}
            >
              <IconCircle bg="rgba(255,255,255,0.25)">
                <InstaIcon />
              </IconCircle>
              <div>
                <div style={{ color: '#fff', fontWeight: 700, fontSize: '1.05rem' }}>Instagram</div>
                <div style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.9rem' }}>@sfmaquinasdecostura</div>
              </div>
            </a>

            <a
              href={MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: 14,
                padding: '1.75rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1.25rem',
                transition: 'background 0.2s, transform 0.2s',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)';
                (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.1)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.06)';
              }}
            >
              <IconCircle bg="rgba(44,127,196,0.25)">
                <PinIcon />
              </IconCircle>
              <div>
                <div style={{ color: '#fff', fontWeight: 700, fontSize: '1.05rem' }}>Endereço</div>
                <div style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.85rem', lineHeight: 1.5 }}>
                  Estr. do Gericino, 641 — Bangu<br />Rio de Janeiro - RJ, 21853-000
                </div>
              </div>
            </a>

            {/* Big CTA */}
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                marginTop: '0.5rem',
                background: 'var(--blue)',
                borderRadius: 14,
                padding: '1.5rem',
                textAlign: 'center',
                color: '#fff',
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: '1.15rem',
                letterSpacing: '0.02em',
                boxShadow: '0 8px 30px rgba(44,127,196,0.3)',
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 40px rgba(44,127,196,0.45)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 30px rgba(44,127,196,0.3)';
              }}
            >
              PEDIR ORÇAMENTO AGORA →
            </a>
          </div>

          {/* Right: Map */}
          <div style={{
            borderRadius: 14,
            overflow: 'hidden',
            minHeight: 420,
            border: '1px solid rgba(255,255,255,0.12)',
            position: 'relative',
          }}>
            <iframe
              src={MAPS_EMBED}
              width="100%"
              height="100%"
              style={{ border: 0, position: 'absolute', inset: 0, filter: 'grayscale(0.3) contrast(1.05)' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização SF Máquinas de Costura"
            />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

const IconCircle = ({ children, bg }: { children: React.ReactNode; bg: string }) => (
  <div style={{
    width: 48,
    height: 48,
    borderRadius: '50%',
    background: bg,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  }}>
    {children}
  </div>
);

const WaIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.558 4.115 1.529 5.845L.057 23.07a.75.75 0 00.918.908l5.347-1.462A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.96 0-3.794-.534-5.364-1.462l-.384-.228-3.98 1.088 1.12-3.876-.249-.398A9.953 9.953 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
  </svg>
);

const InstaIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="white" stroke="none" />
  </svg>
);

const PinIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--blue-light)" strokeWidth="2">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export default ContactSection;
