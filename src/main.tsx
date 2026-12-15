import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { gsap } from "gsap";
import { ArrowUpRight, Crosshair, Menu, Radio, Shield, Wifi } from "lucide-react";
import "./styles.css";

type NodeInfo = {
  id: string;
  label: string;
  sub: string;
  x: number;
  y: number;
  angle: number;
};

const nodes: NodeInfo[] = [
  { id: "characters", label: "PERSONAGENS", sub: "Identidades na rede", x: 18, y: 25, angle: -22 },
  { id: "story", label: "HISTÓRIA", sub: "Registros recuperados", x: 12, y: 58, angle: -8 },
  { id: "missions", label: "MISSÕES", sub: "Operações disponíveis", x: 30, y: 78, angle: 15 },
  { id: "mechanics", label: "MECÂNICAS", sub: "Sistemas e habilidades", x: 73, y: 20, angle: 8 },
  { id: "activities", label: "MUNDO LIVRE", sub: "Exploração urbana", x: 87, y: 48, angle: 18 },
  { id: "dedsec", label: "DEDSEC", sub: "Acesso à organização", x: 75, y: 77, angle: -12 },
  { id: "tech", label: "TECNOLOGIA", sub: "Dispositivos e hacks", x: 49, y: 11, angle: 0 },
  { id: "gallery", label: "GALERIA", sub: "Evidências visuais", x: 49, y: 88, angle: 0 },
];

const links = [
  [0, 1], [1, 2], [2, 7], [7, 5], [5, 4], [4, 3], [3, 6], [6, 0],
  [0, 6], [6, 3], [1, 6], [2, 5], [7, 1], [7, 4],
];

type PageContent = { kicker: string; title: string; intro: string; facts: { label: string; value: string }[]; sections: { title: string; text: string }[] };

