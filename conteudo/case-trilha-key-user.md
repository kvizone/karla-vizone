---
titulo: Do curso solto à trilha com certificação
subtitulo: Redesenho do onboarding dos clientes do WMS
tags: [Design instrucional, Fluxo, Protótipo]
numero_destaque: 1 trilha obrigatória em 4 módulos e 1 certificação opcional
papel: Designer. Desenhei o fluxo, as telas e o protótipo navegável.
empresa: e-Ship, software de gestão de armazém (WMS)
periodo: [preencher]
ferramentas: Figma, HTML, Claude
---

## Contexto

Os clientes da e-Ship aprendem a usar o sistema numa plataforma de cursos. O conteúdo existia, mas solto, sem um caminho claro do primeiro acesso até alguém dominar o sistema.

## Problema

Sem trilha, cada pessoa estudava o que achava, e a empresa não tinha como saber quem estava pronto para ser o usuário de referência dentro do cliente.

## O que eu fiz

1. **Separei o essencial do avançado:** uma trilha obrigatória, Key User Start, em 4 módulos.
2. **Criei uma certificação opcional,** Key User Pro, com conteúdos livres e prova no fim.
3. **Transformei as regras em fluxo:** aprovado ganha certificado; reprovado só pode refazer a prova depois de 6 meses.
4. **Montei um protótipo navegável em HTML,** sem backend, para a gestão aprovar a navegação antes de qualquer desenvolvimento.

## O protótipo

Montei a LXP em HTML para a gestão aprovar a navegação antes de ir para o desenvolvimento. Roda local, sem servidor, já com os componentes do design system.

[demo: ../assets/demos/lxp.html | 1440 | LXP e-Ship · clique e navegue]

## Decisões

**Obrigatório curto, avançado opcional**
- Problema: uma trilha longa e obrigatória afasta quem só precisa do básico.
- Escolha: 4 módulos obrigatórios e o resto como certificação.

**Prazo de 6 meses para refazer a prova**
- Problema: sem limite, a prova vira tentativa e erro.
- Escolha: um intervalo que valoriza o certificado e incentiva estudar antes.

**Material organizado por várias facetas**
- Ideia em estudo: deixar a pessoa filtrar o conteúdo por funcionalidade, segmento e tamanho da operação, em vez de uma lista única.

## Resultado

[imagem: fluxo da trilha e tela do protótipo]
- Protótipo navegável pronto para validar com a gestão. [confirmar status]

Ainda sem lançamento. O que eu acompanharia: quantas pessoas terminam a trilha, quantas tiram a certificação e se cai o número de chamados no suporte depois do curso.

## Aprendizados

- Validar a navegação com protótipo antes do desenvolvimento evitou discutir regra em cima de tela pronta.
