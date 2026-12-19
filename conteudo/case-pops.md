---
titulo: Pesquisa sem verba
subtitulo: Como transformei o que os clientes já tinham escrito em personas que dá para consultar
tags: [Pesquisa, IA aplicada, Produto interno]
numero_destaque: 372 documentos viraram 37 personas consultáveis [confirmar]
papel: Product Designer. Idealizei, especifiquei, revisei e testei. O código foi escrito com IA (Cursor).
empresa: e-Ship, software de gestão de armazém (WMS)
periodo: jul. a out. 2026
ferramentas: Cursor, Claude, Python, Figma
---

## Contexto

A e-Ship vende um sistema de gestão de armazém para operações logísticas. O marketing e o produto precisam entender quem são os clientes para decidir o que comunicar e o que priorizar. Só que a empresa não tem verba nem time de pesquisa.

Ao mesmo tempo, os clientes já falavam muito: atendimentos, materiais, conversas de suporte, documentos de implantação. Esse conteúdo estava espalhado e ninguém olhava para ele como pesquisa.

## Problema

Sem pesquisa, as decisões de conteúdo e de interface eram tomadas no achismo. E não havia como testar uma ideia com o cliente antes de publicar.

## Restrições

- Nenhuma verba de pesquisa, nenhum time de UX e nenhum desenvolvedor dedicado.
- Documentos de clientes reais, que não podiam aparecer em nada que eu gerasse.
- Eu não programo. Precisava construir algo que funcionasse de verdade, não um protótipo de tela.

## O que eu fiz

1. **Juntei o material que já existia.** Foram 252 documentos de clientes, de várias fontes. [confirmar]
2. **Anonimizei antes de qualquer outra etapa.** Nenhum nome, telefone ou dado pessoal segue adiante no processo.
3. **Extraí padrões de comportamento,** não perfis de pessoas: dores, critérios de decisão, barreiras, visão de mercado. Foram mais de 4 mil padrões. [confirmar]
4. **Agrupei os padrões em perfis** e gerei uma população de 100 clientes sintéticos, que dá para consultar como se fossem entrevistados. [confirmar]
5. **Transformei o projeto num motor que serve para qualquer negócio.** Separei o que nunca muda (o motor) do que muda por cliente (a configuração). Assim, ele pode ser usado por uma loja, um restaurante ou uma clínica, não só pela e-Ship.
6. **Criei uma segunda população com conhecimento de design e marketing,** que uso para criticar peças e propostas antes de mostrar. Chamei de Pops.

[imagem: tela de conversa com a Pops ou o fluxo do motor]

## Decisões

**Anonimizar primeiro, extrair depois**
- Problema: os documentos tinham dados pessoais de clientes.
- Escolha: a anonimização acontece antes de qualquer extração, numa camada própria.
- O que descartei: remover dados só no resultado final. Num teste, um nome que se repetia em vários documentos vazou para um rascunho gerado. Mudei a ordem do processo e criei um teste que impede esse erro de voltar.

**Padrões de comportamento em vez de copiar pessoas**
- Problema: copiar clientes reais seria antiético e inútil para decisão.
- Escolha: extrair padrões e gerar indivíduos sintéticos a partir deles.
- O que descartei: uma persona por cliente.

**Diversidade de verdade, não inventada**
- Problema: na primeira versão, todos os perfis tinham os mesmos objetivos. A diversidade entre eles era zero.
- Escolha: ampliar o que é extraído (visão de mercado, perfil profissional) e permitir várias personas por grupo.
- Resultado: a diversidade dentro de cada persona saiu de 0 para 0,08, e os perfis passaram a ter dores e objetivos diferentes. [confirmar]

**Uma persona só nasce com evidência**
- Problema: uma persona podia surgir de um único documento.
- Escolha: exigir no mínimo 3 documentos sustentando um grupo antes de ele virar persona.

**A IA não pode inventar**
- Problema: respostas geradas podiam trazer números ou nomes que não existiam na base.
- Escolha: um verificador que rejeita qualquer resposta com número, nome ou termo técnico que não esteja nos documentos.

## Onde entrou a IA

- **Cursor** escreveu o código, a partir das especificações que eu montei, etapa por etapa.
- **Claude** revisou cada entrega e rodou testes de ponta a ponta, em vez de confiar no relatório. Foi assim que apareceram erros reais, como um telefone classificado como CPF e um nome de empresa que confundia o cálculo de porte.
- **Onde ela não entra:** a primeira versão é determinística, sem IA generativa no processamento. A IA só aparece na hora de conversar com a população, e sempre presa ao que está na base.

## Resultado

- Motor completo na versão 1.0, com 10 etapas e 167 testes automatizados passando. [confirmar]
- População de design e marketing com 372 documentos e 37 personas. [confirmar]
- [exemplo real de uso: uma decisão ou peça que mudou por causa da Pops]
- [exemplo real de uso 2]

Ainda não tenho métrica de impacto no negócio. O que vou acompanhar: tempo para preparar uma proposta, quantas rodadas de ajuste uma peça leva e se as peças criticadas pela Pops performam melhor.

## Aprendizados

- **Texto gerado ainda soa artificial.** Criei uma etapa de revisão de linguagem, mas o problema não sumiu. É o próximo ponto a resolver.
- **Relatório de IA não é prova.** Várias vezes o relatório dizia que algo estava pronto e o código mostrava outra coisa. Testar de verdade virou regra.
- **Pesquisa sem verba é possível, mas não substitui conversar com cliente.** A população sintética ajuda a chegar mais preparada numa conversa real, não a pular essa conversa.

## Próximo passo

Transformar a Pops numa skill que roda no Claude, no Cursor e em outras IAs, para que outras pessoas possam usar.
