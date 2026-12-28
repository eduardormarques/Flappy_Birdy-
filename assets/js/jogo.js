// Desenho e controles do Flappy Bird. A lógica fica em logica.js.
(function () {
  "use strict";
  var L = window.FlappyLogica;
  var C = L.CONFIG;
  var canvas = document.getElementById("jogo");
  var ctx = canvas.getContext("2d");
  var placar = document.getElementById("placar");
  var recordeEl = document.getElementById("recorde");
  var mensagem = document.getElementById("mensagem");
  var recorde = Number(localStorage.getItem("flappy-recorde") || 0);
  var jogo = L.novoJogo();

  function desenhar() {
    ctx.fillStyle = "#70c5ce";
    ctx.fillRect(0, 0, C.largura, C.altura);

    ctx.fillStyle = "#2e9e4f";
    jogo.canos.forEach(function (cano) {
      var topo = cano.aberturaY - C.abertura / 2;
      var base = cano.aberturaY + C.abertura / 2;
      ctx.fillRect(cano.x, 0, C.canoLargura, topo);
      ctx.fillRect(cano.x, base, C.canoLargura, C.altura - base);
    });

    ctx.fillStyle = "#f7d038";
    ctx.beginPath();
    ctx.arc(C.passaroX, jogo.passaro.y, C.passaroRaio, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#111827";
    ctx.beginPath();
    ctx.arc(C.passaroX + 5, jogo.passaro.y - 4, 3, 0, Math.PI * 2);
    ctx.fill();

    placar.textContent = "Pontos: " + jogo.pontos;
    recordeEl.textContent = "Recorde: " + recorde;
  }

  function quadro() {
    L.passo(jogo);
    if (!jogo.vivo) {
      if (jogo.pontos > recorde) {
        recorde = jogo.pontos;
        localStorage.setItem("flappy-recorde", String(recorde));
      }
      mensagem.textContent = "Fim de jogo! Você fez " + jogo.pontos +
        " ponto(s). Clique, toque ou aperte espaço para jogar de novo.";
    }
    desenhar();
    requestAnimationFrame(quadro);
  }

  function acao() {
    if (!jogo.vivo) {
      jogo = L.novoJogo();
      mensagem.textContent = "Clique, toque ou aperte espaço para voar.";
      return;
    }
    mensagem.textContent = "";
    L.pular(jogo);
  }

  canvas.addEventListener("pointerdown", acao);
  document.addEventListener("keydown", function (e) {
    if (e.code === "Space" || e.code === "ArrowUp") {
      e.preventDefault();
      acao();
    }
  });

  desenhar();
  requestAnimationFrame(quadro);
})();
