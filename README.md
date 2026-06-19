# SF Máquinas de Costura — Landing Page

Landing page para a SF Máquinas de Costura, especialista em conserto e venda de máquinas JACK e outras marcas no Rio de Janeiro.

## Stack
- React + TypeScript
- Vite

## Estrutura do projeto

```
src/
  components/
    Navbar.tsx                 → menu fixo com link para WhatsApp
    WhatsAppButton.tsx         → botão flutuante de WhatsApp
    Footer.tsx                 → rodapé
    sections/
      HeroSection.tsx          → seção inicial (escura) com foto do Sidarta
      ServicesSection.tsx      → seção de serviços + foto cliente/máquina + sobre
      ExpertiseSection.tsx     → "Nossa Expertise" e "Nosso Compromisso" (escura)
      FAQSection.tsx           → perguntas frequentes (accordion)
      ContactSection.tsx       → WhatsApp, Instagram, endereço e mapa do Google
  index.css                    → tokens de cor, tipografia e estilos globais
  App.tsx                      → monta todas as seções
public/
  cliente-maquina.png          → foto do Sidarta com a máquina JACK
  logo-sf.png                  → logo SF Máquinas de Costura
```

Cada seção do site está separada em seu próprio arquivo, como pedido.

## Como rodar localmente

```bash
npm install
npm run dev
```

O site abre em `http://localhost:5173`.

## Como gerar a versão de produção

```bash
npm run build
```

Os arquivos finais ficam na pasta `dist/`, prontos para subir em qualquer hospedagem (Vercel, Netlify, Hostgator, etc).

## O que já está configurado

- **WhatsApp**: número (21) 99703-2047 em todos os botões e CTAs, incluindo o botão flutuante.
- **Instagram**: link para @sfmaquinasdecostura na seção de contato.
- **Google Maps**: mapa incorporado com o endereço Estr. do Gericino, 641 — Bangu, Rio de Janeiro - RJ, 21853-000.
- **Paleta de cores**: inspirada no site sidartarj.com.br (fundo escuro, vermelho e detalhes) combinada com o azul da logo SF e das máquinas JACK.
- **Foto do cliente**: aparece em destaque na seção de Serviços/Sobre.

## Pontos para personalizar depois

- Substituir os textos de exemplo do FAQ se quiser perguntas diferentes.
- Adicionar mais fotos de máquinas/serviços realizados, se tiver.
- Trocar a foto do hero por outra, se desejar uma imagem diferente da mesma foto usada na seção de serviços.
