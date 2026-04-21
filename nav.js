/* =============================================
   NAV COMPARTIDA · COMPUTACIÓN II — nav.js
   ============================================= */

(function () {
  const CLASES = [
    { num: '01', titulo: 'Intro. Bases de Datos', carpeta: '1. Introducción Bases de Datos' },
    { num: '02', titulo: 'Macros',                carpeta: '2. Macros'                     },
    { num: '03', titulo: 'Funciones',             carpeta: '3. Funciones'                  },
  ];

  function buildNav() {
    const nav = document.querySelector('.site-nav');
    if (!nav) return;

    /* 
      data-root en el elemento nav indica la ruta relativa hacia la raíz:
        Dashboard    → data-root="./"
        Páginas clase → data-root="../"
    */
    const root = (nav.dataset.root || './').replace(/\/?$/, '/');

    /* Detectar qué página está activa comparando el pathname */
    const path = window.location.pathname.toLowerCase();
    const enDashboard = !CLASES.some(c =>
      path.includes(c.carpeta.toLowerCase().replace(/ /g, '%20')) ||
      path.includes(c.carpeta.toLowerCase())
    );

    function claseActiva(carpeta) {
      const clean = carpeta.toLowerCase();
      return path.includes(clean) || path.includes(encodeURIComponent(clean));
    }

    /* ---- Construir HTML ---- */
    const linksHTML = CLASES.map(c => {
      const href  = `${root}${c.carpeta}/index.html`;
      const activo = claseActiva(c.carpeta) ? 'nav-active' : '';
      return `
        <li>
          <a href="${href}" class="${activo}">
            <span class="nav-num">${c.num}</span>
            ${c.titulo}
          </a>
        </li>`;
    }).join('');

    const homeActivo = enDashboard ? 'nav-active' : '';

    nav.innerHTML = `
      <div class="site-nav__inner">

        <a class="site-nav__logo" href="${root}index.html">
          <div class="site-nav__logo-icon">💻</div>
          <div class="site-nav__logo-text">
            <span class="site-nav__logo-title">COMPUTACIÓN II</span>
            <span class="site-nav__logo-sub">Prof. Emerson Sec · Colegio Elim</span>
          </div>
        </a>

        <ul class="site-nav__links">
          <li class="nav-home">
            <a href="${root}index.html" class="${homeActivo}">🏠 Inicio</a>
          </li>
          ${linksHTML}
        </ul>

        <button class="site-nav__burger" id="navBurger" aria-label="Menú">
          <span></span><span></span><span></span>
        </button>

      </div>

      <div class="site-nav__mobile" id="navMobile">
        <div class="mob-home">
          <a href="${root}index.html" class="${homeActivo}">🏠 Dashboard — Inicio</a>
        </div>
        ${CLASES.map(c => {
          const href  = `${root}${c.carpeta}/index.html`;
          const activo = claseActiva(c.carpeta) ? 'nav-active' : '';
          return `<a href="${href}" class="${activo}">
            <span class="nav-num">${c.num}</span> ${c.titulo}
          </a>`;
        }).join('')}
      </div>
    `;

    /* ---- Hamburger toggle ---- */
    const burger = document.getElementById('navBurger');
    const mobile = document.getElementById('navMobile');

    burger.addEventListener('click', () => {
      burger.classList.toggle('open');
      mobile.classList.toggle('open');
    });

    /* Cerrar menu al hacer click en un link */
    mobile.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        burger.classList.remove('open');
        mobile.classList.remove('open');
      });
    });

    /* Cerrar al hacer click fuera */
    document.addEventListener('click', (e) => {
      if (!nav.contains(e.target)) {
        burger.classList.remove('open');
        mobile.classList.remove('open');
      }
    });
  }

  /* Ejecutar cuando el DOM esté listo */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildNav);
  } else {
    buildNav();
  }
})();
