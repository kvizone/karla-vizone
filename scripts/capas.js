/**
 * Capas animadas dos cases (SVG + animação em CSS, classes "cv-*" no style.css).
 * Área segura do desenho: x 40 a 360, y 45 a 205 (a capa corta as bordas em 21:9 e 4:3).
 * Sem animação (prefers-reduced-motion), cada peça fica parada na posição final, que vai
 * nos atributos do SVG.
 */

function rnd(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const n = (v) => Number(v.toFixed(1));
// Paleta PRISMO: 4 cores principais + preto e creme
// Paleta do portfólio: verde, bege, preto e creme, com roxo de destaque
const K = { verde: "#53D37E", bege: "#DFD5CD", preto: "#171614", creme: "#FFF6E6", roxo: "#7A2EF5", lilas: "#C9AEFB", begeEscuro: "#B9AEA5" };

function quadro(classe, fundo, corpo, defs = "") {
  return `<svg class="cv cv-${classe}" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><defs>${defs}</defs><rect x="-300" y="-300" width="1000" height="850" fill="${fundo}"/>${corpo}</svg>`;
}

/* ---------- 1. Jogos PRISMO: o manual gera jogos ---------- */
function jogos() {
  const C = { azul: K.preto, creme: K.creme, bege: K.bege, preto: K.preto, verde: K.verde, amarelo: K.bege, rosa: K.roxo, laranja: K.creme };
  const cores = [K.roxo, K.verde, K.bege, K.preto, K.creme, K.lilas];
  let s = "";
  // estrelinhas
  [[30, 40], [372, 34], [176, 214], [366, 210], [24, 206], [214, 30]].forEach(([x, y], i) =>
    (s += `<path class="cv-brilho" style="animation-delay:${i * 0.4}s" d="M${x} ${y - 6}L${x + 1.6} ${y - 1.6}L${x + 6} ${y}L${x + 1.6} ${y + 1.6}L${x} ${y + 6}L${x - 1.6} ${y + 1.6}L${x - 6} ${y}L${x - 1.6} ${y - 1.6}Z" fill="${K.verde}"/>`));
  // ligações do manual até os celulares
  const fios = [[205, 110], [269, 148], [331, 104]];
  fios.forEach(([x, y]) => (s += `<path class="cv-fio" d="M156 124 C 176 124, ${x - 30} ${y}, ${x - 18} ${y}" fill="none" stroke="${K.verde}" stroke-width="2" stroke-linecap="round" stroke-dasharray="2 6"/>`));
  // manual
  s += `<g class="cv-manual"><rect x="40" y="50" width="116" height="150" rx="8" fill="${C.creme}"/>
    <path d="M48 50h100a8 8 0 0 1 8 8v24H40V58a8 8 0 0 1 8-8z" fill="${C.preto}"/>
    <text x="52" y="72" font-family="Unbounded, 'Inter Tight', sans-serif" font-weight="800" font-size="13" fill="${C.creme}">prismo</text>
    <circle cx="140" cy="66" r="4" fill="${K.verde}"/>`;
  cores.forEach((c, i) => {
    const x = 58 + (i % 4) * 16, y = 100 + Math.floor(i / 4) * 17;
    s += `<circle class="cv-tinta" style="animation-delay:${i * 0.18}s" cx="${x}" cy="${y}" r="6.5" fill="${c}"${c === C.creme ? ` stroke="${C.bege}" stroke-width="1.5"` : ""}/>`;
  });
  s += `<text x="135" y="122" font-family="Unbounded, 'Inter Tight', sans-serif" font-weight="800" font-size="19" fill="${C.preto}" text-anchor="middle">Aa</text>
    <g class="cv-capuz"><circle cx="72" cy="164" r="17" fill="${K.verde}"/><circle cx="72" cy="167" r="11" fill="${C.creme}"/>
    <path d="M61 164a11 11 0 0 1 22 0c-4-3-8-1-11-4c-3 3-7 1-11 4z" fill="${C.preto}"/>
    <g class="cv-pisca"><circle cx="68" cy="169" r="1.7" fill="${C.preto}"/><circle cx="76" cy="169" r="1.7" fill="${C.preto}"/></g></g>
    <rect x="100" y="152" width="42" height="5" rx="2.5" fill="${C.bege}"/><rect x="100" y="163" width="32" height="5" rx="2.5" fill="${C.bege}"/><rect x="100" y="174" width="38" height="5" rx="2.5" fill="${C.bege}"/>
  </g>`;
  // celulares
  const tela = (id, x, y, fundo, jogo, atraso) => `<g class="cv-cel" style="animation-delay:${atraso}s"><rect x="${x}" y="${y}" width="56" height="98" rx="10" fill="${C.creme}"/>
    <clipPath id="${id}"><rect x="${x + 4}" y="${y + 10}" width="48" height="78" rx="5"/></clipPath>
    <g clip-path="url(#${id})"><rect rx="4" x="${x + 4}" y="${y + 10}" width="48" height="78" fill="${fundo}"/>${jogo}</g>
    <rect x="${x + 22}" y="${y + 4}" width="12" height="2.5" rx="1.25" fill="${C.bege}"/></g>`;
  // Torre de Lanche: camadas caindo
  const tx = 205, base = 150;
  const camadas = [
    `<rect x="${tx - 15}" y="${base - 7}" width="30" height="7" rx="3.5" fill="${C.amarelo}"/>`,
    `<rect x="${tx - 16}" y="${base - 13}" width="32" height="6" rx="3" fill="${C.preto}"/>`,
    `<rect x="${tx - 14}" y="${base - 17}" width="28" height="4" rx="2" fill="${C.laranja}"/>`,
    `<rect x="${tx - 17}" y="${base - 21}" width="34" height="4" rx="2" fill="${C.verde}"/>`,
    `<path d="M${tx - 15} ${base - 21}a15 11 0 0 1 30 0z" fill="${C.amarelo}"/>`,
  ];
  let torre = `<rect rx="4" x="${tx - 24}" y="${base}" width="48" height="4" fill="${C.creme}" opacity=".6"/>`;
  camadas.forEach((c, i) => (torre += `<g class="cv-cai" style="animation-delay:${0.6 + i * 0.42}s">${c}</g>`));
  s += tela("cvj1", 177, 62, C.rosa, torre, 0.2);
  // Flap Burger: canos passando e o lanche flutuando
  const fx = 241, fy = 100;
  let canos = `<g class="cv-canos">`;
  [[40, 24, 34], [74, 36, 22], [108, 24, 34], [142, 36, 22]].forEach(([dx, cima, baixo]) =>
    (canos += `<rect rx="4" x="${fx + dx}" y="${fy + 8}" width="10" height="${cima}" fill="${C.azul}"/><rect rx="4" x="${fx + dx}" y="${fy + 90 - baixo}" width="10" height="${baixo}" fill="${C.azul}"/>`));
  canos += `</g>`;
  const lanche = `<g class="cv-voa"><rect x="${fx + 14}" y="${fy + 40}" width="18" height="6" rx="3" fill="${C.amarelo}"/><rect rx="4" x="${fx + 13}" y="${fy + 46}" width="20" height="3" fill="${C.preto}"/><rect x="${fx + 14}" y="${fy + 49}" width="18" height="5" rx="2.5" fill="${C.amarelo}"/></g>`;
  s += tela("cvj2", fx, fy, C.verde, canos + lanche, 0.8);
  // Paciência: carta viajando até a pilha
  const px = 305, py = 58;
  let cartas = "";
  [0, 1, 2].forEach((i) => (cartas += `<rect x="${px + 9 + i * 13}" y="${py + 18}" width="11" height="15" rx="2" fill="${C.rosa}" stroke="${C.creme}" stroke-width="1.2"/>`));
  cartas += `<rect x="${px + 9}" y="${py + 62}" width="15" height="21" rx="2" fill="${C.creme}"/><text x="${px + 16.5}" y="${py + 77}" font-family="'Inter Tight', sans-serif" font-weight="600" font-size="10" fill="${C.rosa}" text-anchor="middle">A</text>`;
  cartas += `<g class="cv-carta"><rect x="${px + 31}" y="${py + 62}" width="15" height="21" rx="2" fill="${C.creme}"/><text x="${px + 38.5}" y="${py + 77}" font-family="'Inter Tight', sans-serif" font-weight="600" font-size="10" fill="${C.preto}" text-anchor="middle">2</text></g>`;
  s += tela("cvj3", px, py, C.azul, cartas, 1.4);
  return quadro("jogos", C.azul, s);
}

/* ---------- 2. População sintética: pontos soltos viram três grupos ---------- */
function populacao() {
  const r = rnd(7);
  const grupos = [
    { cx: 118, cy: 122, cor: K.preto, nome: "Escala" },
    { cx: 202, cy: 104, cor: K.creme, nome: "Processo" },
    { cx: 286, cy: 126, cor: K.roxo, nome: "Segurança" },
  ];
  let aneis = "", pontos = "";
  grupos.forEach((g, gi) => {
    aneis += `<g class="cv-anel"><circle cx="${g.cx}" cy="${g.cy}" r="35" fill="none" stroke="${K.preto}" stroke-width="1.5" stroke-dasharray="3 5"/>
      <text x="${g.cx}" y="${g.cy + 56}" font-family="'Inter Tight', sans-serif" font-weight="600" font-size="12" fill="${K.preto}" text-anchor="middle">${g.nome}</text></g>`;
    for (let k = 0; k < 14; k++) {
      const ang = k * 2.39996, raio = 6.2 * Math.sqrt(k + 0.4);
      const bx = n(g.cx + Math.cos(ang) * raio), by = n(g.cy + Math.sin(ang) * raio);
      const ax = n(48 + r() * 304), ay = n(52 + r() * 148);
      const d = n(r() * 0.9), w = n(r() * 3);
      const contorno = g.cor === K.creme ? ` stroke="${K.preto}" stroke-width="1.2"` : "";
      pontos += `<g class="cv-anda" style="animation-delay:-${w}s"><circle class="cv-pessoa" r="4.6" fill="${g.cor}"${contorno} transform="translate(${bx} ${by})" style="--ax:${ax}px;--ay:${ay}px;--bx:${bx}px;--by:${by}px;--c:${g.cor};animation-delay:${d}s"/></g>`;
    }
  });
  return quadro("populacao", K.verde, aneis + pontos);
}

/* ---------- 3. Design system: componentes trocando de tema ---------- */
function designSystem() {
  let s = "";
  // tokens
  [K.roxo, K.verde, K.preto, K.creme, K.begeEscuro].forEach((c, i) =>
    (s += `<rect rx="9" class="cv-token" style="animation-delay:${i * 0.2}s" x="40" y="${62 + i * 26}" width="18" height="18" fill="${c}"/>`));
  s += `<g class="cv-painel"><rect rx="14" class="cv-tema" x="80" y="50" width="250" height="150" fill="${K.creme}"/>`;
  // abas
  [96, 146, 196].forEach((x) => (s += `<rect rx="4" class="cv-tema-linha" x="${x}" y="64" width="38" height="6" fill="${K.bege}"/>`));
  s += `<rect rx="4" class="cv-aba" x="96" y="76" width="38" height="3" fill="${K.roxo}"/>`;
  // chave
  s += `<rect rx="8" class="cv-trilho" x="282" y="60" width="34" height="16" fill="${K.bege}"/><rect rx="6" class="cv-bolinha" x="284" y="62" width="12" height="12" fill="${K.preto}"/>`;
  // lista com caixas de seleção
  [98, 118, 138].forEach((y, i) => {
    s += `<rect rx="4" x="96" y="${y}" width="12" height="12" fill="none" stroke="${K.preto}" stroke-width="1.5" class="cv-tema-traco"/>
      <path class="cv-check" style="animation-delay:${i * 0.35}s" d="M98.5 ${y + 6.5}l3 3l5-6" fill="none" stroke="${K.preto}" stroke-width="2" pathLength="10" stroke-dasharray="10" stroke-dashoffset="0"/>
      <rect rx="4" class="cv-tema-linha" x="116" y="${y + 3}" width="${[78, 62, 70][i]}" height="6" fill="${K.bege}"/>`;
  });
  // botão
  s += `<g class="cv-botao"><rect rx="11" x="96" y="164" width="76" height="22" fill="${K.roxo}"/><rect rx="4" x="110" y="173" width="48" height="4" fill="${K.creme}"/></g>`;
  // gráfico
  [42, 64, 30, 76, 54].forEach((h, i) =>
    (s += `<rect rx="4" class="cv-barra" style="animation-delay:${i * 0.15}s" x="${232 + i * 16}" y="${186 - h}" width="10" height="${h}" fill="${[K.roxo, K.verde, K.lilas, K.roxo, K.verde][i]}"/>`));
  s += `<rect rx="4" class="cv-tema-linha" x="226" y="186" width="90" height="1.5" fill="${K.bege}"/></g>`;
  return quadro("ds", K.bege, s);
}

/* ---------- 4. Marca e conteúdo: manual e carrossel de modelos ---------- */
function marca() {
  let s = `<g class="cv-folha2"><rect rx="4" x="58" y="60" width="96" height="134" fill="${K.creme}" stroke="${K.preto}" stroke-opacity=".25"/></g>
    <g class="cv-folha1"><rect rx="4" x="52" y="56" width="96" height="134" fill="${K.creme}" stroke="${K.preto}" stroke-opacity=".25"/></g>
    <rect rx="10" x="44" y="52" width="96" height="134" fill="${K.roxo}"/>
    <rect rx="13" x="60" y="72" width="26" height="26" fill="${K.verde}"/>
    <rect rx="4" x="60" y="146" width="62" height="5" fill="${K.creme}"/><rect rx="4" x="60" y="157" width="44" height="5" fill="${K.lilas}"/><rect rx="4" x="60" y="168" width="52" height="5" fill="${K.lilas}"/>`;
  const W = 112, slides = [
    (x) => `<rect rx="8" x="${x}" y="0" width="${W}" height="124" fill="${K.verde}"/><rect rx="4" x="${x + 12}" y="16" width="56" height="26" fill="${K.preto}"/><rect rx="4" x="${x + 12}" y="52" width="84" height="5" fill="${K.preto}"/><rect rx="4" x="${x + 12}" y="63" width="66" height="5" fill="${K.preto}"/><rect rx="4" x="${x + 12}" y="100" width="30" height="8" fill="${K.preto}"/>`,
    (x) => `<rect rx="8" x="${x}" y="0" width="${W}" height="124" fill="${K.creme}"/><rect rx="4" x="${x + 12}" y="12" width="88" height="62" fill="${K.bege}" stroke="${K.preto}" stroke-opacity=".4" stroke-dasharray="3 3"/><g class="cv-etiqueta"><rect rx="4" x="${x + 8}" y="36" width="56" height="14" fill="${K.preto}"/><text x="${x + 36}" y="46" font-family="'Inter Tight', sans-serif" font-weight="600" font-size="7" fill="${K.verde}" text-anchor="middle">TROCAR FOTO</text></g><rect rx="4" x="${x + 12}" y="86" width="74" height="5" fill="${K.preto}"/><rect rx="4" x="${x + 12}" y="97" width="54" height="5" fill="${K.bege}"/>`,
    (x) => `<rect rx="8" x="${x}" y="0" width="${W}" height="124" fill="${K.roxo}"/><rect rx="4" x="${x + 12}" y="18" width="70" height="10" fill="${K.verde}"/><rect rx="4" x="${x + 12}" y="40" width="88" height="5" fill="${K.creme}"/><rect rx="4" x="${x + 12}" y="51" width="80" height="5" fill="${K.creme}"/><rect rx="4" x="${x + 12}" y="62" width="60" height="5" fill="${K.lilas}"/><rect rx="4" x="${x + 76}" y="94" width="24" height="18" fill="${K.verde}"/>`,
    (x) => `<rect rx="8" x="${x}" y="0" width="${W}" height="124" fill="${K.creme}"/><rect rx="4" x="${x + 12}" y="14" width="64" height="9" fill="${K.preto}"/>${[40, 62, 84].map((y) => `<rect rx="4" x="${x + 12}" y="${y}" width="10" height="10" fill="${K.roxo}"/><rect rx="4" x="${x + 28}" y="${y + 2}" width="60" height="5" fill="${K.preto}"/>`).join("")}`,
  ];
  let trilho = "";
  [0, 1, 2, 3, 0, 1].forEach((k, i) => (trilho += slides[k](i * (W + 10))));
  s += `<clipPath id="cvm"><rect rx="4" x="168" y="60" width="192" height="124"/></clipPath>
    <g clip-path="url(#cvm)"><g transform="translate(168 60)"><g class="cv-carrossel">${trilho}</g></g></g>`;
  [0, 1, 2, 3].forEach((i) => (s += `<rect rx="3" class="cv-ponto" style="animation-delay:${i * 1.5}s" x="${242 + i * 12}" y="194" width="6" height="6" fill="${K.creme}"/>`));
  return quadro("marca", K.preto, s);
}

/* ---------- 5. Quadro de tarefas: card andando entre colunas ---------- */
function gerenciador() {
  const X = [44, 124, 204, 284], W = 72, H = 34;
  const barras = (x, y, cls = "") => {
    let b = "";
    for (let i = 0; i < 9; i++) b += `<rect rx="4"${cls ? ` class="${cls}" style="animation-delay:${n(0.5 + i * 0.32)}s"` : ""} x="${x + 8 + i * 5}" y="${y + 18}" width="${i % 3 ? 2 : 3}" height="9" fill="${K.preto}"/>`;
    return b;
  };
  const card = (x, y) => `<rect rx="4" x="${x}" y="${y}" width="${W}" height="${H}" fill="${K.creme}"/><rect rx="4" x="${x + 8}" y="${y + 8}" width="40" height="4" fill="${K.bege}"/>${barras(x, y)}`;
  let s = "";
  X.forEach((x) => (s += `<rect rx="4" x="${x}" y="56" width="${W}" height="3" fill="${K.preto}"/>`));
  [[0, 66], [0, 108], [1, 66], [2, 66], [2, 108], [3, 66], [3, 108]].forEach(([c, y]) => (s += card(X[c], y)));
  s += `<g class="cv-tarefa"><rect rx="4" x="${X[0]}" y="150" width="${W}" height="${H}" fill="${K.creme}" stroke="${K.roxo}" stroke-width="3"/><rect rx="4" x="${X[0] + 8}" y="158" width="40" height="4" fill="${K.preto}"/>${barras(X[0], 150, "cv-cod")}
    <g class="cv-ok"><circle cx="${X[0] + W - 4}" cy="154" r="9" fill="${K.roxo}"/><path d="M${X[0] + W - 8} 154l3 3l5-6" fill="none" stroke="${K.creme}" stroke-width="2"/></g></g>`;
  return quadro("tarefas", K.bege, s);
}

/* ---------- 6. Trilha: progresso até o certificado ---------- */
function trilha() {
  const P = [[48, 176], [110, 122], [172, 150], [234, 96], [292, 126]];
  const d = "M" + P.map((p) => p.join(" ")).join(" L");
  const seg = P.slice(1).map((p, i) => Math.hypot(p[0] - P[i][0], p[1] - P[i][1]));
  const total = seg.reduce((a, b) => a + b, 0);
  let acc = 0;
  const frac = [0, ...seg.map((v) => (acc += v) / total)];
  let s = `<path d="${d}" fill="none" stroke="${K.creme}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
    <path class="cv-progresso" d="${d}" fill="none" stroke="${K.preto}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/>`;
  P.forEach(([x, y], i) => (s += `<circle class="cv-etapa" style="animation-delay:${n(frac[i] * 3.6)}s" cx="${x}" cy="${y}" r="9" fill="${K.roxo}" stroke="${K.preto}" stroke-width="3"/>`));
  s += `<circle class="cv-viajante" r="6" fill="${K.creme}" stroke="${K.preto}" stroke-width="2" style="offset-path:path('${d}')"/>
    <text x="48" y="204" font-family="'Inter Tight', sans-serif" font-weight="600" font-size="12" fill="${K.preto}" text-anchor="middle">Start</text>
    <g class="cv-certificado"><rect rx="4" x="312" y="62" width="48" height="62" fill="${K.creme}"/><rect rx="4" x="320" y="72" width="32" height="4" fill="${K.preto}"/><rect rx="4" x="320" y="81" width="22" height="4" fill="${K.bege}"/>
    <circle cx="336" cy="104" r="10" fill="${K.roxo}"/><path class="cv-estrela" d="M336 97l2 4.5l5 .5l-3.8 3.3l1.2 4.9l-4.4-2.7l-4.4 2.7l1.2-4.9l-3.8-3.3l5-.5z" fill="${K.creme}"/>
    <text x="336" y="142" font-family="'Inter Tight', sans-serif" font-weight="600" font-size="12" fill="${K.preto}" text-anchor="middle">Pro</text></g>`;
  return quadro("trilha", K.verde, s);
}

/* ---------- 7. MaBu: impressora, carretéis e estoque ---------- */
function mabu() {
  let s = "";
  [[84, 96, K.verde], [84, 160, K.roxo]].forEach(([x, y, c], i) => {
    s += `<g class="cv-carretel" style="animation-delay:-${i}s"><circle cx="${x}" cy="${y}" r="27" fill="${K.creme}" stroke="${K.preto}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="19" fill="none" stroke="${c}" stroke-width="12"/>
      <circle cx="${x}" cy="${y}" r="6" fill="${K.preto}"/><rect rx="4" x="${x - 1.5}" y="${y - 25}" width="3" height="12" fill="${K.preto}"/></g>`;
  });
  s += `<path class="cv-filamento" d="M111 96 C 150 96, 150 58, 200 58" fill="none" stroke="${K.verde}" stroke-width="2.5" stroke-dasharray="4 4"/>
    <rect rx="4" x="150" y="54" width="4" height="140" fill="${K.creme}"/><rect rx="4" x="290" y="54" width="4" height="140" fill="${K.creme}"/><rect rx="4" x="150" y="54" width="144" height="5" fill="${K.creme}"/>
    <rect rx="4" x="160" y="186" width="124" height="6" fill="${K.creme}"/>`;
  for (let i = 0; i < 9; i++) s += `<rect rx="4" class="cv-camada" style="animation-delay:${n(i * 0.55)}s" x="194" y="${180 - i * 6}" width="56" height="5" fill="${i % 2 ? K.verde : K.bege}"/>`;
  s += `<g class="cv-bico"><rect rx="4" x="196" y="62" width="4" height="30" fill="${K.creme}"/><rect rx="4" x="186" y="90" width="24" height="16" fill="${K.lilas}"/><path d="M194 106h8l-4 6z" fill="${K.lilas}"/></g>`;
  [[312, 70, K.verde, "cv-gasta"], [330, 52, K.roxo, ""], [348, 40, K.bege, ""]].forEach(([x, h, c, cls]) =>
    (s += `<rect rx="4" x="${x}" y="${190 - 70}" width="12" height="70" fill="${K.creme}"/><rect rx="4"${cls ? ` class="${cls}"` : ""} x="${x}" y="${190 - h}" width="12" height="${h}" fill="${c}"/>`));
  return quadro("mabu", K.preto, s);
}

const ARTES = {
  "jogos-prismo": jogos,
  "populacao-sintetica": populacao,
  pops: populacao,
  "design-system": designSystem,
  "marca-conteudo": marca,
  "gerenciador-ia": gerenciador,
  "trilha-key-user": trilha,
  mabu,
};

module.exports = function capaAnimada(slug) {
  const f = ARTES[slug];
  return f ? `<figure class="capa capa-arte">${f()}</figure>` : "";
};
