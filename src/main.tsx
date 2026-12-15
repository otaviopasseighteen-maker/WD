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
        <div className="character-layer" aria-hidden="true">
          <div className="character-aura" />
          <div className="character-silhouette">
            <div className="hood" />
            <div className="head"><span className="mask" /></div>
            <div className="body-shape"><span className="jacket-line" /></div>
          </div>
          <div className="character-caption">FIG. 01 <span>OPERADOR IDENTIFICADO</span></div>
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
        <div className="access-panel" role="dialog" aria-modal="true" aria-labelledby="panel-title">
          <div className="panel-top"><span><span className="live-dot" /> ACCESS GRANTED</span><button onClick={() => setOpened(null)} aria-label="Fechar painel">×</button></div>
          <span className="panel-index">DEDSEC DATABASE / {(nodes.indexOf(opened) + 1).toString().padStart(2, "0")}</span>
          <h2 id="panel-title">{opened.label}</h2>
          <p>{opened.sub}. Este terminal foi localizado na rede de São Francisco. O arquivo completo será conectado nesta etapa do projeto.</p>
          <div className="panel-footer"><span>STATUS: READY</span><span>ENCRYPTED CONNECTION</span></div>
        </div>
      )}
    </main>
  );
}

createRoot(document.getElementById("root")!).render(<React.StrictMode><App /></React.StrictMode>);