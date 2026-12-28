# Flappy Bird no navegador

Recriei o Flappy Bird com canvas e JavaScript puro. Clique, toque na tela ou aperte espaço para o pássaro subir. Desvie dos canos, some pontos e tente bater seu recorde, que fica salvo no navegador.

Jogo é um jeito bom de treinar lógica sem cair no tédio: tem loop de animação, gravidade, colisão e estado para controlar. O que eu fiz questão de separar foi a física do desenho. A gravidade, a colisão e a pontuação moram em `logica.js` e funcionam sem canvas nenhum, o que me permitiu escrever teste para coisas como "o ponto só conta uma vez por cano", que era um bug que eu certamente cometeria.

## Jogando

Abra o `index.html` no navegador. Funciona no celular também, o layout se ajusta à tela.

## Testes

```bash
node --test "tests/*.test.js"
```

6 testes: impulso, efeito da gravidade, colisão com cano e com o chão, e a pontuação contando uma vez só por cano. A posição dos canos usa um gerador aleatório injetável, justamente para o teste ser determinístico.

## Pastas

```
index.html
assets/css/style.css
assets/js/logica.js   física, colisão e pontuação
assets/js/jogo.js     desenho no canvas e controles
tests/logica.test.js
```

## Ideias guardadas

Aumentar a velocidade conforme os pontos sobem e desenhar um sprite decente para o pássaro, porque hoje ele é basicamente um círculo simpático.

---

Eduardo Rodrigues Marques. Outros projetos meus: [eduardormarques.github.io](https://eduardormarques.github.io/).
