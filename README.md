# Flappy Bird (HTML/CSS/JavaScript)

> Projeto de estudo de [Eduardo Rodrigues Marques](https://github.com/eduardormarques), em transição do suporte técnico para o desenvolvimento de software.

## O que é
O clássico **Flappy Bird jogável no navegador**, feito com HTML, CSS e JavaScript puro usando `<canvas>`:
- controles por **clique, toque ou barra de espaço/seta para cima**;
- física de gravidade e impulso;
- canos com abertura aleatória, pontuação e detecção de colisão;
- **recorde salvo** no navegador (`localStorage`);
- tela de início e de fim de jogo, layout responsivo para celular.

## Por que criei
Jogos são uma forma divertida de praticar lógica de programação: loop de animação, física simples, colisão e estado do jogo. A lógica foi separada do desenho justamente para poder ser testada automaticamente.

## Tecnologias
- HTML5 Canvas, CSS3 e JavaScript puro (sem bibliotecas)
- Lógica do jogo isolada em `assets/js/logica.js`
- Testes automatizados com `node:test`

## Como jogar
Abra o arquivo `index.html` no navegador e clique/toque/aperte espaço para voar. Desvie dos canos!

## Como testar
```bash
node --test "tests/*.test.js"
```
São 6 testes cobrindo impulso, gravidade, colisão com canos e chão, e pontuação (uma vez por cano).

## Estrutura de pastas
```
Flappy_Birdy-/
├── index.html
├── assets/
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── logica.js   # física, colisão e pontuação (testável)
│       └── jogo.js     # desenho no canvas e controles
├── tests/
│   └── logica.test.js
└── README.md
```

## O que aprendi
Loop de animação com `requestAnimationFrame`, física simples (gravidade/velocidade), detecção de colisão, eventos de teclado/toque e testes de lógica de jogo.

## Próximos passos
- Dificuldade progressiva (velocidade aumenta com os pontos).
- Sons e sprites desenhados.

## Autor
**Eduardo Rodrigues Marques** — Brasília, DF ·
[GitHub](https://github.com/eduardormarques) ·
[LinkedIn](https://www.linkedin.com/in/eduardo-rodrigues-921935234) ·
eduardowork022381@gmail.com
