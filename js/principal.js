/* =====================================================================
   SSPORA · JAVASCRIPT (lo usan las 3 páginas)
   Cada bloque empieza con "# N." para encontrarlo rápido.
   ===================================================================== */

/* # 1. CONFIGURACIÓN  <-- AQUÍ SE CAMBIA EL NÚMERO DE WHATSAPP (una sola vez) */
const SSPORA = {
  whatsapp: "52XXXXXXXXXX",   // país + lada + número, sin espacios ni "+". Ej. México: 522291234567
  mensaje: "¡Hola! Vi su página y quiero hacer un pedido."   // mensaje que aparece escrito al abrir WhatsApp
};

/* # 2. ENLACES DE WHATSAPP
   Todo enlace con el atributo data-whatsapp abre WhatsApp con tu número.
   Si quieres un mensaje distinto en un enlace: data-mensaje="Texto..." */
document.querySelectorAll("[data-whatsapp]").forEach(function (enlace) {
  let texto = enlace.dataset.mensaje || SSPORA.mensaje;
  // En el catálogo, el botón "Lo quiero" menciona la pieza automáticamente
  const pieza = enlace.closest("[data-nicho]");
  if (pieza && !enlace.dataset.mensaje) {
    texto = "¡Hola! Me interesa esta pieza: " + pieza.querySelector("h3").textContent.trim();
  }
  enlace.href = "https://wa.me/" + SSPORA.whatsapp + "?text=" + encodeURIComponent(texto);
  enlace.target = "_blank";
  enlace.rel = "noopener";
});

/* # 3. MENÚ DE HAMBURGUESA (celular) */
const botonMenu = document.querySelector(".boton-menu");
if (botonMenu) {
  botonMenu.addEventListener("click", function () {
    const abierto = document.querySelector(".encabezado").classList.toggle("menu-abierto");
    botonMenu.setAttribute("aria-expanded", abierto);
  });
}

/* # 4. FILTROS DEL CATÁLOGO (solo actúa en piezas.html)
   - Cada pieza declara su(s) nicho(s) con data-nicho="videojuegos memes" (separados por espacio).
   - Cada botón de filtro lleva data-filtro="videojuegos". "todas" muestra todo.
   - Se puede entrar ya filtrado con piezas.html?nicho=videojuegos (así lo usa la página de inicio). */
const filtros = document.querySelectorAll("[data-filtro]");
const piezas = document.querySelectorAll("[data-nicho]");
if (filtros.length) {
  const contador = document.getElementById("contador");
  const sinResultados = document.getElementById("sin-resultados");
  const validos = Array.from(filtros).map(function (b) { return b.dataset.filtro; });

  function aplicarFiltro(filtro) {
    let visibles = 0;
    piezas.forEach(function (pieza) {
      const coincide = filtro === "todas" || pieza.dataset.nicho.split(" ").includes(filtro);
      pieza.hidden = !coincide;
      if (coincide) visibles++;
    });
    filtros.forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.filtro === filtro); });
    contador.textContent = visibles === 1 ? "Mostrando 1 pieza" : "Mostrando " + visibles + " piezas";
    sinResultados.hidden = visibles > 0;
    try {   // actualiza la dirección para poder compartir el enlace filtrado
      history.replaceState(null, "", filtro === "todas" ? location.pathname : "?nicho=" + filtro);
    } catch (e) { /* al abrir el archivo directo desde la computadora el navegador no lo permite; no pasa nada */ }
  }

  filtros.forEach(function (b) { b.addEventListener("click", function () { aplicarFiltro(b.dataset.filtro); }); });
  const pedido = new URLSearchParams(location.search).get("nicho");
  aplicarFiltro(validos.includes(pedido) ? pedido : "todas");
}
