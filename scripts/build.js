/**
 * Build do portfólio
 * Lê os .md em conteudo/ e gera o site em docs/ (publicado pelo GitHub Pages).
 *
 * npm run build            -> versão pública: esconde [confirmar], [preencher] e [imagem]
 * npm run build:rascunho   -> versão de trabalho: mostra as marcações pra você achar e trocar
 */

const fs = require("fs");
const path = require("path");
const matter = require("gray-matter");
const { marked } = require("marked");
const capaAnimada = require("./capas");

const RASCUNHO = process.argv.includes("--rascunho");

const RAIZ = path.join(__dirname, "..");
const DIR_CONTEUDO = path.join(RAIZ, "conteudo");
const DIR_TEMPLATES = path.join(RAIZ, "templates");
const DIR_ASSETS = path.join(RAIZ, "assets");
const DIR_DOCS = path.join(RAIZ, "docs");

const SITE_URL = "https://www.prismo.space/karla-vizone/";

// Ordem dos cases (define o "próximo case" no fim de cada página)
const ORDEM_CASES = ["jogos-prismo", "populacao-sintetica", "design-system", "marca-conteudo", "gerenciador-ia", "trilha-key-user", "mabu"];
// Páginas que continuam no ar, mas fora da sequência de "próximo case"
const CASES_AVULSOS = ["pops", "picking-panic"];
// Cor de cada case, das 4 cores principais da PRISMO (capa, sublinhado e destaques)
const PALETA = { azul: "#0134A7", rosa: "#F8135B", amarelo: "#FFB11F", verde: "#53D37E" };
const COR_CASE = {
  "jogos-prismo": "azul", "populacao-sintetica": "amarelo", "design-system": "verde", "marca-conteudo": "rosa",
  "gerenciador-ia": "azul", "trilha-key-user": "amarelo", mabu: "verde", pops: "amarelo", "picking-panic": "rosa",
};
// destaque único em roxo; o mapa acima fica para quem quiser voltar a ter uma cor por case
const corDoCase = () => "#7A2EF5";

// Páginas de texto simples
const PAGINAS_TEXTO = ["como-eu-penso", "sobre"];

marked.setOptions({ gfm: true, breaks: false });

/* ---------- utilitários ---------- */

const ler = (arq) => fs.readFileSync(arq, "utf8");
function escrever(arq, conteudo) {
  fs.mkdirSync(path.dirname(arq), { recursive: true });
  fs.writeFileSync(arq, conteudo, "utf8");
}
function copiarPasta(origem, destino) {
  fs.mkdirSync(destino, { recursive: true });
  for (const item of fs.readdirSync(origem, { withFileTypes: true })) {
    const de = path.join(origem, item.name);
    const para = path.join(destino, item.name);
    if (item.isDirectory()) copiarPasta(de, para);
    else fs.copyFileSync(de, para);
  }
}
const template = (nome) => ler(path.join(DIR_TEMPLATES, nome));
const partial = (nome) => ler(path.join(DIR_TEMPLATES, "partials", nome));
const preencher = (tpl, dados) =>
  tpl.replace(/\{\{(\w+)\}\}/g, (_, k) => (dados[k] !== undefined ? String(dados[k]) : ""));
const esc = (t) =>
  String(t ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Tem marcação de algo que ainda falta? */
const temPendencia = (t) => /\[(preencher|exemplo)[^\]]*\]/i.test(String(t || ""));

/** Marcações: no rascunho viram destaque; na versão pública somem */
function caixaImagem(desc) {
  const d = String(desc || "").replace(/^[:\s]+/, "").trim();
  return `<span class="ph-img" role="img" aria-label="Espaço para imagem"><span class="ph-icon" aria-hidden="true"></span><small>${d || "Imagem em breve"}</small></span>`;
}

