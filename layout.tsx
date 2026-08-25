"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const instagram = "https://www.instagram.com/edu_vicent/";

const services = [
  { number: "01", title: "Cor & reflexo", text: "Cores construídas com precisão para respeitar sua pele, sua textura e a saúde dos fios." },
  { number: "02", title: "Iluminados", text: "Pontos de luz desenhados para criar dimensão, movimento e uma beleza que continua natural." },
  { number: "03", title: "Corte com intenção", text: "Forma, caimento e leveza pensados para valorizar o rosto e funcionar também fora do salão." },
  { number: "04", title: "Imagem & estilo", text: "Uma leitura personalizada para alinhar cabelo, identidade e a imagem que você quer comunicar." },
];

const gallery = [
  { src: "/images/trabalho-loiro-camadas.jpg", alt: "Cabelo loiro iluminado com corte em camadas", className: "gallery-main" },
  { src: "/images/trabalho-cobre.jpg", alt: "Cabelo acobreado com acabamento brilhante", className: "gallery-tall" },
  { src: "/images/trabalho-cachos.jpg", alt: "Cachos iluminados e definidos", className: "gallery-small" },
  { src: "/images/trabalho-loiro-frio.jpg", alt: "Loiro frio com raiz esfumada", className: "gallery-wide" },
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className={`arrow ${diagonal ? "diagonal" : ""}`}>→</span>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reveal = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.12 }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => reveal.observe(el));
    const onScroll = () => {
      const available = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(available > 0 ? (window.scrollY / available) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      reveal.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <main>
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <header className="site-header">
        <a href="#inicio" className="brand" aria-label="Edu Vicente - início"><span>EDU</span> VICENTE</a>
        <nav className={menuOpen ? "nav open" : "nav"} aria-label="Navegação principal">
          <a href="#especialidades" onClick={() => setMenuOpen(false)}>Especialidades</a>
          <a href="#trabalhos" onClick={() => setMenuOpen(false)}>Trabalhos</a>
          <a href="#sobre" onClick={() => setMenuOpen(false)}>Edu Vicente</a>
          <a href="#contato" onClick={() => setMenuOpen(false)}>Contato</a>
        </nav>
        <a className="header-cta" href={instagram} target="_blank" rel="noreferrer">Agendar horário <Arrow /></a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu" aria-expanded={menuOpen}><span /><span /></button>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-copy" data-reveal>
          <p className="eyebrow">Hair artist · Barueri, SP</p>
          <h1>O cabelo certo<br />não muda quem<br />você é. <em>Revela.</em></h1>
          <p className="hero-text">Cor, reflexo e imagem construídos ao redor de você — com técnica, escuta e um olhar verdadeiramente personalizado.</p>
          <div className="hero-actions">
            <a className="button button-dark" href={instagram} target="_blank" rel="noreferrer">Quero viver essa experiência <Arrow /></a>
            <a className="text-link" href="#trabalhos">Conheça o trabalho <span>↓</span></a>
          </div>
          <div className="hero-proof"><strong>+1.500</strong><span>mulheres já viveram<br />essa transformação</span></div>
        </div>
        <div className="hero-visual" data-reveal>
          <div className="gold-orbit" />
          <p className="vertical-note">COR · REFLEXO · IMAGEM</p>
          <Image src="/images/edu-vicente.png" alt="Edu Vicente, especialista em cor e reflexo" width={1122} height={1402} priority sizes="(max-width: 760px) 100vw, 46vw" />
          <div className="hero-signature">Edu <span>Vicente</span></div>
          <div className="hero-card"><span>Especialidade</span><strong>Beleza com<br />identidade.</strong></div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true"><div>COLORAÇÃO <i>✦</i> ILUMINADOS <i>✦</i> CORTE <i>✦</i> VISAGISMO <i>✦</i> CONSULTORIA DE IMAGEM <i>✦</i> COLORAÇÃO <i>✦</i> ILUMINADOS <i>✦</i> CORTE <i>✦</i></div></div>

      <section className="intro section-shell" id="especialidades">
        <div className="section-kicker" data-reveal><span>01</span> A assinatura</div>
        <div className="intro-grid">
          <h2 data-reveal>Não é sobre seguir tendências.<br /><em>É sobre encontrar a sua.</em></h2>
          <p data-reveal>Cada cabelo tem uma história, uma textura e uma rotina. Por isso, cada resultado começa muito antes da técnica: começa com uma conversa.</p>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" data-reveal key={service.number}>
              <span>{service.number}</span><h3>{service.title}</h3><p>{service.text}</p><div className="service-line"><Arrow diagonal /></div>
            </article>
          ))}
        </div>
      </section>

      <section className="manifesto">
        <div className="manifesto-sticky">
          <p className="eyebrow gold">Uma experiência, não apenas um serviço</p>
          <h2 data-reveal>O luxo está em<br />ser <em>compreendida.</em></h2>
          <p data-reveal>Sem fórmulas prontas. Sem transformar você em outra pessoa. Aqui, técnica e sensibilidade se encontram para criar um resultado que parece ter nascido com você.</p>
          <a href={instagram} target="_blank" rel="noreferrer" className="button button-gold">Conversar com o Edu <Arrow /></a>
        </div>
        <div className="manifesto-image" data-reveal>
          <Image src="/images/trabalho-loiro-camadas.jpg" alt="Resultado de cabelo loiro iluminado" width={1440} height={1757} sizes="(max-width: 760px) 100vw, 50vw" />
          <div className="floating-quote">“A cor perfeita é aquela que ilumina você — não apenas o cabelo.”</div>
        </div>
      </section>

      <section className="portfolio section-shell" id="trabalhos">
        <div className="section-heading" data-reveal>
          <div className="section-kicker"><span>02</span> Portfólio</div>
          <h2>Resultados que<br /><em>falam por si.</em></h2>
          <a href={instagram} target="_blank" rel="noreferrer" className="text-link">Ver mais no Instagram <Arrow diagonal /></a>
        </div>
        <div className="gallery">
          {gallery.map((item, index) => (
            <figure className={item.className} data-reveal key={item.src}>
              <Image src={item.src} alt={item.alt} width={1653} height={2048} sizes="(max-width: 760px) 100vw, 55vw" />
              <figcaption><span>0{index + 1}</span>{index === 0 ? "Loiro dimensional" : index === 1 ? "Cobre luminoso" : index === 2 ? "Cachos iluminados" : "Loiro de assinatura"}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="process section-shell">
        <div className="section-kicker" data-reveal><span>03</span> Sua experiência</div>
        <h2 data-reveal>Do primeiro olhar<br />ao último <em>movimento.</em></h2>
        <div className="process-steps">
          <article data-reveal><span>01</span><div><h3>Escuta</h3><p>Entendemos seu momento, sua rotina e o que você deseja comunicar.</p></div></article>
          <article data-reveal><span>02</span><div><h3>Leitura</h3><p>Analisamos cor, textura, proporções e possibilidades reais para os fios.</p></div></article>
          <article data-reveal><span>03</span><div><h3>Criação</h3><p>A técnica é executada de forma personalizada, sem atalhos ou resultados genéricos.</p></div></article>
          <article data-reveal><span>04</span><div><h3>Continuidade</h3><p>Você sai sabendo como preservar o brilho, a forma e a saúde do cabelo.</p></div></article>
        </div>
      </section>

      <section className="about" id="sobre">
        <div className="about-image" data-reveal><Image src="/images/edu-vicente.png" alt="Edu Vicente sentado com uma tesoura profissional" width={1122} height={1402} sizes="(max-width: 760px) 100vw, 48vw" /></div>
        <div className="about-copy" data-reveal>
          <div className="section-kicker light"><span>04</span> Por trás da cadeira</div>
          <p className="about-name">EDUARDO VICENTE</p>
          <h2>Especialista em cor.<br />Consultor de imagem.<br /><em>Artista por essência.</em></h2>
          <p>Mais do que executar uma técnica, Edu observa. Sua assinatura está no equilíbrio entre cor, movimento e personalidade — criando cabelos que não pedem explicação, apenas presença.</p>
          <a href={instagram} target="_blank" rel="noreferrer" className="text-link light-link">Conhecer o Instagram <Arrow diagonal /></a>
        </div>
      </section>

      <section className="contact section-shell" id="contato">
        <p className="eyebrow" data-reveal>Seu próximo cabelo começa aqui</p>
        <h2 data-reveal>Pronta para se<br /><em>reconhecer de novo?</em></h2>
        <p data-reveal>Conte ao Edu o que você imagina. A partir daí, a experiência é construída para você.</p>
        <a className="button button-dark contact-button" href={instagram} target="_blank" rel="noreferrer">Agendar pelo Instagram <Arrow /></a>
        <div className="contact-meta">
          <div><span>Studio</span><strong>Edu Coiffeur</strong></div>
          <div><span>Endereço</span><strong>Avenida da Aldeia, 660<br />Barueri — SP</strong></div>
          <div><span>Instagram</span><strong>@edu_vicent</strong></div>
        </div>
      </section>

      <footer>
        <a href="#inicio" className="footer-brand"><span>EDU</span> VICENTE</a>
        <p>Cor · Reflexo · Imagem</p>
        <p>© 2026 Edu Vicente. Todos os direitos reservados.</p>
      </footer>
      <a className="floating-contact" href={instagram} target="_blank" rel="noreferrer" aria-label="Agendar pelo Instagram"><span>Agendar</span><Arrow diagonal /></a>
    </main>
  );
}
