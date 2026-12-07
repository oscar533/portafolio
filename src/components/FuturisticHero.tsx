import React, { useRef, useState } from 'react';
import { Car, FileSpreadsheet, Stethoscope, ShieldCheck, Move } from 'lucide-react';

interface DraggableNode {
  id: string;
  label: string;
  sub: string;
  color: string;
  x: number;
  y: number;
  icon: 'car' | 'ocr' | 'dental' | 'core';
}

const INITIAL_NODES: DraggableNode[] = [
  {
    id: 'vehicular',
    label: 'Gestión Vehicular',
    sub: 'Flotas • Reservas ACID',
    color: '#5C24FF',
    x: -230,
    y: -48,
    icon: 'car',
  },
  {
    id: 'ocr',
    label: 'OCR Facturas → Excel',
    sub: 'Azure IA • XML FEL',
    color: '#FF3BFF',
    x: 230,
    y: -52,
    icon: 'ocr',
  },
  {
    id: 'core',
    label: 'ORBIS Core RBAC',
    sub: 'Multi-Tenant • JWT',
    color: '#38BDF8',
    x: -175,
    y: 78,
    icon: 'core',
  },
  {
    id: 'dental',
    label: 'Clínica Dental',
    sub: 'Expedientes • Agenda',
    color: '#10B981',
    x: 185,
    y: 74,
    icon: 'dental',
  },
];

const renderIcon = (icon: DraggableNode['icon']) => {
  if (icon === 'car') return <Car className="w-4 h-4" />;
  if (icon === 'ocr') return <FileSpreadsheet className="w-4 h-4" />;
  if (icon === 'dental') return <Stethoscope className="w-4 h-4" />;
  return <ShieldCheck className="w-4 h-4" />;
};

/**
 * Botón píldora con atracción magnética hacia el cursor.
 */
function MagneticButton({
  href,
  variant,
  children,
}: {
  href: string;
  variant: 'neon' | 'outline';
  children: React.ReactNode;
}) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.25;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.25;
    setOffset({ x, y });
  };

  return (
    <a
      href={href}
      onMouseMove={handleMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
      className={
        variant === 'neon'
          ? 'neon-pill-btn inline-flex items-center justify-center px-7 py-3 text-sm font-medium text-white tracking-wide'
          : 'inline-flex items-center justify-center px-7 py-3 rounded-full border border-white/35 hover:border-white hover:bg-white/10 text-sm font-medium text-white tracking-wide transition-all duration-200'
      }
    >
      {children}
    </a>
  );
}

/**
 * Hero futurista inspirado en interfaces espaciales/IA:
 * - Tipografía degradada neón + botones píldora magnéticos
 * - Escena orbital 3D con paralaje al cursor y nodos que el usuario puede arrastrar y soltar
 */
