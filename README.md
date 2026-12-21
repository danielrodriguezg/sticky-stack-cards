# sticky-stack-cards

Tarjetas apiladas para React: al hacer scroll, cada tarjeta se queda fija (`position: sticky`) y la siguiente se monta encima, con un escalón en el borde superior. Sin dependencias, solo `react` (>=18) como peer.

<img src="https://raw.githubusercontent.com/danielrodriguezg/sticky-stack-cards/main/docs/demo.gif" width="360" alt="Tres tarjetas de colores: al hacer scroll, cada una se monta sobre la anterior y deja visible su borde superior">

## Uso

```bash
npm install sticky-stack-cards
```

```tsx
import { Stack } from 'sticky-stack-cards';
import 'sticky-stack-cards/styles.css';

export default function Page() {
  return (
    <main style={{ ['--stack-top' as string]: '72px' }}>
      <Stack i={0} label="Portada"><div className="card">Hola</div></Stack>
      <Stack i={1} label="Oferta"><div className="card">Oferta</div></Stack>
      <Stack i={2} label="Cómo comprar"><div className="card">Pasos</div></Stack>
    </main>
  );
}
```

- `Stack`: `i` (posición en el mazo, obligatorio), `id`, `label` (aria-label), `className`, `style` y `gap`. Cada tarjeta más alta que la pantalla sube sola su `top` para leerse completa, dejando `gap` px abajo (por defecto 16). No uses `style.top`: el apilado se controla con las variables CSS.
- Clase en el DOM: `ssc-stack`, con prefijo para no chocar con tu CSS.
- CSS: `--stack-top` (alto de tu barra fija) y `--stack-step` (escalón entre tarjetas, por defecto 12px). Con `prefers-reduced-motion` las tarjetas dejan de ser sticky.
- El estilo de la tarjeta (fondo, borde, sombra) va en el hijo; el paquete solo maneja el apilado.

## Desarrollo

```bash
npm test      # compila (ESM + .d.ts en dist/) y corre el test
npm publish   # requiere `npm login` con tu cuenta; corre el test antes de publicar
```