const pageContent: Record<string, PageContent> = {
  characters: {
    kicker: "PERFIS / IDENTIDADES CONECTADAS",
    title: "Pessoas por trás da máscara",
    intro: "Conheça Marcus Holloway e os integrantes da DedSec de São Francisco. Cada pessoa traz habilidades, motivações e uma maneira própria de desafiar o sistema.",
    facts: [{ label: "PROTAGONISTA", value: "Marcus Holloway" }, { label: "COLETIVO", value: "DedSec São Francisco" }, { label: "CIDADE", value: "Bay Area, Califórnia" }],
    sections: [{ title: "Marcus Holloway", text: "Hacker habilidoso que transforma criatividade, tecnologia e improviso em ferramentas para expor abusos de poder." }, { title: "Wrench", text: "Especialista em engenharia e caos tecnológico, conhecido por sua máscara expressiva e personalidade imprevisível." }, { title: "Sitara, Josh e Horatio", text: "Uma equipe com talentos complementares: comunicação, análise, estratégia e ação nas ruas." }]
  },
  story: {
    kicker: "ARQUIVO NARRATIVO / SAN FRANCISCO",
    title: "Uma cidade sob vigilância",
    intro: "Em São Francisco, Marcus se une à DedSec para enfrentar um sistema que transforma dados pessoais em instrumentos de controle. A história acompanha a resistência do grupo e o impacto de suas ações.",
    facts: [{ label: "UNIVERSO", value: "Watch Dogs 2" }, { label: "CENÁRIO", value: "São Francisco e Bay Area" }, { label: "TEMA CENTRAL", value: "Privacidade e vigilância" }],
    sections: [{ title: "O sistema", text: "O ctOS 2.0 conecta infraestrutura, serviços e informações da população em uma rede de vigilância." }, { title: "A resistência", text: "A DedSec expõe manipulações, invade sistemas e usa a própria conectividade da cidade para revelar o que está escondido." }, { title: "A escolha", text: "Cada operação amplia a influência do coletivo e coloca em debate os limites entre informação, liberdade e responsabilidade." }]
  },
  missions: {
    kicker: "OPERAÇÕES / DOSSIÊ DE CAMPO",
    title: "Missões da DedSec",
    intro: "Planeje infiltrações, explore vulnerabilidades e transforme sistemas conectados em oportunidades. A abordagem pode ser furtiva, remota ou direta.",
    facts: [{ label: "ABORDAGENS", value: "Furtividade / Hack / Ação" }, { label: "RECURSOS", value: "Equipe e dispositivos" }, { label: "OBJETIVO", value: "Expor o controle" }],
    sections: [{ title: "Reconhecimento", text: "Observe o ambiente, identifique câmeras, guardas, rotas e dispositivos conectados antes de agir." }, { title: "Infiltração", text: "Use distrações, controle remoto e caminhos alternativos para alcançar áreas restritas." }, { title: "Extração", text: "Conclua o objetivo, recupere evidências e saia da área usando a cidade como cobertura." }]
  },
  mechanics: {
    kicker: "SISTEMAS / JOGABILIDADE",
    title: "Hackeie o ambiente",
    intro: "A cidade é um conjunto de sistemas interligados. Interferir neles muda rotas, cria distrações e abre possibilidades para cada abordagem.",
    facts: [{ label: "SISTEMA", value: "ctOS 2.0" }, { label: "ESTILO", value: "Ação / Stealth / Exploração" }, { label: "CONTROLE", value: "Rede urbana" }],
    sections: [{ title: "Hacking contextual", text: "Interaja com telefones, câmeras, veículos e infraestrutura para criar vantagens." }, { title: "Movimentação", text: "Combine parkour, direção e exploração vertical para atravessar os distritos." }, { title: "Estilo de jogo", text: "Escolha entre evitar confrontos, manipular o cenário à distância ou assumir uma abordagem mais agressiva." }]
  },
  activities: {
    kicker: "EXPLORAÇÃO / BAY AREA",
    title: "A cidade é o playground",
    intro: "Fora das operações principais, São Francisco oferece bairros, encontros, desafios e atividades que ampliam a experiência do mundo aberto.",
    facts: [{ label: "MAPA", value: "São Francisco e arredores" }, { label: "EXPLORAÇÃO", value: "Urbana / Livre" }, { label: "RITMO", value: "No seu tempo" }],
    sections: [{ title: "Descobrir a cidade", text: "Explore ruas, telhados, parques e pontos reconhecíveis da Bay Area." }, { title: "Desafios e encontros", text: "Encontre atividades opcionais e situações emergentes pelo mapa." }, { title: "Mobilidade", text: "Use diferentes veículos e caminhos para atravessar a cidade." }]
  },
  dedsec: {
    kicker: "ORGANIZAÇÃO / CANAL SEGURO",
    title: "Nós somos a DedSec",
    intro: "Um coletivo descentralizado que usa conhecimento, colaboração e exposição pública para contestar sistemas de vigilância e abuso de poder.",
    facts: [{ label: "ESTRUTURA", value: "Coletivo hacker" }, { label: "BASE", value: "São Francisco" }, { label: "FERRAMENTA", value: "Informação" }],
    sections: [{ title: "Propósito", text: "Revelar práticas ocultas e devolver às pessoas o controle sobre seus próprios dados." }, { title: "Colaboração", text: "Cada integrante contribui com competências diferentes; o trabalho em equipe é essencial." }, { title: "Reputação", text: "As ações do grupo circulam pela rede e ajudam a ampliar sua influência." }]
  },
  tech: {
    kicker: "INVENTÁRIO / FERRAMENTAS",
    title: "Tecnologia de campo",
    intro: "Smartphone, dispositivos remotos e engenharia improvisada formam o kit de ferramentas da DedSec.",
    facts: [{ label: "INTERFACE", value: "Smartphone" }, { label: "DISPOSITIVOS", value: "Jumper / Quadricóptero" }, { label: "REDE", value: "Botnet" }],
    sections: [{ title: "Smartphone", text: "O centro de comando para invadir sistemas, manipular dispositivos e obter informações." }, { title: "Jumper e drone", text: "Unidades remotas que alcançam locais difíceis e permitem observar ou interagir sem expor o operador." }, { title: "Botnet", text: "Recurso que alimenta ações de hacking e amplia as possibilidades de interferência digital." }]
  },
  gallery: {
    kicker: "REGISTROS / EVIDÊNCIAS VISUAIS",
    title: "Fragmentos da Bay Area",
    intro: "Um arquivo visual para reunir cenários, personagens, equipamentos e momentos marcantes de Watch Dogs 2.",
    facts: [{ label: "COLEÇÃO", value: "Watch Dogs 2" }, { label: "LOCAL", value: "Bay Area" }, { label: "STATUS", value: "Arquivo em expansão" }],
    sections: [{ title: "A cidade", text: "Pontes, ruas, bairros e paisagens que dão identidade ao cenário." }, { title: "O coletivo", text: "Estilo, máscaras, equipamentos e a cultura visual da DedSec." }, { title: "Operações", text: "Registros de infiltrações, dispositivos e momentos da jornada." }]
  }
};