function marcacoes(html) {
  html = html.replace(/\[(?:imagem|GIF)([^\]]*)\]/gi, (_, d) => caixaImagem(d));
  if (RASCUNHO) {
    html = html.replace(/\[(preencher|exemplo)([^\]]*)\]/gi, (_, a, b) => `<span class="pendente">[${a}${b}]</span>`);
    return html.replace(/\s*\[confirmar[^\]]*\]/gi, ' <span class="pendente">confirmar</span>');
  }
  return html.replace(/\s*\[confirmar[^\]]*\]/gi, "");
}

/** Na versão pública, remove itens de lista, parágrafos e linhas de tabela que ainda têm pendência */
function limparPendencias(html) {
  if (RASCUNHO) return html;
  const tem = /\[(preencher|exemplo)/i;
  html = html.replace(/<div class="decision-row">(?:(?!<\/div>)[\s\S])*<\/div>/g, (m) => (tem.test(m) ? "" : m));
  html = html.replace(/<li>(?:(?!<\/li>)[\s\S])*<\/li>/g, (m) => (tem.test(m) ? "" : m));
  html = html.replace(/<p>(?:(?!<\/p>)[\s\S])*<\/p>/g, (m) => (tem.test(m) ? "" : m));
  html = html.replace(/<tr>(?:(?!<\/tr>)[\s\S])*<\/tr>/g, (m) => (tem.test(m) ? "" : m));
  html = html.replace(/<ul>\s*<\/ul>/g, "");
  return html;
}

function mdInline(texto) {
  let t = esc(texto);
  t = t.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  t = t.replace(/\[([^\]]+?)\]\(([^)]+?)\)/g, '<a href="$2">$1</a>');
  return marcacoes(t);
}
const tagsHtml = (tags) =>
  tags && tags.length ? `<ul class="tags">${tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : "";

function shell(base, titulo, descricao, corpoTpl, extras, canonical) {
  const dados = { titulo, descricao, base, url: SITE_URL + (canonical || "") };
  return preencher(corpoTpl, {
    head: preencher(partial("head.html"), dados),
    header: preencher(partial("header.html"), dados),
    footer: preencher(partial("footer.html"), dados),
    base,
    ...extras,
  });
}

/* ---------- capas desenhadas (SVG, uma por case) ---------- */

function capa(slug, base = "") {
  const animada = capaAnimada(slug);
  if (animada) return animada;
  const img = capaImagem(slug);
  if (img) return `<figure class="capa capa-foto"><img src="${base}${img}" alt="" loading="lazy"></figure>`;
  const t = 'stroke="currentColor" fill="none" stroke-width="1.5"';
  const arte = {
    // pontos que se agrupam em perfis
    pops: (() => {
      let s = "";
      const grupos = [[120, 130], [250, 95], [205, 205]];
      grupos.forEach(([cx, cy], g) => {
        for (let i = 0; i < 14; i++) {
          const a = i * 2.4 + g, r = 14 + (i % 4) * 9;
          s += `<circle cx="${(cx + Math.cos(a) * r).toFixed(1)}" cy="${(cy + Math.sin(a) * r).toFixed(1)}" r="${i % 5 === 0 ? 4 : 2.5}" fill="currentColor"/>`;
        }
        s += `<circle cx="${cx}" cy="${cy}" r="52" ${t} stroke-dasharray="2 5"/>`;
      });
      for (let i = 0; i < 26; i++) s += `<circle cx="${30 + ((i * 53) % 330)}" cy="${30 + ((i * 37) % 230)}" r="1.5" fill="currentColor" opacity=".35"/>`;
      return s;
    })(),
    // documentos que viram três grupos de perfis
    "populacao-sintetica": (() => {
      let s = "";
      for (let i = 0; i < 6; i++) s += `<rect x="40" y="${40 + i * 32}" width="56" height="22" ${t}/>`;
      [[230, 80], [230, 150], [230, 220]].forEach(([cx, cy], g) => {
        for (let i = 0; i < 8; i++) {
          const a = i * 0.8 + g, r = 12 + (i % 3) * 8;
          s += `<circle cx="${(cx + 40 + Math.cos(a) * r).toFixed(1)}" cy="${(cy + Math.sin(a) * r).toFixed(1)}" r="2.5" fill="currentColor"/>`;
        }
        s += `<circle cx="${cx + 40}" cy="${cy}" r="30" ${t} stroke-dasharray="2 4"/>`;
        s += `<path d="M100 ${70 + g * 70} C 140 ${70 + g * 70}, 150 ${cy}, ${cx + 10} ${cy}" ${t} stroke-dasharray="3 4"/>`;
      });
      return s;
    })(),
    // grade de componentes
    "design-system": (() => {
      let s = "";
      for (let r = 0; r < 4; r++)
        for (let c = 0; c < 6; c++) {
          const x = 42 + c * 52, y = 40 + r * 52;
          const k = (r * 6 + c) % 5;
          s += `<rect x="${x}" y="${y}" width="40" height="40" ${t} ${k === 2 ? 'fill="currentColor"' : ""}/>`;
          if (k === 1) s += `<line x1="${x + 8}" y1="${y + 20}" x2="${x + 32}" y2="${y + 20}" ${t}/>`;
          if (k === 3) s += `<circle cx="${x + 20}" cy="${y + 20}" r="8" ${t}/>`;
        }
      return s;
    })(),
    // colunas de um quadro de tarefas
    "gerenciador-ia": (() => {
      let s = "";
      const alt = [3, 2, 1, 2];
      for (let c = 0; c < 4; c++) {
        const x = 40 + c * 82;
        s += `<line x1="${x}" y1="40" x2="${x + 66}" y2="40" ${t}/>`;
        for (let i = 0; i < alt[c]; i++) {
          s += `<rect x="${x}" y="${56 + i * 58}" width="66" height="46" ${t}/>`;
          for (let b = 0; b < 9; b++) s += `<line x1="${x + 8 + b * 4}" y1="${88 + i * 58}" x2="${x + 8 + b * 4}" y2="${96 + i * 58}" stroke="currentColor" stroke-width="${b % 3 ? 1 : 2}" ${b > 5 && c === 0 ? 'opacity=".3"' : ""}/>`;
        }
      }
      return s;
    })(),
    // trilha com etapas e certificado
    "trilha-key-user": `<path d="M40 210 C 110 210, 110 90, 180 90 S 250 210, 320 120" ${t}/>
      ${[[40, 210], [92, 168], [145, 100], [205, 112], [262, 180]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="currentColor"/>`).join("")}
      <rect x="306" y="72" width="40" height="52" ${t}/><circle cx="326" cy="92" r="9" ${t}/><path d="M318 100 l-4 18 l12 -6 l12 6 l-4 -18" ${t}/>`,
    // carretéis de filamento e pedidos
    mabu: (() => {
      let s = "";
      [[110, 120], [190, 120], [150, 190]].forEach(([x, y], i) => {
        s += `<circle cx="${x}" cy="${y}" r="34" ${t}/><circle cx="${x}" cy="${y}" r="10" ${i === 0 ? 'fill="currentColor"' : t}/>`;
        for (let k = 0; k < 3; k++) s += `<circle cx="${x}" cy="${y}" r="${16 + k * 6}" stroke="currentColor" fill="none" stroke-width=".7" opacity=".5"/>`;
      });
      for (let i = 0; i < 3; i++) s += `<rect x="262" y="${80 + i * 44}" width="78" height="32" ${t}/><line x1="272" y1="${92 + i * 44}" x2="318" y2="${92 + i * 44}" ${t}/>`;
      return s;
    })(),
    // páginas de manual
    "marca-conteudo": (() => {
      let s = "";
      for (let i = 0; i < 3; i++) {
        const x = 60 + i * 34, y = 50 + i * 26;
        s += `<rect x="${x}" y="${y}" width="180" height="120" ${t} fill="#fff"/>`;
      }
      s += `<rect x="146" y="118" width="40" height="40" fill="currentColor"/><line x1="200" y1="124" x2="250" y2="124" ${t}/><line x1="200" y1="138" x2="236" y2="138" ${t}/>`;
      return s;
    })(),
    // galpão em pixel
    "picking-panic": (() => {
      let s = "";
      for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) s += `<rect x="${50 + c * 56}" y="${50 + r * 62}" width="44" height="14" ${t}/>`;
      s += `<rect x="150" y="215" width="12" height="12" fill="currentColor"/><rect x="146" y="203" width="20" height="10" fill="currentColor"/>`;
      s += `<path d="M162 221 h40 v-26" ${t} stroke-dasharray="3 4"/><rect x="196" y="179" width="12" height="12" ${t}/>`;
      return s;
    })(),
  }[slug];
  if (!arte) return "";
  return `<figure class="capa capa-${slug}" aria-hidden="true"><svg viewBox="0 0 380 270" preserveAspectRatio="xMidYMid meet">${arte}</svg></figure>`;
}
function capaImagem(slug) {
  try { return matter(ler(path.join(DIR_CONTEUDO, `case-${slug}.md`))).data.capa || ""; } catch { return ""; }
}
const slugDeHref = (href) => (href.match(/cases\/([\w-]+)\.html/) || [])[1] || "";

