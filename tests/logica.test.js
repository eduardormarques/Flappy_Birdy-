const { test } = require("node:test");
const assert = require("node:assert/strict");
const L = require("../assets/js/logica.js");

test("novo jogo começa parado, vivo e sem pontos", () => {
  const jogo = L.novoJogo();
  assert.equal(jogo.vivo, true);
  assert.equal(jogo.iniciado, false);
  assert.equal(jogo.pontos, 0);
  L.passo(jogo);
  assert.equal(jogo.passaro.y, L.CONFIG.altura / 2);
});

test("pular aplica impulso para cima", () => {
  const jogo = L.pular(L.novoJogo());
  assert.equal(jogo.iniciado, true);
  assert.ok(jogo.passaro.velocidade < 0);
});

test("gravidade puxa o pássaro para baixo", () => {
  const jogo = L.pular(L.novoJogo());
  const yAntes = jogo.passaro.y;
  for (let i = 0; i < 30; i++) L.passo(jogo, () => 0.5);
  assert.ok(jogo.passaro.y > yAntes - 60);
  assert.ok(jogo.passaro.velocidade > L.CONFIG.impulso);
});

test("cair no chão encerra o jogo", () => {
  const jogo = L.pular(L.novoJogo());
  for (let i = 0; i < 500 && jogo.vivo; i++) L.passo(jogo, () => 0.5);
  assert.equal(jogo.vivo, false);
});

test("colisão detecta cano fora da abertura e ignora dentro dela", () => {
  const cano = { x: L.CONFIG.passaroX - 10, aberturaY: 256, pontuado: false };
  assert.equal(L.colidiu(256, cano), false);
  assert.equal(L.colidiu(100, cano), true);
  assert.equal(L.colidiu(420, cano), true);
  const longe = { x: 350, aberturaY: 256, pontuado: false };
  assert.equal(L.colidiu(100, longe), false);
});

test("passar pelo cano soma ponto uma única vez", () => {
  const jogo = L.pular(L.novoJogo());
  jogo.canos = [{ x: L.CONFIG.passaroX - L.CONFIG.canoLargura - 1, aberturaY: jogo.passaro.y, pontuado: false }];
  L.passo(jogo, () => 0.5);
  assert.equal(jogo.pontos, 1);
  L.passo(jogo, () => 0.5);
  assert.equal(jogo.pontos, 1);
});
