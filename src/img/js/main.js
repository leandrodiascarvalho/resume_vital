"use strict";

/* ------------------------------------------------------------
   1. MENU HAMBÚRGUER
   - Abre/fecha o menu mobile
   - Fecha ao clicar fora, pressionar ESC ou clicar num link
------------------------------------------------------------ */
function initHamburger() {
  const btn = document.getElementById("hamburgerBtn");
  const menu = document.getElementById("mobileMenu");
  const links = document.querySelectorAll(".navbar__mobile-link");

  if (!btn || !menu) return;

  /* --- helpers --- */
  function openMenu() {
    btn.classList.add("navbar__hamburger--open");
    menu.classList.add("navbar__mobile--open");
    btn.setAttribute("aria-expanded", "true");
    menu.setAttribute("aria-hidden", "false");
    btn.setAttribute("aria-label", "Fechar menu");
  }

  function closeMenu() {
    btn.classList.remove("navbar__hamburger--open");
    menu.classList.remove("navbar__mobile--open");
    btn.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-hidden", "true");
    btn.setAttribute("aria-label", "Abrir menu");
  }

  function isOpen() {
    return btn.classList.contains("navbar__hamburger--open");
  }

  /* --- toggle no clique do botão --- */
  btn.addEventListener("click", function (e) {
    e.stopPropagation();
    isOpen() ? closeMenu() : openMenu();
  });

  /* --- fecha ao clicar em qualquer link mobile --- */
  links.forEach(function (link) {
    link.addEventListener("click", function () {
      closeMenu();
    });
  });

  /* --- fecha ao clicar fora do navbar --- */
  document.addEventListener("click", function (e) {
    const navbar = document.querySelector(".navbar");
    if (navbar && !navbar.contains(e.target)) {
      closeMenu();
    }
  });

  /* --- fecha ao pressionar ESC --- */
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && isOpen()) {
      closeMenu();
      btn.focus(); // devolve o foco ao botão (acessibilidade)
    }
  });
}

/* ------------------------------------------------------------
   2. SCROLL SPY
   - Destaca o link do nav correspondente à seção visível
   - Funciona tanto no nav desktop quanto no menu mobile
   - Usa IntersectionObserver (sem scroll listener pesado)
------------------------------------------------------------ */
function initScrollSpy() {
  const sections = document.querySelectorAll("section[id], aside[id]");
  const navLinks = document.querySelectorAll(".navbar__link");
  const mobileLinks = document.querySelectorAll(".navbar__mobile-link");

  if (!sections.length) return;

  function setActive(id) {
    /* desktop */
    navLinks.forEach(function (link) {
      link.classList.remove("navbar__link--active");
    });
    const dActive = document.querySelector('.navbar__link[href="#' + id + '"]');
    if (dActive) dActive.classList.add("navbar__link--active");

    /* mobile */
    mobileLinks.forEach(function (link) {
      link.classList.remove("navbar__mobile-link--active");
    });
    const mActive = document.querySelector(
      '.navbar__mobile-link[href="#' + id + '"]',
    );
    if (mActive) mActive.classList.add("navbar__mobile-link--active");
  }

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    },
    {
      threshold: 0.45,
      rootMargin: "-60px 0px 0px 0px" /* desconta altura do navbar sticky */,
    },
  );

  sections.forEach(function (section) {
    observer.observe(section);
  });
}