/* ---------- home ---------- */

function cardsDaSecao(bloco) {
  if (!bloco) return [];
  return bloco.split(/\n### /).slice(1).map((chunk) => {
    const L = chunk.split("\n").map((l) => l.trim()).filter(Boolean);
    const titulo = L[0];
    const frase = L.find((l, i) => i > 0 && !/^(\*\*|Tags:|\[|→|Outros jogos)/.test(l)) || "";
    const numero = (L.find((l) => l.startsWith("**")) || "").replace(/\*\*/g, "");
    const tags = (L.find((l) => l.startsWith("Tags:")) || "").replace(/^Tags:\s*/, "").split("·").map((t) => t.trim()).filter(Boolean);
    const href = (L.find((l) => l.startsWith("→")) || "").replace(/^→\s*/, "").trim();
    return { titulo, frase, numero, tags, href, slug: slugDeHref(href) };
  });
}

function gerarHome() {
  const { content } = matter(ler(path.join(DIR_CONTEUDO, "home.md")));
  const partes = content.split(/\n---\n/).map((p) => p.trim()).filter(Boolean);
  const heroL = partes[0].split("\n").map((l) => l.trim()).filter(Boolean);
  const achar = (t) => partes.find((p) => p.startsWith(t)) || "";

  const destaques = cardsDaSecao(achar("## Cases em destaque"));
  const outros = cardsDaSecao(achar("## Outros cases"));
  const jogos = cardsDaSecao(achar("## Projetos paralelos"));
  const notaJogos = (achar("## Projetos paralelos").split("\n").find((l) => l.startsWith("Outros jogos")) || "").trim();
  const penso = achar("## Como eu penso").split("\n").map((l) => l.trim()).filter(Boolean)[1] || "";
  const contatoLinha = achar("## Contato").split("\n").map((l) => l.trim()).find((l) => l.includes("@")) || "";

  const cardDestaque = (c, i) => {
    const numero = c.numero && !temPendencia(c.numero) ? `<p class="card-metric">${mdInline(c.numero)}</p>` : "";
    return `
      <a class="card-featured${i === 0 ? " card-wide" : ""} reveal" style="--cor:${corDoCase(c.slug)}" href="${esc(c.href)}">
        ${capa(c.slug)}
        <div class="card-body">
          <p class="card-index">0${i + 1}</p>
          <h3 class="card-title">${esc(c.titulo)}</h3>
          <p class="card-text">${esc(c.frase)}</p>
          ${numero}
          ${tagsHtml(c.tags)}
        </div>
      </a>`;
  };
  const linhaOutro = (c) => `
      <a class="card-featured card-other reveal" style="--cor:${corDoCase(c.slug)}" href="${esc(c.href)}">
        ${capa(c.slug)}
        <div class="card-body">
          <h3 class="card-title">${esc(c.titulo)}</h3>
          <p class="card-text">${esc(c.frase)}</p>
          ${tagsHtml(c.tags)}
        </div>
      </a>`;
  const cardJogo = (c) => `
      <a class="card-featured card-other reveal" href="${esc(c.href)}">
        ${capa(c.slug)}
        <div class="card-body">
          <h3 class="card-title">${esc(c.titulo)}</h3>
          <p class="card-text">${esc(c.frase)}</p>
          ${tagsHtml(["Jogo", "Projeto pessoal"])}
        </div>
      </a>`;

  const contato = contatoLinha.split("·").map((p) => p.trim()).map((p) => {
    const link = p.match(/\[(.+?)\]\((.+?)\)/);
    if (link) return `<a href="${esc(link[2])}" target="_blank" rel="noopener">${esc(link[1])}</a>`;
    if (p.includes("@")) return `<a href="mailto:${esc(p)}">${esc(p)}</a>`;
    return "";
  }).filter(Boolean).join("");

  const html = shell("", "Karla Vizone · Product Designer", heroL[2], template("home.html"), {
    nome: esc(heroL[0].replace(/^#\s*/, "")),
    cargo: esc(heroL[1].replace(/^##\s*/, "")),
    frase: esc(heroL[2]),
    apoio: esc(heroL[3].replace(/\s*Curitiba, PR\.?$/, "")),
    cards_destaque: destaques.map(cardDestaque).join(""),
    cards_outros: outros.map(linhaOutro).join(""),
    cards_jogos: jogos.map(cardJogo).join(""),
    outros_jogos: esc(notaJogos),
    como_eu_penso_texto: esc(penso),
    contato,
  });
  escrever(path.join(DIR_DOCS, "index.html"), limparPendencias(html));
  console.log("✓ index.html");
}

/* ---------- cases ---------- */

function lerCase(slug) {
  const m = matter(ler(path.join(DIR_CONTEUDO, `case-${slug}.md`)));
  // YAML lê "[preencher]" como lista; volta pra texto
  for (const k of Object.keys(m.data)) if (k !== "tags" && Array.isArray(m.data[k])) m.data[k] = `[${m.data[k].join(", ")}]`;
  return { slug, data: m.data, content: m.content };
}

function fichaHtml(data) {
  const itens = [["Papel", data.papel], ["Empresa", data.empresa], ["Período", data.periodo], ["Ferramentas", data.ferramentas]]
    .filter(([, v]) => v && (RASCUNHO || !temPendencia(v)))
    .map(([k, v]) => `<li><span>${k}</span><strong>${marcacoes(esc(v))}</strong></li>`).join("");
  return `<ul class="case-meta">${itens}</ul>`;
}

function decisoesHtml(texto) {
  return texto.split(/\n(?=\*\*)/).map((b) => b.trim()).filter(Boolean).map((bloco) => {
    const L = bloco.split("\n").map((l) => l.trim()).filter(Boolean);
    const titulo = L[0].replace(/\*\*/g, "");
    const linhas = L.slice(1).map((l) => {
      const m = l.match(/^-\s*([^:]+):\s*(.*)$/);
      if (m) return `<div class="decision-row"><span class="decision-label">${esc(m[1])}</span><p>${mdInline(m[2])}</p></div>`;
      return `<p>${mdInline(l.replace(/^-\s*/, ""))}</p>`;
    }).join("");
    return `<article class="decision"><h3>${esc(titulo)}</h3>${linhas}</article>`;
  }).join("");
}

function demos(md) {
  return md.replace(/^\[demo:\s*([^|\]]+)\|\s*(\d+)\s*\|\s*([^\]]+)\]\s*$/gm, (_, src, w, rotulo) => {
    src = src.trim(); rotulo = rotulo.trim();
    const jogo = w === "0";
    return `<div class="demo${jogo ? " demo-game" : ""}" data-src="${esc(src)}" data-w="${w}">
<div class="demo-bar"><i></i><i></i><i></i><span>${esc(rotulo.split("·")[0].trim())}</span><a href="${esc(src)}" target="_blank" rel="noopener">Tela cheia ↗</a></div>
<div class="demo-view"><button class="demo-play" type="button"><span class="demo-play-icon" aria-hidden="true">▶</span>${esc(rotulo.split("·").slice(1).join("·").trim() || "Clique pra abrir")}</button></div>
</div>\n`;
  });
}

function corpoCase(content) {
  return content.split(/\n(?=## )/).filter((s) => s.trim()).map((secao) => {
    const L = secao.split("\n");
    const titulo = L[0].replace(/^##\s*/, "").trim();
    const resto = demos(L.slice(1).join("\n").trim());
    if (/^decisões$/i.test(titulo)) return `<section class="case-block reveal"><h2>${esc(titulo)}</h2><div class="decisions">${decisoesHtml(resto)}</div></section>`;
    const extra = /onde entrou a ia/i.test(titulo) ? " ai-block" : "";
    return `<section class="case-block${extra} reveal"><h2>${marcacoes(esc(titulo))}</h2><div class="prose">${marcacoes(marked.parse(resto))}</div></section>`;
  }).join("");
}

function gerarCase(slug) {
  const { data, content } = lerCase(slug);
  const i = ORDEM_CASES.indexOf(slug);
  const prox = lerCase(ORDEM_CASES[i < 0 ? 0 : (i + 1) % ORDEM_CASES.length]);
  const numero = data.numero_destaque && (RASCUNHO || !temPendencia(data.numero_destaque)) ? mdInline(String(data.numero_destaque)) : "";
  const proximo = `
      <a class="next-card" href="${prox.slug}.html">
        <span class="next-label">Próximo case</span>
        <span class="next-title">${esc(prox.data.titulo)}</span>
        <span class="next-text">${esc(prox.data.subtitulo)}</span>
        <span class="row-arrow" aria-hidden="true">→</span>
      </a>`;

  const html = shell("../", `${data.titulo} · Karla Vizone`, data.subtitulo || data.titulo, template("case.html"), {
    titulo: esc(data.titulo),
    subtitulo: esc(data.subtitulo),
    numero_destaque: numero,
    ficha: fichaHtml(data),
    tags: tagsHtml(Array.isArray(data.tags) ? data.tags : []),
    capa: capa(slug, "../"),
    corpo: corpoCase(content),
    proximo_case: proximo,
    cor: corDoCase(slug),
  }, `cases/${slug}.html`);
  escrever(path.join(DIR_DOCS, "cases", `${slug}.html`), limparPendencias(html));
  console.log(`✓ cases/${slug}.html`);
}

/* ---------- páginas de texto ---------- */

function gerarTexto(slug) {
  const { data, content } = matter(ler(path.join(DIR_CONTEUDO, `${slug}.md`)));
  const titulo = data.titulo || (content.match(/^#\s+(.+)$/m) || [])[1] || slug;
  const corpo = marcacoes(marked.parse(content)).replace(/href="assets\//g, 'href="assets/');
  const html = shell("", `${titulo} · Karla Vizone`, data.descricao || titulo, template("texto.html"), { corpo, classe: `page-${slug}` }, `${slug}.html`);
  escrever(path.join(DIR_DOCS, `${slug}.html`), limparPendencias(html));
  console.log(`✓ ${slug}.html`);
}

/* ---------- execução ---------- */

console.log(`Gerando ${RASCUNHO ? "RASCUNHO (com marcações)" : "versão pública"} em docs/\n`);
fs.rmSync(DIR_DOCS, { recursive: true, force: true });
copiarPasta(DIR_ASSETS, path.join(DIR_DOCS, "assets"));
escrever(path.join(DIR_DOCS, ".nojekyll"), "");
gerarHome();
ORDEM_CASES.forEach(gerarCase);
CASES_AVULSOS.forEach(gerarCase);
PAGINAS_TEXTO.forEach(gerarTexto);
console.log("\nPronto. Abra docs/index.html no navegador.");
