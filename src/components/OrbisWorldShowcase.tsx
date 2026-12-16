import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Car,
  ScanLine,
  Stethoscope,
  Inbox,
  Shield,
  Database,
  RotateCcw,
  Layers,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface OrbisSystemNode {
  id: string;
  nombre: string;
  corto: string;
  sub: string;
  href: string;
  angleDeg: number;
  color: string;
  icon: React.ComponentType<{ className?: string }>;
}

const ORBIS_SYSTEMS: OrbisSystemNode[] = [
  {
    id: 'central',
    nombre: 'ORBIS Central',
    corto: 'ORBIS Central',
    sub: 'RBAC · Multi-Empresa',
    href: '#proyectos',
    angleDeg: -90,
    color: '#818CF8',
    icon: Shield,
  },
  {
    id: 'vehicular',
    nombre: 'Control Vehicular',
    corto: 'Vehicular',
    sub: 'Flota · Calendario',
    href: '/proyectos/orbis-vehicular',
    angleDeg: -30,
    color: '#34D399',
    icon: Car,
  },
  {
    id: 'contabilidad',
    nombre: 'Contabilidad OCR',
    corto: 'Contabilidad',
    sub: 'Azure IA · Excel',
    href: '/proyectos/orbis-contabilidad',
    angleDeg: 30,
    color: '#38BDF8',
    icon: ScanLine,
  },
  {
    id: 'infra',
    nombre: 'Núcleo Docker',
    corto: 'Infraestructura',
    sub: 'Docker · PostgreSQL',
    href: '#capacidades',
    angleDeg: 90,
    color: '#A78BFA',
    icon: Database,
  },
  {
    id: 'dental',
    nombre: 'Clínica Dental',
    corto: 'Clínica Dental',
    sub: 'Agenda · Odontograma',
    href: '/proyectos/orbis-clinica-dental',
    angleDeg: 150,
    color: '#2DD4BF',
    icon: Stethoscope,
  },
  {
    id: 'tickets',
    nombre: 'Mesa de Ayuda',
    corto: 'Tickets SLA',
    sub: 'Bandejas · Adjuntos',
    href: '#proyectos',
    angleDeg: 210,
    color: '#F59E0B',
    icon: Inbox,
  },
];

// 12 fragmentos poligonales exteriores del mundo para destruir / reconstruir con GSAP
const GLOBE_SHARDS = Array.from({ length: 12 }, (_, idx) => {
  const angle = (idx * 30 - 90) * (Math.PI / 180);
  const nextAngle = ((idx + 1) * 30 - 90) * (Math.PI / 180);
  const midAngle = ((idx + 0.5) * 30 - 90) * (Math.PI / 180);
  const rInner = 64;
  const rOuter = 86;
  const rPeak = 93;

  const p1x = 110 + Math.cos(angle) * rInner;
  const p1y = 110 + Math.sin(angle) * rInner;
  const p2x = 110 + Math.cos(angle) * rOuter;
  const p2y = 110 + Math.sin(angle) * rOuter;
  const p3x = 110 + Math.cos(midAngle) * rPeak;
  const p3y = 110 + Math.sin(midAngle) * rPeak;
  const p4x = 110 + Math.cos(nextAngle) * rOuter;
  const p4y = 110 + Math.sin(nextAngle) * rOuter;
  const p5x = 110 + Math.cos(nextAngle) * rInner;
  const p5y = 110 + Math.sin(nextAngle) * rInner;

  return {
    id: idx,
    points: `${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)} ${p3x.toFixed(1)},${p3y.toFixed(1)} ${p4x.toFixed(1)},${p4y.toFixed(1)} ${p5x.toFixed(1)},${p5y.toFixed(1)}`,
    explodeX: Math.cos(midAngle) * (46 + (idx % 3) * 14),
    explodeY: Math.sin(midAngle) * (46 + (idx % 3) * 14),
    explodeRot: (idx % 2 === 0 ? 1 : -1) * (24 + (idx % 4) * 12),
    dotX: 110 + Math.cos(midAngle) * rOuter,
    dotY: 110 + Math.sin(midAngle) * rOuter,
  };
});

