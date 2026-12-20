// top (px) que necesita una tarjeta más alta que la pantalla para leerse completa antes de que la tape la siguiente; null = deja el del CSS.
export function fitTop(base: number, viewport: number, height: number, gap: number): number | null {
  const room = viewport - height - gap;
  return room < base ? Math.round(room) : null;
}
