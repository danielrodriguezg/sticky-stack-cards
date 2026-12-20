import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Stack, StackFit } from '../dist/index.js';

test('Stack pinta la sección con su posición en el mazo', () => {
  const html = renderToStaticMarkup(h(Stack, { i: 2, id: 'a', label: 'Uno', className: 'x' }, h('p', null, 'hola')));
  assert.equal(html, '<section class="stack x" id="a" aria-label="Uno" style="--i:2"><p>hola</p></section>');
});

test('StackFit no pinta nada', () => {
  assert.equal(renderToStaticMarkup(h(StackFit)), '');
});
