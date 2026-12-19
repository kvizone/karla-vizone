---
titulo: Um padrão para criar jogos em série
subtitulo: Como um manual de marca e um guia para IA viraram o processo de criação dos jogos da PRISMO
tags: [Design system, Jogos, IA aplicada]
numero_destaque: 12 jogos publicados, 1 manual e 1 guia para IA
papel: Criei a marca, o manual e as regras. Desenho, testo e aprovo cada jogo. O código é feito com IA.
empresa: PRISMO, minha marca de jogos para celular
periodo: nov. e dez. 2026
ferramentas: Claude, Cursor, Figma, Firebase, GitHub Pages
---

## Por que eu fiz

A PRISMO faz jogos curtos para jogar no celular, e também versões personalizadas para bares, lojas e presentes. Para isso dar certo, cada jogo novo precisa sair rápido e com a cara da marca.

No começo, cada jogo nascia do zero. Cores, botões, textos e personagens mudavam de um para outro, e cada conversa nova com a IA esquecia o que a anterior tinha decidido. Eu gastava mais tempo explicando o estilo do que criando o jogo.

## O manual

Com o Claude, montei um manual da marca em HTML e depois importei no Figma. Ele abre com um resumo escrito para a IA ler primeiro e cobre logo, cores, tipografia, traço, personagens, cenários, botões, telas, movimento, capas e o jeito de escrever. Também registra o que aprendi ajustando os jogos, para o erro não voltar.

<div class="ilu ilu-paleta" role="img" aria-label="Paleta da PRISMO: azul, rosa, amarelo, verde, laranja, bege, preto e creme"><span style="--c:#0134A7">Azul<small>#0134A7</small></span><span style="--c:#F8135B">Rosa<small>#F8135B</small></span><span style="--c:#FFB11F">Amarelo<small>#FFB11F</small></span><span style="--c:#53D37E">Verde<small>#53D37E</small></span><span style="--c:#FF472F">Laranja<small>#FF472F</small></span><span style="--c:#DFD5CD">Bege<small>#DFD5CD</small></span><span style="--c:#171614">Preto<small>#171614</small></span><span style="--c:#FFF6E6">Creme<small>#FFF6E6</small></span></div>

No fim do manual tem um texto pronto. Num chat novo, eu colo esse texto, o link do Figma e a ideia do jogo, e a IA já começa no estilo certo.

## As regras para a IA

O manual cuida do visual. Um segundo arquivo, de regras, cuida de como o jogo funciona. Qualquer IA lê esse arquivo antes de criar ou mudar um jogo. Ele diz, por exemplo:

- **Celular primeiro.** O jogo é em pé, dá para jogar com um polegar e nunca depende de teclado. Toda tela é testada em 360 x 640 pixels.
- **Texto da marca.** Sempre "você", frases curtas, humor leve e nomes inventados.
- **Banco de dados leve.** Os rankings leem só os 20 primeiros, para o plano gratuito do Firebase não estourar.
- **Game design com formato.** Toda sugestão vem com o problema observado, a mudança, os valores iniciais, como testar e o risco.

## Como um jogo novo nasce

<ol class="ilu ilu-passos"><li><b>Ideia</b>Um jogo curto, com uma regra que dá para entender em segundos.</li><li><b>Visual aprovado</b>Eu aprovo imagem ou tela em HTML antes de qualquer código.</li><li><b>Base com IA</b>O Cursor monta a base. O Claude revisa usando o manual e as regras.</li><li><b>Teste no ar</b>Jogo no celular e no computador, com cada caminho do fluxo.</li><li><b>Versão de cliente</b>Troco nome, cores e textos num bloco de configuração.</li></ol>

A versão de cliente é o que faz o processo escalar. Cada jogo tem no começo do código um bloco chamado CONFIG, com nome, cores, textos e marca. Um cliente novo ganha um identificador novo, e o ranking dele fica separado, sem reescrever o jogo.

<div class="ilu ilu-config" role="img" aria-label="O mesmo jogo de sinuca em três versões de clientes inventados, cada uma com nome e cor próprios"><pre>CONFIG = {
  nome: "Tacada",
  idDoJogo: "sinuca-bar-da-esquina",
  cores: { fundo, botao },
  textos: { inicio, fim }
}</pre><div class="ilu-tela"><span style="--c:#0134A7">Bar da Esquina<i></i></span><span style="--c:#F8135B">Boteco Rosa<i></i></span><span style="--c:#53D37E">Clube do Taco<i></i></span></div></div>

## Movimento e sensação de jogo

O manual também tem uma lista do que deixa o jogo gostoso de jogar. Objeto macio amassa e volta como mola. Quase ganhar vira piada, com texto grande e um tranco na tela. A vitória tem uma revelação, e tocar na tela pula a animação. Tudo respeita quem pediu menos movimento no celular.

<div class="ilu ilu-mola" role="img" aria-label="Bolinha que amassa ao bater no chão e volta como mola"><span></span></div>

Essa lista nasceu na máquina de bichinhos da PRISMO, uma máquina de garra em 3D que todo mundo joga junto. Agora ela vale para todo jogo novo.

## Antes do padrão

O primeiro jogo, [Picking Panic](picking-panic.html), foi feito em uma semana, antes de existir manual. Ele mostrou que dava para levar uma ideia até o ar com IA, e também mostrou o custo de começar cada jogo do zero.

## Resultado

- 12 jogos publicados no mesmo repositório, todos usando o mesmo projeto do Firebase.
- Um manual no Figma e um arquivo de regras que qualquer IA lê antes de começar.
- Versões de cliente feitas pelo bloco de configuração, sem reescrever o jogo.
- Os jogos estão em [prismo.space](https://www.prismo.space/).

## Próximo passo

Gravar um curso gratuito de criação de jogos com IA, usando esse mesmo processo.
