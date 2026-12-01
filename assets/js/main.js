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