/* ------------------------------------------------------------
   3. GRÁFICO DE BARRAS — Chart.js
   - Habilidades técnicas na coluna esquerda
   - Cores seguindo a paleta azul do layout
------------------------------------------------------------ */
function initSkillsChart() {
  const canvas = document.getElementById("miniSkillsChart");
  if (!canvas) return;

  /* verifica se Chart.js foi carregado */
  if (typeof Chart === "undefined") {
    console.warn("main.js: Chart.js não foi carregado.");
    return;
  }

  const ctx = canvas.getContext("2d");

  new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["HTML/CSS", "JavaScript", "Java", "Python", "Git", "SQL"],
      datasets: [
        {
          label: "Nível (%)",
          data: [80, 65, 55, 60, 65, 60],
          backgroundColor: [
            "#1565c0",
            "#1976d2",
            "#1e88e5",
            "#42a5f5",
            "#64b5f6",
            "#90caf9",
          ],
          borderRadius: 6,
          borderSkipped: false,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: function (ctx) {
              return "  " + ctx.parsed.y + "%";
            },
          },
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 100,
          ticks: {
            stepSize: 20,
            font: { size: 10, family: "Poppins" },
            callback: function (value) {
              return value + "%";
            },
          },
          grid: { color: "#e3f2fd" },
        },
        x: {
          ticks: {
            font: { size: 10, family: "Poppins" },
          },
          grid: { display: false },
        },
      },
    },
  });
}

/* ------------------------------------------------------------
   4. ANIMAÇÃO DE ENTRADA — CSS class + JS timing
   - Adiciona classe .is-visible nos elementos após o load
   - O CSS cuida da transição (sem jQuery)
------------------------------------------------------------ */
function initEntryAnimations() {
  const card = document.querySelector(".card");
  const skillItems = document.querySelectorAll(".skill-list__item");
  const eduItems = document.querySelectorAll(".edu-list__item");

  /* anima o card principal */
  if (card) {
    card.style.opacity = "0";
    card.style.transform = "translateY(18px)";
    card.style.transition = "opacity .55s ease, transform .55s ease";

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
      });
    });
  }

  /* anima os itens de skill em cascata */
  skillItems.forEach(function (item, index) {
    item.style.opacity = "0";
    item.style.transform = "translateX(-10px)";
    item.style.transition =
      "opacity .3s ease " +
      index * 70 +
      "ms, " +
      "transform .3s ease " +
      index * 70 +
      "ms";

    setTimeout(
      function () {
        item.style.opacity = "1";
        item.style.transform = "translateX(0)";
      },
      120 + index * 70,
    );
  });

  /* anima os itens de formação em cascata */
  eduItems.forEach(function (item, index) {
    item.style.opacity = "0";
    item.style.transition = "opacity .35s ease " + index * 90 + "ms";

    setTimeout(
      function () {
        item.style.opacity = "1";
      },
      150 + index * 90,
    );
  });
}

/* ------------------------------------------------------------
   5. FEEDBACK NOS BOTÕES
   - Pequena animação de pulso ao clicar antes de navegar
   - CSS puro (sem jQuery)
------------------------------------------------------------ */
function initButtonFeedback() {
  const buttons = document.querySelectorAll(".btn");

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      btn.style.transform = "scale(0.96)";
      setTimeout(function () {
        btn.style.transform = "";
      }, 220);
    });
  });
}

/* ------------------------------------------------------------
   6. SMOOTH SCROLL
   - Complementa o scroll-behavior: smooth do CSS
   - Compensa o offset do navbar sticky
------------------------------------------------------------ */
function initSmoothScroll() {
  const anchors = document.querySelectorAll('a[href^="#"]');
  const navbar = document.querySelector(".navbar");

  anchors.forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      const targetId = anchor.getAttribute("href").slice(1);
      const target = document.getElementById(targetId);

      if (!target) return;

      e.preventDefault();

      const navbarHeight = navbar ? navbar.offsetHeight : 0;
      const targetTop =
        target.getBoundingClientRect().top +
        window.scrollY -
        navbarHeight -
        12; /* margem extra */

      window.scrollTo({ top: targetTop, behavior: "smooth" });
    });
  });
}

/* ------------------------------------------------------------
   INICIALIZAÇÃO GERAL
   DOMContentLoaded garante que o HTML está pronto;
   o gráfico espera o 'load' completo (chart.js via CDN)
------------------------------------------------------------ */
document.addEventListener("DOMContentLoaded", function () {
  initHamburger();
  initScrollSpy();
  initEntryAnimations();
  initButtonFeedback();
  initSmoothScroll();
});

window.addEventListener("load", function () {
  /* Chart.js só é chamado após todos os scripts externos carregarem */
  initSkillsChart();
});
