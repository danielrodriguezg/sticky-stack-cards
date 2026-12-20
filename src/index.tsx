'use client';
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { fitTop } from './fit.js';

export type StackProps = {
  /** Posición en el mazo: escalona el borde superior. */
  i: number;
  id?: string;
  /** aria-label de la sección. */
  label?: string;
  className?: string;
  style?: CSSProperties;
  /** Margen inferior (px) que deja una tarjeta más alta que la pantalla. */
  gap?: number;
  children: ReactNode;
};

// Cada tarjeta se ajusta sola: sin selectores globales ni componente aparte.
export function Stack({ i, id, label, className, style, gap = 16, children }: StackProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      el.style.top = '';
      const top = fitTop(parseFloat(getComputedStyle(el).top) || 0, window.innerHeight, el.offsetHeight, gap);
      if (top !== null) el.style.top = `${top}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    window.addEventListener('resize', fit);
    return () => { ro.disconnect(); window.removeEventListener('resize', fit); };
  }, [gap]);
  return (
    <section ref={ref} className={className ? `ssc-stack ${className}` : 'ssc-stack'} id={id} aria-label={label} style={{ ['--i' as string]: i, ...style }}>
      {children}
    </section>
  );
}
