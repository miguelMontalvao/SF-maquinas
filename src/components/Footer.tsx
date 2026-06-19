const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer style={{
      background: '#080808',
      padding: '2rem',
      borderTop: '1px solid rgba(255,255,255,0.06)',
    }}>
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <img src="/logo-sf.png" alt="SF Máquinas" style={{ width: 32, height: 32, borderRadius: '50%' }} />
          <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem' }}>
            © {year} SF Máquinas de Costura. Todos os direitos reservados.
          </span>
        </div>
        <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.8rem' }}>
          Mecânico Industrial · Especialista JACK
        </span>
      </div>
    </footer>
  );
};

export default Footer;
