import React, { useState } from 'react';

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
 * Hero futurista limpio: tipografía degradada y botones magnéticos,
 * dando paso directo a la escena central de la mano robótica y el mundo ORBIS.
 */
export default function FuturisticHero({ email }: { email: string }) {
  return (
    <section className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-16 sm:pt-22 pb-4 sm:pb-6 text-center">
      <div className="max-w-4xl mx-auto space-y-5 relative z-10">
        <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-bold tracking-tight leading-[1.06]">
          <span className="text-neon-gradient block">Arquitectura Modular.</span>
          <span className="text-white block mt-1">Software Escalable.</span>
        </h1>

        <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto leading-relaxed">
          Plataforma empresarial multi-empresa <strong className="text-white">ORBIS</strong>:
          control vehicular, lectura inteligente de facturas a Excel con Azure IA, clínica dental y
          mesa de ayuda diseñados para operar a máxima velocidad.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
          <MagneticButton href="#proyectos" variant="neon">
            Explorar proyectos
          </MagneticButton>
          <MagneticButton href={`mailto:${email}`} variant="outline">
            Contactar
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