export default function FuturisticHero({ email }: { email: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [nodes, setNodes] = useState<DraggableNode[]>(INITIAL_NODES);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const dragOrigin = useRef<{ startX: number; startY: number; nodeX: number; nodeY: number }>({
    startX: 0,
    startY: 0,
    nodeX: 0,
    nodeY: 0,
  });

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx, y: ny });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>, node: DraggableNode) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDraggingId(node.id);
    dragOrigin.current = {
      startX: e.clientX,
      startY: e.clientY,
      nodeX: node.x,
      nodeY: node.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>, id: string) => {
    if (draggingId !== id) return;
    const dx = e.clientX - dragOrigin.current.startX;
    const dy = e.clientY - dragOrigin.current.startY;
    const clampedX = Math.max(-340, Math.min(340, dragOrigin.current.nodeX + dx));
    const clampedY = Math.max(-120, Math.min(120, dragOrigin.current.nodeY + dy));

    setNodes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, x: clampedX, y: clampedY } : n)),
    );
  };

  const handlePointerUp = () => {
    setDraggingId(null);
  };

  return (
    <section
      onMouseMove={handleStageMove}
      onMouseLeave={() => setParallax({ x: 0, y: 0 })}
      className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24 pb-8 text-center"
    >
      {/* Titular futurista centrado */}
      <div className="max-w-4xl mx-auto space-y-5 relative z-10">
        <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-bold tracking-tight leading-[1.06]">
          <span className="text-neon-gradient block">Arquitectura Modular.</span>
          <span className="text-white block mt-1">Software Escalable.</span>
        </h1>

        <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto leading-relaxed">
          Plataforma empresarial multi-empresa <strong className="text-white">ORBIS</strong>:
          control vehicular, lectura inteligente de facturas a Excel con Azure IA y sistemas web
          diseñados para operar a máxima velocidad.
        </p>

        {/* Botones píldora magnéticos */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
          <MagneticButton href="#proyectos" variant="neon">
            Explorar proyectos
          </MagneticButton>
          <MagneticButton href={`mailto:${email}`} variant="outline">
            Contactar
          </MagneticButton>
        </div>
      </div>

      {/* Escena Futurista Interactiva: Infinito Orbital + Esferas + Nodos Arrastrables */}
      <div
        ref={stageRef}
        className="relative mt-10 sm:mt-14 h-[330px] sm:h-[380px] flex items-center justify-center select-none overflow-visible"
      >
        {/* Resplandor de fondo reactivo al cursor */}
        <div
          className="absolute w-[520px] h-[240px] rounded-full blur-[90px] opacity-45 pointer-events-none transition-transform duration-300 ease-out"
          style={{
            background:
              'radial-gradient(circle at 30% 50%, #5C24FF 0%, #FF3BFF 45%, #0EA5E9 85%, transparent 100%)',
            transform: `translate3d(${parallax.x * -35}px, ${parallax.y * -25}px, 0)`,
          }}
        />

        {/* Orbes flotantes con paralaje */}
        <div
          className="hidden sm:block absolute left-[10%] top-[20%] w-9 h-9 rounded-full animate-float-slow pointer-events-none"
          style={{
            background: 'radial-gradient(circle at 30% 30%, #FF80FF, #7C3AED 70%, #1E1B4B)',
            boxShadow: '0 0 28px rgba(255,59,255,0.65)',
            transform: `translate3d(${parallax.x * 48}px, ${parallax.y * 38}px, 0)`,
          }}
        />
        <div
          className="hidden sm:block absolute right-[12%] top-[24%] w-11 h-11 rounded-full animate-float-reverse pointer-events-none"
          style={{
            background: 'radial-gradient(circle at 30% 30%, #7DD3FC, #4F46E5 65%, #0F172A)',
            boxShadow: '0 0 32px rgba(56,189,248,0.6)',
            transform: `translate3d(${parallax.x * -54}px, ${parallax.y * 32}px, 0)`,
          }}
        />
        <div
          className="hidden md:block absolute left-[24%] bottom-[16%] w-4 h-4 rounded-full bg-cyan-400/80 blur-[1px] animate-pulse-glow pointer-events-none"
          style={{
            transform: `translate3d(${parallax.x * 30}px, ${parallax.y * -24}px, 0)`,
          }}
        />

        {/* SVG Central: Infinito Neón 3D + Anillos Orbitales que inclinan con el cursor */}
        <div
          className="relative w-full max-w-[680px] transition-transform duration-200 ease-out pointer-events-none"
          style={{
            transform: `perspective(1000px) rotateX(${parallax.y * -14}deg) rotateY(${parallax.x * 16}deg)`,
          }}
        >
          <svg
            viewBox="0 0 800 320"
            className="w-full h-auto drop-shadow-[0_0_40px_rgba(124,58,237,0.55)]"
            fill="none"
          >
            <defs>
              <linearGradient id="orbisInfinityGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="35%" stopColor="#5C24FF" />
                <stop offset="70%" stopColor="#FF3BFF" />
                <stop offset="100%" stopColor="#38BDF8" />
              </linearGradient>
              <linearGradient id="orbisRibbonGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#818CF8" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#C084FC" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#F472B6" stopOpacity="0.85" />
              </linearGradient>
              <filter id="neonBlur" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="8" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Ondas horizontales de fondo estilo horizonte cibernético */}
            <path
              d="M 20 285 Q 140 165 260 250 T 520 245 T 780 280"
              stroke="url(#orbisInfinityGrad)"
              strokeOpacity="0.22"
              strokeWidth="1.5"
            />
            <path
              d="M 40 300 Q 210 190 380 260 T 760 295"
              stroke="#38BDF8"
              strokeOpacity="0.16"
              strokeWidth="1.2"
            />

            {/* Cinta Infinito Principal (ORBIS Core) */}
            <path
              d="M 210 165 C 210 85, 345 85, 400 165 C 455 245, 590 245, 590 165 C 590 85, 455 85, 400 165 C 345 245, 210 245, 210 165 Z"
              stroke="url(#orbisInfinityGrad)"
              strokeWidth="28"
              strokeLinecap="round"
              strokeOpacity="0.25"
              filter="url(#neonBlur)"
            />
            <path
              d="M 210 165 C 210 85, 345 85, 400 165 C 455 245, 590 245, 590 165 C 590 85, 455 85, 400 165 C 345 245, 210 245, 210 165 Z"
              stroke="url(#orbisRibbonGlow)"
              strokeWidth="12"
              strokeLinecap="round"
            />
            {/* Flujo de energía animado recorriendo el infinito */}
            <path
              d="M 210 165 C 210 85, 345 85, 400 165 C 455 245, 590 245, 590 165 C 590 85, 455 85, 400 165 C 345 245, 210 245, 210 165 Z"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeOpacity="0.85"
              className="animate-dash-flow"
            />

            {/* Núcleo central luminoso */}
            <circle cx="400" cy="165" r="14" fill="#0B0A18" stroke="#FF3BFF" strokeWidth="3" />
            <circle cx="400" cy="165" r="5" fill="#38BDF8" />
          </svg>
        </div>

        {/* Nodos interactivos ARRASTRABLES (desktop / tablet) */}
        <div className="hidden md:block absolute inset-0 pointer-events-none">
          {nodes.map((node) => {
            const isDragging = draggingId === node.id;
            return (
              <div
                key={node.id}
                onPointerDown={(e) => handlePointerDown(e, node)}
                onPointerMove={(e) => handlePointerMove(e, node.id)}
                onPointerUp={handlePointerUp}
                style={{
                  left: '50%',
                  top: '50%',
                  transform: `translate3d(calc(-50% + ${node.x + parallax.x * 16}px), calc(-50% + ${node.y + parallax.y * 12}px), 0) scale(${isDragging ? 1.08 : 1})`,
                  boxShadow: isDragging
                    ? `0 0 36px ${node.color}88`
                    : `0 12px 32px -12px rgba(0,0,0,0.85), 0 0 18px ${node.color}25`,
                  borderColor: isDragging ? node.color : 'rgba(255,255,255,0.12)',
                }}
                className={`pointer-events-auto absolute glass-panel rounded-2xl px-4 py-3 flex items-center gap-3 transition-shadow ${
                  isDragging ? 'cursor-grabbing z-30' : 'cursor-grab hover:border-fuchsia-400/50 z-20'
                }`}
              >
                <span
                  className="w-8 h-8 rounded-xl flex items-center justify-center text-white shrink-0"
                  style={{
                    background: `linear-gradient(135deg, ${node.color}, #1E1B4B)`,
                    boxShadow: `0 0 14px ${node.color}70`,
                  }}
                >
                  {renderIcon(node.icon)}
                </span>
                <div className="text-left">
                  <p className="text-xs font-semibold text-white leading-tight">{node.label}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">{node.sub}</p>
                </div>
                <Move className="w-3.5 h-3.5 text-slate-500 ml-1 shrink-0" />
              </div>
            );
          })}
        </div>

        {/* Etiqueta discreta de interacción */}
        <div className="hidden md:inline-flex items-center gap-1.5 absolute bottom-1 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] text-slate-400">
          <Move className="w-3 h-3 text-fuchsia-400" />
          Arrastra los módulos o mueve el cursor sobre la escena
        </div>
      </div>
    </section>
  );
}
