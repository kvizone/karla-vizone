// Menu no celular, borda do header ao rolar, link ativo e entrada suave
document.documentElement.classList.add("js");

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const aberto = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(aberto));
    toggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  });
  nav.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );
}

// Marca a página atual no menu
const pagina = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav a").forEach((a) => {
  const alvo = a.getAttribute("href").split("/").pop();
  if (alvo === pagina || (location.pathname.includes("/cases/") && alvo.startsWith("index.html#cases"))) {
    a.setAttribute("aria-current", "page");
  }
});

const header = document.querySelector(".site-header");
const aoRolar = () => header && header.classList.toggle("is-scrolled", window.scrollY > 8);
window.addEventListener("scroll", aoRolar, { passive: true });
aoRolar();

const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const itens = document.querySelectorAll(".reveal");
if (!reduzir && "IntersectionObserver" in window) {
  const obs = new IntersectionObserver(
    (entradas) => entradas.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-visible"); obs.unobserve(e.target); }
    }),
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );
  itens.forEach((el) => obs.observe(el));
} else {
  itens.forEach((el) => el.classList.add("is-visible"));
}

// Demos: carregam o iframe só no clique e escalam telas de desktop pro tamanho do quadro
document.querySelectorAll(".demo").forEach((demo) => {
  const view = demo.querySelector(".demo-view");
  const play = demo.querySelector(".demo-play");
  const largura = Number(demo.dataset.w) || 0;
  const ajustar = (fr) => {
    if (!largura) { fr.style.width = "100%"; fr.style.height = "100%"; return; }
    const k = view.clientWidth / largura;
    fr.style.width = largura + "px";
    fr.style.height = view.clientHeight / k + "px";
    fr.style.transform = `scale(${k})`;
  };
  play.addEventListener("click", () => {
    const fr = document.createElement("iframe");
    fr.src = demo.dataset.src;
    fr.title = demo.querySelector(".demo-bar span").textContent;
    fr.setAttribute("allow", "fullscreen; gamepad; autoplay");
    view.appendChild(fr);
    ajustar(fr);
    play.remove();
    new ResizeObserver(() => ajustar(fr)).observe(view);
    fr.addEventListener("load", () => { try { fr.contentWindow.focus(); } catch (e) {} });
  });
});

// Capas animadas: pausam quando saem da tela, para não gastar bateria
if ("IntersectionObserver" in window) {
  const obsCapa = new IntersectionObserver((entradas) =>
    entradas.forEach((e) => e.target.classList.toggle("pausa", !e.isIntersecting)), { rootMargin: "60px" });
  document.querySelectorAll(".capa-arte").forEach((c) => obsCapa.observe(c));
}
