---
titulo: Um quadro de tarefas para pessoas e IA
subtitulo: Quando passar tarefa para IA virou gargalo, o briefing virou a interface
tags: [Produto, IA, Gamificação]
numero_destaque: Do pedido por chat a um quadro em que pessoas e IA dividem o trabalho
papel: Product Designer. Defini o problema, desenhei e testei. Construído com IA.
empresa: Projeto próprio, adotado pelo marketing da e-Ship
periodo: nov. a dez. 2026
ferramentas: Claude, HTML, banco de dados do próprio artefato
---

## Contexto

Eu passava tarefas para IA pelo chat. Funcionava, mas cada pedido virava uma conversa longa: faltava contexto, a IA perguntava, eu explicava, ela entregava algo diferente do que eu queria.

[imagem: o quadro de tarefas aberto no computador]

## Problema

O pedido mal escrito gerava ida e volta. E não havia um lugar para ver o que estava com a IA, o que precisava da minha aprovação e o que já tinha saído.

## O que eu fiz

1. **Testei primeiro no Trello,** para validar o fluxo antes de construir.
2. **Construí um quadro próprio,** acessível pelo celular, com os dados guardados num banco que a IA também lê e escreve.
3. **Desenhei as colunas pelo fluxo real:** Backlog, Pronto para começar, Com a IA, Aprovar, Ajustar, Concluído.
4. **Fiz um medidor de clareza:** um código de barras que se completa conforme o card ganha o que a IA precisa (onde está o arquivo, como saber que ficou pronto, uma tarefa por card).
5. **Coloquei comentários no card:** a IA deixa o resumo do que fez, e a pessoa aprova ou pede ajuste.
6. **Levei para o time:** uma versão para o marketing da e-Ship, com o nome de quem comentou e responsável por pessoa ou IA.

## Decisões

**O briefing é a interface**
- Problema: o vaivém vinha de pedidos incompletos.
- Escolha: um medidor que mostra, enquanto você escreve, o que falta no pedido.
- O que descartei: um formulário obrigatório, que deixaria o pedido lento.

**Gamificação que premia o comportamento certo**
- Problema: contar tarefas feitas incentiva volume, não qualidade.
- Escolha: o número em destaque é "aprovadas de primeira".
- O que descartei: pontos por tarefa concluída.

**Tirar o que não ajuda**
- Com o uso, removi a busca, o envio automático, as mensagens de aviso e uma seta de atalho. Cada coisa que saiu deixou o quadro mais rápido de usar no celular.

**Ser honesta sobre o limite**
- A página não consegue chamar a IA sozinha. Em vez de fingir automação, o fluxo deixa claro que a IA trabalha quando alguém pede.

## Onde entrou a IA

- O Claude construiu a interface a partir das minhas especificações e ajustes.
- A IA é também usuária do produto: lê as tarefas, trabalha, comenta e move os cards.

## Resultado

[imagem: o quadro no celular e no computador]
- Primeiro teste real: uma pesquisa de mercado pedida no quadro e entregue com comentário e link, sem conversa no chat.
- [preencher: taxa de aprovadas de primeira depois de algumas semanas]
- [preencher: feedback do time da e-Ship]

## Aprendizados

- A forma de pedir muda a qualidade da entrega mais do que a ferramenta de IA.
- Cada iteração foi de tirar coisas, não de colocar.

## Próximo passo

Rodadas automáticas em horários definidos e uma ficha por projeto, para cada card ficar ainda mais curto.
