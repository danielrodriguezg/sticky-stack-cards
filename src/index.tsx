'use client';
import { useEffect, type CSSProperties, type ReactNode } from 'react';

// Tarjeta apilada. i = posición en el mazo (escalona el borde superior).
export function Stack({ i, id, label, className, style, children }: { i: number; id?: string; label?: string; className?: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <section className={className ? `stack ${className}` : 'stack'} id={id} aria-label={label} style={{ ['--i' as string]: i, ...style }}>
      {children}
    </section>
  );
}

// Si una tarjeta es más alta que la pantalla, su "top" se vuelve negativo para que se lea completa antes de que la tape la siguiente.
export function StackFit({ selector = '.stack', gap = 16 }: { selector?: string; gap?: number }) {
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>(selector)];
    const fit = () => {
      for (const el of els) {
        el.style.top = '';
        const base = parseFloat(getComputedStyle(el).top) || 0;
        const room = window.innerHeight - el.offsetHeight - gap;
        if (room < base) el.style.top = `${Math.round(room)}px`;
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    els.forEach((e) => ro.observe(e));
    addEventListener('resize', fit);
    return () => { ro.disconnect(); removeEventListener('resize', fit); };
  }, [selector, gap]);
  return null;
}
