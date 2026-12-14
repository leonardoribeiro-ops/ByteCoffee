const test = require('node:test');
const assert = require('node:assert/strict');
const seed = require('../seed.json');

test('o catálogo contém os 56 produtos esperados', () => {
  assert.equal(seed.products.length, 56);
});

test('todos os produtos possuem IDs inteiros e únicos', () => {
  const ids = seed.products.map(produto => produto.id);
  assert.ok(ids.every(Number.isSafeInteger));
  assert.equal(new Set(ids).size, ids.length);
});

test('o catálogo possui 11 categorias e todas são referenciadas corretamente', () => {
  assert.equal(seed.categories.length, 11);
  const categorias = new Set(seed.categories.map(categoria => categoria.id));
  for (const produto of seed.products) {
    assert.ok(categorias.has(produto.categoria_id),
      `Produto ${produto.id} aponta para categoria inexistente.`);
  }
});

test('todos os produtos têm nome, descrição, preço e imagem', () => {
  for (const produto of seed.products) {
    assert.ok(typeof produto.nome === 'string' && produto.nome.trim());
    assert.ok(typeof produto.descricao === 'string');
    assert.ok(Number.isFinite(produto.preco) && produto.preco > 0);
    assert.ok(typeof produto.imagem === 'string' && produto.imagem.trim());
  }
});

test('os estoques iniciais são números inteiros não negativos', () => {
  for (const produto of seed.products) {
    assert.ok(Number.isSafeInteger(produto.estoque));
    assert.ok(produto.estoque >= 0);
  }
});
