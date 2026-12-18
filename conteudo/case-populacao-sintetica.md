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

Os clientes já tinham escrito bastante: atendimentos, chamados de suporte, transcrições de entrevistas e documentos de implantação. Esse material existia, mas ninguém tratava como pesquisa. Então eu decidi usar esse material.

## Como foi feito

O processo tem etapas em ordem. Cada uma só recebe o que a anterior liberou.

<svg viewBox="0 0 640 120" role="img" aria-label="Fluxo: documentos, ingestão, anonimização, padrões, clusters, personas e população" class="ilustra-fluxo"><g fill="none" stroke="currentColor" stroke-width="1.5"><rect x="4" y="40" width="70" height="40" rx="6"/><rect x="92" y="40" width="70" height="40" rx="6"/><rect x="180" y="40" width="70" height="40" rx="6"/><rect x="268" y="40" width="70" height="40" rx="6"/><rect x="356" y="40" width="70" height="40" rx="6"/><rect x="444" y="40" width="70" height="40" rx="6"/><rect x="532" y="40" width="104" height="40" rx="6"/></g><g fill="currentColor" font-family="sans-serif" font-size="10" text-anchor="middle"><text x="39" y="64">Docs</text><text x="127" y="64">Limpeza</text><text x="215" y="64">Anonimiza</text><text x="303" y="64">Padrões</text><text x="391" y="64">Clusters</text><text x="479" y="64">Personas</text><text x="584" y="64">População</text></g><g fill="none" stroke="currentColor" stroke-width="1.2"><line x1="74" y1="60" x2="92" y2="60"/><line x1="162" y1="60" x2="180" y2="60"/><line x1="250" y1="60" x2="268" y2="60"/><line x1="338" y1="60" x2="356" y2="60"/><line x1="426" y1="60" x2="444" y2="60"/><line x1="514" y1="60" x2="532" y2="60"/></g></svg>

1. **Ingestão e perfil.** Os documentos entram num único lugar. Cada um recebe uma classificação e uma nota de qualidade. Nada é apagado nessa etapa.
2. **Limpeza.** Ruído de PDF, codificação e textos colados são corrigidos. Cada mudança fica registrada.
3. **Anonimização.** Nomes, empresas e contatos saem antes de qualquer análise. Nenhuma etapa depois dela lê o texto original.
4. **Extração de padrões.** O texto anonimizado vira sinais simples, como dores, critérios de decisão e barreiras. Cada sinal guarda o trecho que o sustenta.
5. **Agrupamento e personas.** Os padrões que aparecem juntos formam grupos. Cada grupo vira uma persona, com nome de campanha e critérios de avaliação.
6. **População.** As personas geram indivíduos sintéticos. Eles seguem o perfil da persona, com variações pequenas de intensidade.

Por trás disso está uma regra simples: a população representa padrões, não pessoas. Um indivíduo sintético nunca aponta para um cliente real.

<div class="ilustra-barras"><p class="ilustra-titulo">Onde estão os padrões extraídos (3.518 no total)</p><div class="barra-linha"><span class="barra-nome">Núcleo: perfil, dores e critérios</span><div class="barra-trilho"><div class="barra-cheia" style="--w:46%"></div></div><span class="barra-valor">1.624</span></div><div class="barra-linha"><span class="barra-nome">Conteúdo e comportamento</span><div class="barra-trilho"><div class="barra-cheia" style="--w:32%"></div></div><span class="barra-valor">1.138</span></div><div class="barra-linha"><span class="barra-nome">Maturidade e aprendizado</span><div class="barra-trilho"><div class="barra-cheia" style="--w:21%"></div></div><span class="barra-valor">756</span></div></div>

## Uma skill para o time

Depois que a base estava pronta, peguei a pasta inteira de documentos e pedi para a IA transformar aquilo numa skill. Ela ficou no Drive.

Hoje a skill avalia posts, páginas, e-mails e roteiros pelas três personas. Como ela está no Drive, o time pode compartilhar e usar no dia a dia, sem depender de mim para rodar o processo.

## Onde está hoje

Hoje a base tem 242 documentos, 3 personas e 100 indivíduos sintéticos. As personas ainda são provisórias, porque a revisão humana dos grupos não foi feita. Por isso, eu uso os resultados para comparar peças entre si, e não como dado de mercado.

Próximo passo: validar os grupos com o time e liberar as personas do status provisório.

<style>
.ilustra-fluxo { width: 100%; height: auto; margin: 1.5rem 0; color: var(--ink, currentColor); }
.ilustra-barras { margin: 2rem 0; }
.ilustra-titulo { font-size: 0.9rem; margin: 0 0 0.75rem; opacity: 0.75; }
.barra-linha { display: grid; grid-template-columns: 1fr 2fr auto; gap: 0.75rem; align-items: center; margin: 0.5rem 0; font-size: 0.9rem; }
.barra-trilho { height: 12px; background: rgba(127, 127, 127, 0.18); border-radius: 6px; overflow: hidden; }
.barra-cheia { height: 100%; width: 0; background: currentColor; border-radius: 6px; animation: crescer 1.2s ease-out forwards; }
.barra-linha:nth-child(3) .barra-cheia { animation-delay: 0.15s; }
.barra-linha:nth-child(4) .barra-cheia { animation-delay: 0.3s; }
.barra-cheia { width: var(--w); }
@keyframes crescer { from { width: 0; } to { width: var(--w); } }
@media (prefers-reduced-motion: reduce) { .barra-cheia { animation: none; } }
</style>