export default function OrbisWorldShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const orbitRingRef = useRef<HTMLDivElement>(null);
  const globeWireRef = useRef<SVGGElement>(null);
  const globeCoreRef = useRef<HTMLDivElement>(null);
  const handRef = useRef<HTMLImageElement>(null);

  const [isDestroyed, setIsDestroyed] = useState<boolean>(false);

  // Animación GSAP + ScrollTrigger: desglosa los sistemas y hace girar el mundo con las aplicaciones
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: '(min-width: 768px)',
          isMobile: '(max-width: 767px)',
        },
        (context) => {
          const { isDesktop } = context.conditions as { isDesktop: boolean };
          const orbitRadius = isDesktop ? 196 : 128;

          const nodeWrappers = gsap.utils.toArray<HTMLElement>('.orbis-node-pos');
          const nodeCounters = gsap.utils.toArray<HTMLElement>('.orbis-node-counter');
          const beamLines = gsap.utils.toArray<SVGLineElement>('.orbis-beam');
          const shards = gsap.utils.toArray<SVGGElement>('.orbis-shard');

          // Posición inicial más cercana al núcleo para un desglose fluido al bajar
          nodeWrappers.forEach((el, i) => {
            const rad = (ORBIS_SYSTEMS[i].angleDeg * Math.PI) / 180;
            const startR = orbitRadius * 0.64;
            gsap.set(el, {
              x: Math.cos(rad) * startR,
              y: Math.sin(rad) * startR,
              scale: 0.88,
              opacity: 0.92,
            });
          });

          gsap.set(beamLines, { opacity: 0.2 });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top+=48',
              end: isDesktop ? '+=1350' : '+=950',
              pin: true,
              scrub: 1,
              anticipatePin: 1,
            },
          });

          // Fase 1: Desglose radial de sistemas y expansión de la malla exterior
          nodeWrappers.forEach((el, i) => {
            const rad = (ORBIS_SYSTEMS[i].angleDeg * Math.PI) / 180;
            tl.to(
              el,
              {
                x: Math.cos(rad) * orbitRadius,
                y: Math.sin(rad) * orbitRadius,
                scale: 1,
                opacity: 1,
                ease: 'power2.out',
                duration: 0.28,
              },
              0,
            );
          });

          tl.to(beamLines, { opacity: 0.72, duration: 0.28, ease: 'power2.out' }, 0);

          shards.forEach((shard, i) => {
            const s = GLOBE_SHARDS[i];
            tl.to(
              shard,
              {
                x: s.explodeX * 0.26,
                y: s.explodeY * 0.26,
                rotation: s.explodeRot * 0.22,
                transformOrigin: '110px 110px',
                duration: 0.28,
                ease: 'power2.out',
              },
              0,
            );
          });

          // Fase 2: El mundo y las aplicaciones giran juntos con el scroll (tarjetas siempre niveladas)
          tl.to(
            orbitRingRef.current,
            {
              rotation: 240,
              ease: 'none',
              duration: 0.74,
            },
            0.14,
          );

          tl.to(
            nodeCounters,
            {
              rotation: -240,
              ease: 'none',
              duration: 0.74,
            },
            0.14,
          );

          tl.to(
            globeWireRef.current,
            {
              rotation: 360,
              transformOrigin: '110px 110px',
              ease: 'none',
              duration: 0.86,
            },
            0.04,
          );

          tl.to(
            globeCoreRef.current,
            {
              y: -10,
              duration: 0.45,
              yoyo: true,
              repeat: 1,
              ease: 'sine.inOut',
            },
            0.1,
          );

          // Fase 3: Reconstrucción limpia de los fragmentos del mundo
          tl.to(
            shards,
            {
              x: 0,
              y: 0,
              rotation: 0,
              duration: 0.18,
              ease: 'back.out(1.4)',
            },
            0.82,
          );
        },
      );

      // Respiración suave de la mano robótica
      if (handRef.current) {
        gsap.to(handRef.current, {
          y: -5,
          duration: 3.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Control manual: Destruir / Desglosar y Reconstruir
  const handleToggleDestroy = (destroy: boolean) => {
    setIsDestroyed(destroy);
    if (!sectionRef.current) return;

    const shards = sectionRef.current.querySelectorAll('.orbis-shard-manual');
    const nodesInner = sectionRef.current.querySelectorAll('.orbis-node-burst');
    const coreRing = sectionRef.current.querySelector('.orbis-core-sphere');

    if (destroy) {
      shards.forEach((el, i) => {
        const s = GLOBE_SHARDS[i];
        gsap.to(el, {
          x: s.explodeX,
          y: s.explodeY,
          rotation: s.explodeRot,
          opacity: 0.85,
          scale: 0.92,
          transformOrigin: '110px 110px',
          duration: 0.85,
          delay: i * 0.02,
          ease: 'expo.out',
        });
      });

      nodesInner.forEach((el, i) => {
        const rad = (ORBIS_SYSTEMS[i].angleDeg * Math.PI) / 180;
        gsap.to(el, {
          x: Math.cos(rad) * 30,
          y: Math.sin(rad) * 30,
          scale: 1.08,
          duration: 0.75,
          delay: i * 0.035,
          ease: 'back.out(1.7)',
        });
      });

      if (coreRing) {
        gsap.to(coreRing, { scale: 0.82, opacity: 0.65, duration: 0.6, ease: 'power3.out' });
      }
    } else {
      gsap.to(shards, {
        x: 0,
        y: 0,
        rotation: 0,
        opacity: 1,
        scale: 1,
        duration: 0.9,
        stagger: { each: 0.025, from: 'center' },
        ease: 'elastic.out(1, 0.65)',
      });

      gsap.to(nodesInner, {
        x: 0,
        y: 0,
        scale: 1,
        duration: 0.75,
        stagger: 0.03,
        ease: 'back.out(1.6)',
      });

      if (coreRing) {
        gsap.to(coreRing, { scale: 1, opacity: 1, duration: 0.7, ease: 'back.out(1.5)' });
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      id="ecosistema"
      className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 pt-2 pb-10 select-none"
    >
      {/* Control flotante minimalista y limpio (sin marco ni pie de página) */}
      <div className="relative z-30 flex justify-center mb-1">
        <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white/[0.04] border border-white/[0.1] backdrop-blur-md">
          <button
            type="button"
            onClick={() => handleToggleDestroy(true)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
              isDestroyed
                ? 'bg-sky-400 text-slate-950 font-semibold shadow-[0_0_16px_rgba(56,189,248,0.45)]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Desglosar
          </button>
          <button
            type="button"
            onClick={() => handleToggleDestroy(false)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
              !isDestroyed
                ? 'bg-white/15 text-white font-semibold'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reconstruir
          </button>
        </div>
      </div>

      {/* Escenario inmersivo integrado al fondo (sin bordes ni pie de página bajo la mano) */}
      <div className="relative h-[500px] sm:h-[620px] w-full flex items-center justify-center overflow-visible">
        {/* Resplandor atmosférico sutil detrás del mundo */}
        <div
          className="pointer-events-none absolute left-1/2 top-[39%] -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] sm:w-[540px] sm:h-[540px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(56,189,248,0.18) 0%, rgba(92,36,255,0.10) 40%, rgba(0,0,0,0) 70%)',
          }}
        />

        {/* Mano robótica centrada fundida de forma limpia con el fondo oscuro */}
        <div className="pointer-events-none absolute inset-0 flex items-end justify-center overflow-hidden">
          <img
            ref={handRef}
            src="/images/robot-hand-center.jpg"
            alt="Mano robótica sosteniendo el mundo de sistemas ORBIS"
            className="w-full h-full object-cover object-bottom max-w-[1040px] mix-blend-lighten"
            style={{
              maskImage:
                'radial-gradient(ellipse 68% 78% at 50% 68%, black 42%, transparent 88%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 68% 78% at 50% 68%, black 42%, transparent 88%)',
            }}
          />
        </div>

        {/* Destello suave sobre el centro de la palma robótica */}
        <div
          className="pointer-events-none absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 w-28 h-12 rounded-full blur-xl"
          style={{
            background:
              'radial-gradient(circle, rgba(125,211,252,0.8) 0%, rgba(56,189,248,0) 75%)',
          }}
        />

        {/* Mundo poligonal + Órbita de aplicaciones centrados sobre la palma */}
        <div className="absolute left-1/2 top-[39%] -translate-x-1/2 -translate-y-1/2">
          {/* Mundo Poligonal SVG */}
          <div ref={globeCoreRef} className="relative flex items-center justify-center">
            <svg
              viewBox="0 0 220 220"
              className="w-[162px] h-[162px] sm:w-[228px] sm:h-[228px] overflow-visible drop-shadow-[0_0_32px_rgba(56,189,248,0.5)]"
              aria-label="Mundo poligonal interactivo ORBIS"
            >
              <defs>
                <radialGradient id="orbisGlobeFill" cx="38%" cy="32%" r="65%">
                  <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.95" />
                  <stop offset="45%" stopColor="#38BDF8" stopOpacity="0.72" />
                  <stop offset="82%" stopColor="#4338CA" stopOpacity="0.58" />
                  <stop offset="100%" stopColor="#090B14" stopOpacity="0.4" />
                </radialGradient>
                <clipPath id="orbisSphereClip">
                  <circle cx="110" cy="110" r="62" />
                </clipPath>
              </defs>

              <g className="orbis-core-sphere">
                <circle
                  cx="110"
                  cy="110"
                  r="62"
                  fill="url(#orbisGlobeFill)"
                  stroke="#7DD3FC"
                  strokeOpacity="0.55"
                  strokeWidth="1.2"
                />

                <g ref={globeWireRef} clipPath="url(#orbisSphereClip)">
                  <ellipse
                    cx="110"
                    cy="110"
                    rx="62"
                    ry="22"
                    fill="none"
                    stroke="#E0F2FE"
                    strokeOpacity="0.34"
                    strokeWidth="0.9"
                  />
                  <ellipse
                    cx="110"
                    cy="110"
                    rx="62"
                    ry="44"
                    fill="none"
                    stroke="#E0F2FE"
                    strokeOpacity="0.24"
                    strokeWidth="0.9"
                  />
                  <ellipse
                    cx="110"
                    cy="110"
                    rx="24"
                    ry="62"
                    fill="none"
                    stroke="#E0F2FE"
                    strokeOpacity="0.34"
                    strokeWidth="0.9"
                  />
                  <ellipse
                    cx="110"
                    cy="110"
                    rx="46"
                    ry="62"
                    fill="none"
                    stroke="#E0F2FE"
                    strokeOpacity="0.26"
                    strokeWidth="0.9"
                  />
                  <line
                    x1="110"
                    y1="48"
                    x2="110"
                    y2="172"
                    stroke="#E0F2FE"
                    strokeOpacity="0.28"
                    strokeWidth="0.9"
                  />
                  <line
                    x1="48"
                    y1="110"
                    x2="172"
                    y2="110"
                    stroke="#E0F2FE"
                    strokeOpacity="0.28"
                    strokeWidth="0.9"
                  />

                  <path
                    d="M74 78 L92 70 L106 80 L98 95 L86 98 L76 90 Z"
                    fill="#E0F2FE"
                    fillOpacity="0.46"
                  />
                  <path
                    d="M90 106 L104 108 L112 128 L100 146 L90 135 L86 118 Z"
                    fill="#E0F2FE"
                    fillOpacity="0.42"
                  />
                  <path
                    d="M122 72 L148 76 L156 96 L142 108 L126 102 L118 86 Z"
                    fill="#E0F2FE"
                    fillOpacity="0.44"
                  />
                  <path
                    d="M126 114 L144 118 L148 136 L134 148 L122 132 Z"
                    fill="#E0F2FE"
                    fillOpacity="0.35"
                  />

                  <circle cx="90" cy="84" r="2.4" fill="#FFFFFF" />
                  <circle cx="136" cy="92" r="2.4" fill="#FFFFFF" />
                  <circle cx="102" cy="126" r="2.2" fill="#FFFFFF" />
                  <circle cx="134" cy="130" r="2" fill="#FFFFFF" />
                  <path
                    d="M90 84 L136 92 L134 130 L102 126 Z"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeOpacity="0.5"
                    strokeWidth="0.8"
                  />
                </g>
              </g>

              {/* 12 fragmentos exteriores geodésicos */}
              {GLOBE_SHARDS.map((shard) => (
                <g key={shard.id} className="orbis-shard">
                  <g className="orbis-shard-manual">
                    <polygon
                      points={shard.points}
                      fill="#38BDF8"
                      fillOpacity="0.06"
                      stroke="#7DD3FC"
                      strokeOpacity="0.65"
                      strokeWidth="1"
                    />
                    <circle cx={shard.dotX} cy={shard.dotY} r="2.1" fill="#BAE6FD" />
                  </g>
                </g>
              ))}
            </svg>

            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <span className="px-2.5 py-0.5 rounded-full bg-black/65 border border-sky-300/40 text-[10px] sm:text-[11px] font-bold tracking-[0.22em] text-sky-100 backdrop-blur-xs">
                ORBIS
              </span>
            </div>
          </div>

          {/* Anillo orbital que gira con el scroll junto con todas las aplicaciones */}
          <div
            ref={orbitRingRef}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-0"
          >
            <svg
              viewBox="-240 -240 480 480"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[315px] h-[315px] sm:w-[480px] sm:h-[480px] overflow-visible"
            >
              <circle
                cx="0"
                cy="0"
                r="196"
                fill="none"
                stroke="#38BDF8"
                strokeOpacity="0.2"
                strokeDasharray="4 6"
                strokeWidth="1.2"
              />
              {ORBIS_SYSTEMS.map((sys) => {
                const rad = (sys.angleDeg * Math.PI) / 180;
                const x2 = Math.cos(rad) * 186;
                const y2 = Math.sin(rad) * 186;
                return (
                  <line
                    key={sys.id}
                    className="orbis-beam"
                    x1="0"
                    y1="0"
                    x2={x2.toFixed(1)}
                    y2={y2.toFixed(1)}
                    stroke={sys.color}
                    strokeOpacity="0.45"
                    strokeDasharray="3 5"
                    strokeWidth="1.1"
                  />
                );
              })}
            </svg>

            {ORBIS_SYSTEMS.map((sys) => {
              const Icon = sys.icon;
              return (
                <div
                  key={sys.id}
                  className="orbis-node-pos absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 z-20"
                >
                  <div className="orbis-node-burst">
                    <div className="orbis-node-counter">
                      <a
                        href={sys.href}
                        className="group flex items-center gap-2.5 px-3 sm:px-3.5 py-2 rounded-2xl glass-panel border border-white/12 hover:border-sky-400/70 transition-all duration-200 whitespace-nowrap shadow-[0_10px_30px_-10px_rgba(0,0,0,0.85)] hover:shadow-[0_0_24px_rgba(56,189,248,0.3)] hover:scale-105"
                      >
                        <span
                          className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center shrink-0"
                          style={{
                            backgroundColor: `${sys.color}22`,
                            color: sys.color,
                            boxShadow: `0 0 14px ${sys.color}30`,
                          }}
                        >
                          <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </span>
                        <div className="text-left">
                          <p className="text-[11px] sm:text-xs font-semibold text-white leading-tight">
                            {sys.corto}
                          </p>
                          <p className="hidden sm:block text-[10px] text-slate-400 leading-tight mt-0.5">
                            {sys.sub}
                          </p>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
