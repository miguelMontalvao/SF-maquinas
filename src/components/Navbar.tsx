import { useState, useEffect } from 'react';

const WA_LINK = 'https://wa.me/5521997032047?text=Olá!%20Vim%20pelo%20site%20e%20preciso%20de%20um%20orçamento.';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Início',    href: '#hero' },
    { label: 'Serviços',  href: '#servicos' },
    { label: 'Sobre',     href: '#sobre' },
    { label: 'FAQ',       href: '#faq' },
    { label: 'Contato',   href: '#contato' },
  ];

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: scrolled ? 'rgba(13,13,13,0.97)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
        transition: 'background 0.3s ease, border 0.3s ease',
        padding: '0 2rem',
      }}
    >
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 72,
      }}>
        {/* Logo */}
        <a href="#hero" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <img src="/logo-sf.png" alt="SF Máquinas de Costura" style={{ width: 44, height: 44, borderRadius: '50%', background: '#fff' }} />
          <span style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '1.3rem',
            color: '#fff',
            letterSpacing: '0.02em',
            lineHeight: 1.1,
          }}>
            SF Máquinas<br />
            <span style={{ fontSize: '0.75rem', fontWeight: 400, color: 'rgba(255,255,255,0.6)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              de Costura
            </span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul style={{
          display: 'flex',
          gap: '2rem',
          listStyle: 'none',
          alignItems: 'center',
        }}
          className="nav-desktop"
        >
          {navLinks.map(link => (
            <li key={link.href}>
              <a
                href={link.href}
                style={{
                  color: 'rgba(255,255,255,0.8)',
                  fontFamily: 'var(--font-body)',
                  fontWeight: 500,
                  fontSize: '0.9rem',
                  letterSpacing: '0.02em',
                  transition: 'color 0.2s',
                  padding: '0.3rem 0',
                  borderBottom: '2px solid transparent',
                }}
                onMouseEnter={e => {
                  (e.target as HTMLElement).style.color = '#fff';
                  (e.target as HTMLElement).style.borderBottomColor = 'var(--blue)';
                }}
                onMouseLeave={e => {
                  (e.target as HTMLElement).style.color = 'rgba(255,255,255,0.8)';
                  (e.target as HTMLElement).style.borderBottomColor = 'transparent';
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: '#25D366',
                color: '#fff',
                fontWeight: 600,
                fontSize: '0.85rem',
                padding: '0.55rem 1.2rem',
                borderRadius: 6,
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                transition: 'background 0.2s, transform 0.15s',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.background = '#1db954';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background = '#25D366';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
              }}
            >
              <WhatsAppIcon size={16} /> Falar no WhatsApp
            </a>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '0.4rem',
            display: 'none',
            flexDirection: 'column',
            gap: 5,
          }}
          className="nav-hamburger"
        >
          {[0, 1, 2].map(i => (
            <span key={i} style={{
              display: 'block',
              width: 24,
              height: 2,
              background: '#fff',
              borderRadius: 2,
              transition: 'transform 0.2s',
            }} />
          ))}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          background: 'rgba(13,13,13,0.98)',
          padding: '1.5rem 2rem',
          borderTop: '1px solid rgba(255,255,255,0.08)',
        }}>
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: 'block',
                color: 'rgba(255,255,255,0.85)',
                padding: '0.75rem 0',
                fontWeight: 500,
                fontSize: '1rem',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'block',
              marginTop: '1rem',
              background: '#25D366',
              color: '#fff',
              fontWeight: 600,
              padding: '0.75rem 1rem',
              borderRadius: 6,
              textAlign: 'center',
            }}
          >
            Falar no WhatsApp
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-hamburger { display: flex !important; }
        }
      `}</style>
    </nav>
  );
};

const WhatsAppIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.558 4.115 1.529 5.845L.057 23.07a.75.75 0 00.918.908l5.347-1.462A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.96 0-3.794-.534-5.364-1.462l-.384-.228-3.98 1.088 1.12-3.876-.249-.398A9.953 9.953 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
  </svg>
);

export default Navbar;