function App() {
  const [active, setActive] = useState<string | null>(null);
  const [opened, setOpened] = useState<NodeInfo | null>(null);
  const sceneRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useMemo(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );

  useEffect(() => {
    if (reduceMotion || !heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".intro-item", {
        opacity: 0,
        y: 18,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.25,
      });
      gsap.from(".network-node", {
        opacity: 0,
        scale: 0.7,
        duration: 0.65,
        stagger: 0.07,
        ease: "back.out(1.8)",
        delay: 0.65,
      });
      gsap.from(".network-lines", {
        opacity: 0,
        duration: 1.3,
        delay: 0.6,
      });
    }, heroRef);
    return () => ctx.revert();
  }, [reduceMotion]);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    sceneRef.current?.style.setProperty("--cursor-x", `${x}%`);
    sceneRef.current?.style.setProperty("--cursor-y", `${y}%`);
    const nearest = nodes
      .map((node) => ({ node, distance: Math.hypot(node.x - x, (node.y - y) * 1.15) }))
      .sort((a, b) => a.distance - b.distance)[0];
    const nextActive = nearest && nearest.distance < 13 ? nearest.node.id : null;
    sceneRef.current?.style.setProperty("--focus-opacity", nextActive ? "1" : "0");
    setActive((current) => current === nextActive ? current : nextActive);
    if (!reduceMotion && heroRef.current) {
      const dx = (x - 50) / 50;
      const dy = (y - 50) / 50;
      gsap.to(".city-layer", { x: -dx * 10, y: -dy * 7, duration: 0.8, ease: "power2.out" });
      gsap.to(".character-layer", { x: -dx * 18, y: -dy * 11, duration: 1, ease: "power2.out" });
    }
  };

  const selectNode = (node: NodeInfo) => {
    setActive(node.id);
    setOpened(node);
  };

  const activeNode = nodes.find((node) => node.id === active);

  return (
    <main
      className="app-shell"
      ref={sceneRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        setActive(null);
        sceneRef.current?.style.setProperty("--focus-opacity", "0");
        sceneRef.current?.style.setProperty("--cursor-x", "50%");
        sceneRef.current?.style.setProperty("--cursor-y", "50%");
        if (!reduceMotion) {
          gsap.to(".city-layer, .character-layer", { x: 0, y: 0, duration: 1.1, ease: "power3.out" });
        }
      }}
    >
      <div className="city-layer">
        <div className="city-photo" />
        <div className="city-grain" />
      </div>
      <div className="focus-shade" />
      <div className="vignette" />

      <header className="topbar intro-item">
        <a className="brand" href="#" aria-label="DedSec Network home">
          <span className="brand-mark"><Crosshair size={19} /></span>
          <span>DEDSEC<span className="brand-slash"> //</span><small>NETWORK ACCESS</small></span>
        </a>
        <div className="top-status"><span className="live-dot" /> SYSTEM ONLINE <span className="status-divider">/</span> SAN FRANCISCO, CA</div>
        <button className="icon-button" aria-label="Abrir menu"><Menu size={19} /></button>
      </header>

      <section className="hero" ref={heroRef} aria-label="Rede de navegação Watch Dogs 2">
        <div className={`character-layer focus-${active ?? "idle"}`} aria-hidden="true">
          <div className="character-aura" />
          <img className="marcus-render" src="https://www.kindpng.com/picc/m/269-2695487_watch-dogs-2-marcus-holloway-watch-dogs-2.png" alt="" draggable="false" />
          <div className="character-scanline" />
          <div className="character-caption">FIG. 01 <span>{active ? `FOCO / ${nodes.find((node) => node.id === active)?.label}` : "OPERADOR IDENTIFICADO"}</span></div>
        </div>

        <div className="intro-copy">
          <div className="eyebrow intro-item"><span className="eyebrow-line" /> WATCH DOGS 2 <span className="eyebrow-muted">/ 2016</span></div>
          <h1 className="intro-item">THE CITY<br /><em>IS OURS.</em></h1>
          <p className="intro-item">Uma cidade. Milhões de conexões.<br />Escolha um ponto da rede e comece a explorar.</p>
          <div className="access-row intro-item"><span className="access-icon"><Wifi size={15} /></span><span>CONEXÃO SEGURA ESTABELECIDA</span></div>
        </div>

        <svg className="network-lines" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <filter id="glow"><feGaussianBlur stdDeviation="3" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
          </defs>
          {links.map(([from, to], index) => {
            const a = nodes[from]; const b = nodes[to];
            return <g key={index}>
              <line className={active === a.id || active === b.id ? "connection selected" : "connection"} x1={a.x * 10} y1={a.y * 6} x2={b.x * 10} y2={b.y * 6} />
              <line className="data-pulse" x1={a.x * 10} y1={a.y * 6} x2={b.x * 10} y2={b.y * 6} style={{ animationDelay: `${index * -0.63}s` }} />
            </g>;
          })}
        </svg>

        {nodes.map((node, index) => (
          <button
            key={node.id}
            className={`network-node ${active === node.id ? "is-active" : ""}`}
            style={{ left: `${node.x}%`, top: `${node.y}%`, "--node-angle": `${node.angle}deg` } as React.CSSProperties}
            onPointerEnter={() => setActive(node.id)}
            onFocus={() => setActive(node.id)}
            onBlur={() => setActive(null)}
            onClick={() => selectNode(node)}
            aria-label={`Abrir ${node.label}`}
          >
            <span className="node-box"><span className="node-core" /></span>
            <span className="node-label"><b>0{index + 1}</b>{node.label}</span>
          </button>
        ))}

        <div className="network-center" aria-hidden="true">
          <span className="center-ring" /><span className="center-core" />
        </div>

        <div className="side-readout intro-item">
          <span>NETWORK MAP</span><strong>08 <small>NODES</small></strong><i /><span>14 CONNECTIONS</span>
        </div>
        <div className="bottom-readout intro-item">
          <span><Radio size={13} /> LIVE DATA STREAM</span>
          <span className="stream-bars"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></span>
          <span>ENCRYPTION: <b>ACTIVE</b></span>
        </div>
      </section>

      <footer className="footer intro-item">
        <span><Shield size={13} /> DEDSEC COLLECTIVE</span>
        <span>MOVE THROUGH THE NETWORK <ArrowUpRight size={13} /></span>
        <span>EST. SAN FRANCISCO</span>
      </footer>

      {activeNode && !opened && (
        <aside className="node-preview" style={{ left: `clamp(18px, ${activeNode.x}%, calc(100% - 230px))`, top: `clamp(80px, ${activeNode.y}%, calc(100% - 100px))` }}>
          <span>NODE DETECTED / {activeNode.id.toUpperCase()}</span>
          <strong>{activeNode.label}</strong>
          <small>{activeNode.sub}</small>
        </aside>
      )}

      {opened && (
        <section className="page-view" role="dialog" aria-modal="true" aria-labelledby="page-title">
          <header className="page-top">
            <button className="back-to-network" onClick={() => setOpened(null)}>← VOLTAR À REDE</button>
            <span><span className="live-dot" /> DEDSEC DATABASE / {(nodes.indexOf(opened) + 1).toString().padStart(2, "0")}</span>
            <button className="page-close" onClick={() => setOpened(null)} aria-label="Fechar página">×</button>
          </header>
          <div className="page-content">
            <div className="page-main-copy">
              <span className="page-kicker">{pageContent[opened.id].kicker}</span>
              <h2 id="page-title">{pageContent[opened.id].title}</h2>
              <p className="page-intro">{pageContent[opened.id].intro}</p>
              <div className="page-facts">
                {pageContent[opened.id].facts.map((fact) => <div className="page-fact" key={fact.label}><small>{fact.label}</small><strong>{fact.value}</strong></div>)}
              </div>
            </div>
            <div className="page-sections">
              {pageContent[opened.id].sections.map((section, index) => <article className="page-section" key={section.title}><span>0{index + 1} / FILE</span><h3>{section.title}</h3><p>{section.text}</p></article>)}
            </div>
          </div>
          <footer className="page-bottom"><span>WATCH DOGS 2 / SAN FRANCISCO</span><span>CONEXÃO CRIPTOGRAFADA · ACESSO AUTORIZADO</span></footer>
        </section>
      )}
    </main>
  );
}

createRoot(document.getElementById("root")!).render(<React.StrictMode><App /></React.StrictMode>);