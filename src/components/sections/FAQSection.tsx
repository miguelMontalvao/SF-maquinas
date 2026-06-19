import { useState } from 'react';

const faqs = [
  {
    q: 'Quais regiões vocês atendem?',
    a: 'Cobrimos toda a Zona Oeste do Rio de Janeiro (Bangu, Campo Grande, Taquara) e a Baixada Fluminense (Duque de Caxias, Nova Iguaçu). Consulte disponibilidade para outras regiões pelo WhatsApp.',
  },
  {
    q: 'Vocês consertam máquinas de outras marcas além da JACK?',
    a: 'Sim! Nossa equipe técnica é especializada em conserto, manutenção e revisão de máquinas industriais (reta, overlock, galoneira) e domésticas de todas as marcas do mercado.',
  },
  {
    q: 'O atendimento é feito no meu endereço?',
    a: 'Sim, realizamos consertos e manutenções diretamente na sua oficina ou ateliê, evitando que você precise transportar o equipamento.',
  },
  {
    q: 'As máquinas JACK vendidas têm garantia?',
    a: 'Sim, trabalhamos com máquinas novas e seminovas da marca JACK, todas com garantia. Também consertamos painéis e placas eletrônicas dos modelos JACK.',
  },
  {
    q: 'Quanto tempo leva um orçamento?',
    a: 'Nosso atendimento é rápido — respondemos pelo WhatsApp em até 24h, com orçamentos transparentes e sem surpresas.',
  },
  {
    q: 'As peças usadas no conserto são originais?',
    a: 'Sim, utilizamos apenas peças originais para garantir a durabilidade e a performance do seu equipamento a longo prazo.',
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      style={{
        background: 'var(--gray-light)',
        padding: '6rem 2rem',
      }}
    >
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span style={{
            display: 'inline-block',
            color: 'var(--blue)',
            fontWeight: 700,
            fontSize: '0.8rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            marginBottom: '0.75rem',
          }}>
            Dúvidas Frequentes
          </span>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 'clamp(2rem, 4vw, 2.75rem)',
            color: 'var(--text-dark)',
            lineHeight: 1.1,
          }}>
            PERGUNTAS QUE VOCÊ<br />
            <span style={{ color: 'var(--blue)' }}>PODE TER</span>
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={faq.q}
                style={{
                  background: '#fff',
                  borderRadius: 10,
                  border: '1px solid var(--gray-mid)',
                  overflow: 'hidden',
                  transition: 'border-color 0.2s',
                  borderColor: isOpen ? 'var(--blue)' : 'var(--gray-mid)',
                }}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    background: 'none',
                    border: 'none',
                    padding: '1.25rem 1.5rem',
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <span style={{
                    fontWeight: 600,
                    fontSize: '0.98rem',
                    color: 'var(--text-dark)',
                    fontFamily: 'var(--font-body)',
                  }}>
                    {faq.q}
                  </span>
                  <span style={{
                    flexShrink: 0,
                    marginLeft: '1rem',
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    background: isOpen ? 'var(--blue)' : 'var(--gray-light)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'transform 0.25s, background 0.2s',
                    transform: isOpen ? 'rotate(45deg)' : 'rotate(0)',
                  }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                      <path d="M12 5v14M5 12h14" stroke={isOpen ? '#fff' : 'var(--gray-text)'} strokeWidth="2.5" strokeLinecap="round" />
                    </svg>
                  </span>
                </button>
                <div style={{
                  maxHeight: isOpen ? 200 : 0,
                  opacity: isOpen ? 1 : 0,
                  overflow: 'hidden',
                  transition: 'max-height 0.3s ease, opacity 0.25s ease',
                }}>
                  <p style={{
                    padding: '0 1.5rem 1.25rem',
                    color: 'var(--gray-text)',
                    fontSize: '0.92rem',
                    lineHeight: 1.7,
                  }}>
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
