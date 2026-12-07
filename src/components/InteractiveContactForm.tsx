import React, { useState } from 'react';
import { Send, Check, Copy } from 'lucide-react';

interface Props {
  email: string;
}

/**
 * Formulario interactivo futurista:
 * cada campo se eleva, escala y enciende un aura neón al pasar el cursor o escribir.
 */
export default function InteractiveContactForm({ email }: Props) {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Consulta de proyecto — ${nombre || 'Contacto Portafolio'}`);
    const body = encodeURIComponent(
      `Nombre: ${nombre}\nCorreo: ${correo}\n\nMensaje:\n${mensaje}`,
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback silencioso
    }
  };

  return (
    <div className="relative rounded-3xl glass-panel p-7 sm:p-10 overflow-hidden">
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full blur-[95px] opacity-35"
        style={{ background: 'radial-gradient(circle, #FF3BFF, #5C24FF 60%, transparent)' }}
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <span className="text-xs font-semibold uppercase tracking-widest text-fuchsia-400">
            Contacto Directo
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Construyamos tu próximo sistema
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            Cuéntame qué proceso deseas automatizar o qué módulo de{' '}
            <strong className="text-white">ORBIS</strong> te interesa adaptar a tu empresa.
          </p>

          <button
            type="button"
            onClick={handleCopy}
            className="interactive-field inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-200 cursor-pointer"
          >
            <span>{email}</span>
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-fuchsia-400" />
            )}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-300">Tu nombre</label>
              <input
                type="text"
                required
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Ej. Carlos Méndez"
                className="interactive-field w-full h-11 px-4 rounded-xl bg-white/[0.04] border border-white/12 text-sm text-white placeholder:text-slate-500 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-300">Tu correo</label>
              <input
                type="email"
                required
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                placeholder="nombre@empresa.com"
                className="interactive-field w-full h-11 px-4 rounded-xl bg-white/[0.04] border border-white/12 text-sm text-white placeholder:text-slate-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-300">Sobre tu proyecto</label>
            <textarea
              rows={3}
              required
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              placeholder="Ej. Necesitamos digitalizar facturas a Excel y gestionar nuestra flota vehicular..."
              className="interactive-field w-full p-4 rounded-xl bg-white/[0.04] border border-white/12 text-sm text-white placeholder:text-slate-500 focus:outline-none resize-none"
            />
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="submit"
              className="neon-pill-btn inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold text-white cursor-pointer hover:-translate-y-0.5"
            >
              <Send className="w-4 h-4 text-fuchsia-300" />
              Enviar mensaje
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
