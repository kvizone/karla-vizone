---
titulo: População sintética, sem verba de pesquisa
subtitulo: Como criei uma população de clientes sintéticos a partir de documentos reais, sem copiar ninguém
tags: [Pesquisa, IA aplicada, Produto interno]
numero_destaque: 242 documentos, 3 personas provisórias
papel: Idealizei, especifiquei e testei. O código foi escrito com IA, e eu revisei.
empresa: e-Ship, software de gestão de armazém (WMS)
periodo: 2026, em andamento
ferramentas: Python, Cursor, Claude
---

## Por que eu fiz

A e-Ship não tinha verba nem equipe de pesquisa. Mesmo assim, o marketing e o produto precisavam saber quem são os clientes antes de publicar um conteúdo ou mudar uma tela.

Os clientes já tinham escrito bastante: atendimentos, chamados de suporte, transcrições de entrevistas e documentos de implantação. Esse material existia, mas ninguém tratava como pesquisa. Decidi começar por ele.

## Como foi feito

O processo tem etapas em ordem. Cada uma só recebe o que a anterior liberou.

<ol class="ilu ilu-passos ilu-passos-6"><li><b>Ingestão</b></li><li><b>Limpeza</b></li><li><b>Anonimização</b></li><li><b>Padrões</b></li><li><b>Personas</b></li><li><b>População</b></li></ol>

1. **Ingestão e perfil.** Os documentos entram num único lugar. Cada um recebe uma classificação e uma nota de qualidade. Nada é apagado nessa etapa.
2. **Limpeza.** Ruído de PDF, codificação e textos colados são corrigidos. Cada mudança fica registrada.
3. **Anonimização.** Nomes, empresas e contatos saem antes de qualquer análise. Nenhuma etapa depois dela lê o texto original.
4. **Extração de padrões.** O texto anonimizado vira sinais simples, como dores, critérios de decisão e barreiras. Cada sinal guarda o trecho que o sustenta.
5. **Agrupamento e personas.** Os padrões que aparecem juntos formam grupos. Cada grupo vira uma persona, com nome de campanha e critérios de avaliação.
6. **População.** As personas geram indivíduos sintéticos. Eles seguem o perfil da persona, com variações pequenas de intensidade.

Por trás disso está uma regra simples: a população representa padrões, não pessoas. Um indivíduo sintético nunca aponta para um cliente real.

<div class="ilu ilu-barras"><p class="ilu-titulo">Onde estão os padrões extraídos (3.518 no total)</p><div class="barra-linha"><span class="barra-nome">Núcleo: perfil, dores e critérios</span><div class="barra-trilho"><div class="barra-cheia" style="--w:100%"></div></div><span class="barra-valor">1.624</span></div><div class="barra-linha"><span class="barra-nome">Conteúdo e comportamento</span><div class="barra-trilho"><div class="barra-cheia" style="--w:70%"></div></div><span class="barra-valor">1.138</span></div><div class="barra-linha"><span class="barra-nome">Maturidade e aprendizado</span><div class="barra-trilho"><div class="barra-cheia" style="--w:47%"></div></div><span class="barra-valor">756</span></div></div>

## Uma skill para o time

Depois que a base estava pronta, peguei a pasta inteira de documentos e pedi para a IA transformar aquilo numa skill. Ela ficou no Drive.

A skill avalia posts, páginas, e-mails e roteiros pelas três personas. Como ela está no Drive, o time pode compartilhar e usar no dia a dia, sem depender de mim para rodar o processo.

## Onde o projeto está

Na última atualização, a base tinha 242 documentos, 3 personas e 100 indivíduos sintéticos. As personas ainda são provisórias, porque a revisão humana dos grupos não foi feita. Por isso, os resultados servem para comparar peças entre si, e não como dado de mercado.

Próximo passo: validar os grupos com o time e liberar as personas do status provisório.
