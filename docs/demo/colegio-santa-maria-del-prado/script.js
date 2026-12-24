(function () {
  "use strict";

  function init() {
    initBarra();
    initHeader();
    initMenu();
    initForm();
    initYear();
  }

  // La barra de venta es fija y puede ocupar dos líneas: ajustamos --barra-h
  // para que el header y el menú móvil no queden tapados.
  function initBarra() {
    var barra = document.querySelector(".barra-dueno");
    if (!barra) return;
    var raiz = document.documentElement;
    function ajustar() {
      raiz.style.setProperty("--barra-h", Math.round(barra.getBoundingClientRect().height) + "px");
    }
    if (window.ResizeObserver) new ResizeObserver(ajustar).observe(barra);
    window.addEventListener("resize", ajustar);
    window.addEventListener("orientationchange", ajustar);
    window.addEventListener("load", ajustar);
    ajustar();
  }

  function initHeader() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    function pintar() {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    }
    window.addEventListener("scroll", pintar, { passive: true });
    pintar();
  }

  function initMenu() {
    var boton = document.getElementById("nav-toggle");
    var nav = document.getElementById("nav-principal");
    var header = document.querySelector(".site-header");
    if (!boton || !nav) return;

    function poner(abierto) {
      boton.setAttribute("aria-expanded", String(abierto));
      boton.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
      nav.classList.toggle("is-open", abierto);
      if (header) header.classList.toggle("is-nav-open", abierto);
      document.body.classList.toggle("nav-open", abierto);
    }

    boton.addEventListener("click", function () {
      poner(boton.getAttribute("aria-expanded") !== "true");
    });

    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { poner(false); });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && boton.getAttribute("aria-expanded") === "true") {
        poner(false);
        boton.focus();
      }
    });
  }

  function initForm() {
    var form = document.getElementById("form-admision");
    if (!form) return;
    var aviso = document.getElementById("form-status");
    var wa = "51987555666";
    var campos = Array.prototype.slice.call(form.querySelectorAll("[required]"));

    function nombreDe(campo) {
      var etiqueta = campo.closest("label");
      var span = etiqueta ? etiqueta.querySelector("span") : null;
      return span ? span.textContent.replace(" *", "").replace("*", "").trim() : campo.name;
    }

    function marcar(campo, falla) {
      if (falla) campo.setAttribute("aria-invalid", "true");
      else campo.removeAttribute("aria-invalid");
    }

    campos.forEach(function (campo) {
      campo.addEventListener("input", function () { marcar(campo, false); });
      campo.addEventListener("change", function () { marcar(campo, false); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var faltan = [], lineas = [], primero = null;

      campos.forEach(function (campo) {
        var valor = (campo.value || "").trim();
        if (!valor) {
          faltan.push(nombreDe(campo));
          marcar(campo, true);
          if (!primero) primero = campo;
          return;
        }
        marcar(campo, false);
      });

      if (faltan.length) {
        if (aviso) aviso.textContent = "Completa: " + faltan.join(", ") + ".";
        if (primero) primero.focus();
        return;
      }

      var nombre = (form.elements.nombre.value || "").trim();
      var telefono = (form.elements.telefono.value || "").trim();
      var nivel = (form.elements.nivel.value || "").trim();
      var mensaje = (form.elements.mensaje.value || "").trim();

      lineas.push("• Nombre: " + nombre);
      lineas.push("• Teléfono: " + telefono);
      lineas.push("• Nivel de interés: " + nivel);
      if (mensaje) lineas.push("• Consulta: " + mensaje);

      var texto = "Hola Colegio Santa María del Prado, quiero información sobre la admisión 2027.\n\n" + lineas.join("\n");
      if (aviso) aviso.textContent = "";
      window.open("https://wa.me/" + wa + "?text=" + encodeURIComponent(texto), "_blank", "noopener");
    });
  }

  function initYear() {
    var anio = document.getElementById("year");
    if (anio) anio.textContent = String(new Date().getFullYear());
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
