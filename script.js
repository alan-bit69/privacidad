/* ==========================================================
   CONFIGURACIÓN – edita solo estos valores antes de publicar
   ========================================================== */
const CONFIG = {
  responsable: "ERAL Technologies",
  correoContacto: "LostLink@eraltech.com",
  fechaActualizacion: "27 de noviembre de 2026"
};

/* ---------- Datos de contacto y fecha ---------- */
function aplicarConfig() {
  document.querySelectorAll("[data-config]").forEach((el) => {
    el.textContent = CONFIG[el.dataset.config];
  });
  document.querySelectorAll("[data-config-mail]").forEach((el) => {
    const correo = CONFIG[el.dataset.configMail];
    el.textContent = correo;
    el.href = "mailto:" + correo;
  });
  document.getElementById("anio").textContent = new Date().getFullYear();
}

/* ---------- Índice generado a partir de las secciones ---------- */
function crearIndice() {
  const lista = document.getElementById("tocLista");
  if (!lista) return;
  document.querySelectorAll("section[data-toc]").forEach((sec) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = "#" + sec.id;
    a.textContent = sec.dataset.toc;
    li.appendChild(a);
    lista.appendChild(li);
  });
}

/* ---------- Resaltar la sección visible en el índice ---------- */
function resaltarSeccionActiva() {
  const enlaces = new Map();
  document.querySelectorAll(".toc a").forEach((a) => enlaces.set(a.hash.slice(1), a));

  if (!("IntersectionObserver" in window)) return;

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          enlaces.forEach((a) => a.classList.remove("activo"));
          const activo = enlaces.get(entrada.target.id);
          if (activo) activo.classList.add("activo");
        }
      });
    },
    { rootMargin: "-20% 0px -70% 0px" }
  );

  document.querySelectorAll("section[data-toc]").forEach((s) => observador.observe(s));
}

/* ---------- Tema claro / oscuro ---------- */
function iniciarTema() {
  const raiz = document.documentElement;
  let guardado = null;
  try { guardado = localStorage.getItem("tema"); } catch (e) { /* sin almacenamiento */ }

  const prefiereOscuro = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const tema = guardado || (prefiereOscuro ? "oscuro" : "claro");
  raiz.dataset.tema = tema;

  document.getElementById("btnTema").addEventListener("click", () => {
    const nuevo = raiz.dataset.tema === "oscuro" ? "claro" : "oscuro";
    raiz.dataset.tema = nuevo;
    try { localStorage.setItem("tema", nuevo); } catch (e) { /* sin almacenamiento */ }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  aplicarConfig();
  crearIndice();
  resaltarSeccionActiva();
  iniciarTema();
});
