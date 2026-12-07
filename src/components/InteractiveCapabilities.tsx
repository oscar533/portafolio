import React, { useState } from 'react';

interface Capability {
  titulo: string;
  descripcion: string;
  accent: string;
  stack: string[];
}

interface Props {
  items: Capability[];
}

function TiltCapabilityCard({ cap }: { cap: Capability }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, active: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (py - 0.5) * -10,
      ry: (px - 0.5) * 12,
      mx: px * 100,
      my: py * 100,
      active: true,
    });
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0, mx: 50, my: 50, active: false })}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${tilt.active ? -5 : 0}px)`,
        transition: tilt.active
          ? 'transform 0.08s ease-out'
          : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className="relative rounded-2xl glass-panel p-6 flex flex-col justify-between gap-5 overflow-hidden hover:border-cyan-400/40 will-change-transform"
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${tilt.mx}% ${tilt.my}%, ${cap.accent}24, transparent 70%)`,
        }}
      />

      <div className="relative z-10 space-y-2.5">
        <span
          className="inline-block w-8 h-1 rounded-full"
          style={{ backgroundColor: cap.accent, boxShadow: `0 0 12px ${cap.accent}` }}
        />
        <h3 className="text-base font-bold text-white">{cap.titulo}</h3>
        <p className="text-xs sm:text-[13px] text-slate-400 leading-relaxed">{cap.descripcion}</p>
      </div>

      <div className="relative z-10 flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.07]">
        {cap.stack.map((tech) => (
          <span
            key={tech}
            className="px-2.5 py-1 rounded-lg bg-white/[0.05] border border-white/[0.07] text-[11px] font-medium text-slate-300"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function InteractiveCapabilities({ items }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {items.map((cap) => (
        <TiltCapabilityCard key={cap.titulo} cap={cap} />
      ))}
    </div>
  );
}
