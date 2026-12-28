// Física, colisão e pontuação do jogo, separadas do desenho.
// É essa parte que os testes exercitam.
(function (global) {
  "use strict";

  var CONFIG = {
    largura: 400, altura: 512,
    passaroX: 64, passaroRaio: 14,
    gravidade: 0.45, impulso: -7.5, velocidadeMaxima: 10,
    canoLargura: 64, canoVelocidade: 2.4, abertura: 120,
    distanciaEntreCanos: 220
  };

  function novoJogo() {
    return {
      passaro: { y: CONFIG.altura / 2, velocidade: 0 },
      canos: [{ x: CONFIG.largura + 80, aberturaY: 200, pontuado: false }],
      pontos: 0, vivo: true, iniciado: false
    };
  }

  function pular(jogo) {
    if (!jogo.vivo) return jogo;
    jogo.iniciado = true;
    jogo.passaro.velocidade = CONFIG.impulso;
    return jogo;
  }

  function colidiu(passaroY, cano) {
    var topoAbertura = cano.aberturaY - CONFIG.abertura / 2;
    var baseAbertura = cano.aberturaY + CONFIG.abertura / 2;
    var dentroDoCanoX =
      CONFIG.passaroX + CONFIG.passaroRaio > cano.x &&
      CONFIG.passaroX - CONFIG.passaroRaio < cano.x + CONFIG.canoLargura;
    if (!dentroDoCanoX) return false;
    return passaroY - CONFIG.passaroRaio < topoAbertura ||
           passaroY + CONFIG.passaroRaio > baseAbertura;
  }

  // Avança um quadro. `aleatorio` é injetável para testes determinísticos.
  function passo(jogo, aleatorio) {
    if (!jogo.vivo || !jogo.iniciado) return jogo;
    var rand = aleatorio || Math.random;

    jogo.passaro.velocidade = Math.min(
      jogo.passaro.velocidade + CONFIG.gravidade, CONFIG.velocidadeMaxima);
    jogo.passaro.y += jogo.passaro.velocidade;

    if (jogo.passaro.y + CONFIG.passaroRaio >= CONFIG.altura ||
        jogo.passaro.y - CONFIG.passaroRaio <= 0) {
      jogo.vivo = false;
      return jogo;
    }

    jogo.canos.forEach(function (cano) {
      cano.x -= CONFIG.canoVelocidade;
      if (!cano.pontuado && cano.x + CONFIG.canoLargura < CONFIG.passaroX) {
        cano.pontuado = true;
        jogo.pontos++;
      }
      if (colidiu(jogo.passaro.y, cano)) jogo.vivo = false;
    });

    jogo.canos = jogo.canos.filter(function (c) { return c.x + CONFIG.canoLargura > -10; });
    var ultimo = jogo.canos[jogo.canos.length - 1];
    if (!ultimo || ultimo.x < CONFIG.largura - CONFIG.distanciaEntreCanos + CONFIG.canoLargura) {
      var margem = 90;
      jogo.canos.push({
        x: CONFIG.largura + 40,
        aberturaY: margem + rand() * (CONFIG.altura - margem * 2),
        pontuado: false
      });
    }
    return jogo;
  }

  var api = { CONFIG: CONFIG, novoJogo: novoJogo, pular: pular, passo: passo, colidiu: colidiu };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.FlappyLogica = api;
})(typeof window !== "undefined" ? window : globalThis);
