import React, { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, Search } from 'lucide-react';

export interface ProjectSummary {
  id: string;
  titulo: string;
  subtitulo: string;
  resumen: string;
  categoria: string;
  estado: string;
  anio: string;
  accentColor: string;
  stack: string[];
  repoUrl?: string;
}

interface Props {
  proyectos: ProjectSummary[];
}

const estadoStyle = (estado: string) => {
  if (estado === 'En producción') {
    return 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30';
  }
  if (estado === 'Demo disponible') {
    return 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-400/30';
  }
  return 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30';
};

/**
 * Tarjeta interactiva con inclinación 3D real y foco de luz neón que sigue el cursor.
 */
function TiltProjectCard({ p }: { p: ProjectSummary }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, active: false });

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;

    setTilt({
      rx: (py - 0.5) * -12,
      ry: (px - 0.5) * 14,
      mx: px * 100,
      my: py * 100,
      active: true,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50, active: false });
  };

  return (
    <article
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${tilt.active ? -6 : 0}px)`,
        transition: tilt.active
          ? 'transform 0.08s ease-out, border-color 0.2s ease'
          : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease',
      }}
      className="group relative rounded-2xl glass-panel p-6 flex flex-col justify-between gap-5 overflow-hidden hover:border-fuchsia-500/45 will-change-transform"
    >
      {/* Foco de luz radial siguiendo el puntero */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(320px circle at ${tilt.mx}% ${tilt.my}%, ${p.accentColor}26, transparent 70%)`,
        }}
      />

      <div className="relative z-10 space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-400">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: p.accentColor, boxShadow: `0 0 10px ${p.accentColor}` }}
            />
            {p.categoria}
          </span>
          <span
            className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${estadoStyle(p.estado)}`}
          >
            {p.estado}
          </span>
        </div>

        <div>
          <h3 className="text-base font-bold text-white group-hover:text-fuchsia-300 transition-colors">
            <a href={`/proyectos/${p.id}`}>{p.titulo}</a>
          </h3>
          <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{p.resumen}</p>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {p.stack.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded-md bg-white/[0.05] border border-white/[0.07] text-[11px] font-medium text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 pt-4 border-t border-white/[0.07] flex items-center justify-between gap-2">
        <a
          href={`/proyectos/${p.id}`}
          className="inline-flex items-center gap-1 text-xs font-semibold text-fuchsia-300 hover:text-white transition-colors"
        >
          Ver caso de estudio
          <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>

        {p.repoUrl && (
          <a
            href={p.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400 hover:text-cyan-300 transition-colors"
          >
            Código
            <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>
    </article>
  );
}

export default function ProjectFilterGrid({ proyectos }: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [query, setQuery] = useState<string>('');

  const categories = useMemo(
    () => ['Todos', ...Array.from(new Set(proyectos.map((p) => p.categoria)))],
    [proyectos],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return proyectos.filter((p) => {
      const matchCat = selectedCategory === 'Todos' || p.categoria === selectedCategory;
      const matchSearch =
        !q ||
        p.titulo.toLowerCase().includes(q) ||
        p.resumen.toLowerCase().includes(q) ||
        p.stack.some((tech) => tech.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [proyectos, selectedCategory, query]);

  return (
    <div className="space-y-7">
      {/* Barra de filtros magnéticos + buscador que se eleva al interactuar */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer hover:-translate-y-0.5 ${
                  active
                    ? 'neon-pill-btn text-white shadow-[0_0_20px_rgba(255,59,255,0.3)]'
                    : 'bg-white/[0.04] text-slate-300 border border-white/10 hover:border-fuchsia-400/50 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative sm:w-72">
          <div className="interactive-field relative rounded-full bg-white/[0.04] border border-white/15">
            <Search className="w-4 h-4 text-fuchsia-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar módulo o tecnología..."
              className="w-full h-10 pl-10 pr-4 rounded-full bg-transparent text-xs text-white placeholder:text-slate-500 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Grid de tarjetas 3D */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 p-10 text-center text-xs text-slate-400">
          No se encontraron proyectos con "{query}".
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((p) => (
            <TiltProjectCard key={p.id} p={p} />
          ))}
        </div>
      )}
    </div>
  );
}
