import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as api from '../dist/index.js';
import { fitTop } from '../dist/fit.js';

test('la API pública es solo Stack', () => {
  assert.deepEqual(Object.keys(api), ['Stack']);
});

test('Stack pinta la sección con su posición en el mazo', () => {
  const html = renderToStaticMarkup(h(api.Stack, { i: 2, id: 'a', label: 'Uno', className: 'x' }, h('p', null, 'hola')));
  assert.equal(html, '<section class="ssc-stack x" id="a" aria-label="Uno" style="--i:2"><p>hola</p></section>');
});

test('fitTop sube solo las tarjetas que no caben', () => {
  assert.equal(fitTop(72, 800, 400, 16), null); // cabe: deja el top del CSS
  assert.equal(fitTop(72, 800, 1000, 16), -216); // 800 - 1000 - 16
  assert.equal(fitTop(72, 800, 712, 16), null); // justo en el límite: no cambia
});
