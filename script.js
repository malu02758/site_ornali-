/* ==========================================================================
   ORNALI — Interações
   ========================================================================== */

(function () {
  "use strict";

  /* ---- Navegação: muda aparência ao rolar ---- */
  var nav = document.getElementById("nav");
  var hero = document.querySelector(".hero");

  function atualizarNav() {
    if (window.scrollY > 40) {
      nav.classList.add("nav--rolada");
    } else {
      nav.classList.remove("nav--rolada");
    }
  }
  atualizarNav();
  window.addEventListener("scroll", atualizarNav, { passive: true });

  /* ---- Menu mobile ---- */
  var botaoMenu = document.getElementById("botao-menu");
  var menuMovel = document.getElementById("menu-movel");

  function fecharMenu() {
    menuMovel.classList.remove("aberto");
    botaoMenu.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  function alternarMenu() {
    var estaAberto = menuMovel.classList.toggle("aberto");
    botaoMenu.setAttribute("aria-expanded", String(estaAberto));
    document.body.style.overflow = estaAberto ? "hidden" : "";
  }

  if (botaoMenu) {
    botaoMenu.addEventListener("click", alternarMenu);
  }

  var linksMenuMovel = menuMovel.querySelectorAll("a");
  linksMenuMovel.forEach(function (link) {
    link.addEventListener("click", fecharMenu);
  });

  /* ---- Botão flutuante do WhatsApp: aparece após sair do hero ---- */
  var whatsFlutuante = document.getElementById("whats-flutuante");

  function atualizarWhatsFlutuante() {
    var limite = hero ? hero.offsetHeight * 0.6 : 400;
    if (window.scrollY > limite) {
      whatsFlutuante.classList.add("visivel");
    } else {
      whatsFlutuante.classList.remove("visivel");
    }
  }
  atualizarWhatsFlutuante();
  window.addEventListener("scroll", atualizarWhatsFlutuante, { passive: true });

  /* ---- Revelação suave ao rolar ---- */
  var elementosRevelar = document.querySelectorAll(".revelar");

  if ("IntersectionObserver" in window && elementosRevelar.length) {
    var observador = new IntersectionObserver(
      function (entradas) {
        entradas.forEach(function (entrada) {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("visivel");
            observador.unobserve(entrada.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );

    elementosRevelar.forEach(function (el) {
      observador.observe(el);
    });
  } else {
    elementosRevelar.forEach(function (el) {
      el.classList.add("visivel");
    });
  }
})();
