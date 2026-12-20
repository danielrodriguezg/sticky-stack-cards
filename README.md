# sticky-stack-cards

Tarjetas apiladas para React: al hacer scroll, cada tarjeta se queda fija (`position: sticky`) y la siguiente se monta encima, con un escalón en el borde superior. Sin dependencias, solo `react` (>=18) como peer.

## Uso

```bash
npm install sticky-stack-cards
```

```tsx
import { Stack, StackFit } from 'sticky-stack-cards';
import 'sticky-stack-cards/styles.css';

export default function Page() {
  return (
    <main style={{ ['--stack-top' as string]: '72px' }}>
      <Stack i={0} label="Portada"><div className="card">Hola</div></Stack>
      <Stack i={1} label="Oferta"><div className="card">Oferta</div></Stack>
      <Stack i={2} label="Cómo comprar"><div className="card">Pasos</div></Stack>
      <StackFit />
    </main>
  );
}
```

- `Stack`: `i` (posición en el mazo, obligatorio), `id`, `label` (aria-label), `className`, `style`.
- `StackFit`: ajusta el `top` de las tarjetas más altas que la pantalla para que se lean completas. Props: `selector` (por defecto `.stack`) y `gap` (por defecto 16 px).
- CSS: `--stack-top` (alto de tu barra fija) y `--stack-step` (escalón entre tarjetas, por defecto 12px). Con `prefers-reduced-motion` las tarjetas dejan de ser sticky.
- El estilo de la tarjeta (fondo, borde, sombra) va en el hijo; el paquete solo maneja el apilado.

## Desarrollo

```bash
npm test      # compila (ESM + .d.ts en dist/) y corre el test
npm publish   # requiere `npm login` con tu cuenta; corre el test antes de publicar
```
