/* =============================================
   CLASE 3 · FUNCIONES DE EXCEL — script.js
   Prof. Emerson Sec · Colegio Elim
   ============================================= */

// ---- SIMULADOR DE TIPO DE CAMBIO ----
const prices = [780, 1560, 390, 2340, 1170, 546, 858, 1014, 1326, 624];

function buildSimTable() {
  const rate = parseFloat(document.getElementById('tipoCambio').value) || 7.80;
  const tbody = document.getElementById('simBody');
  if (!tbody) return;

  tbody.innerHTML = prices.map((price, i) => {
    const row = i + 2;
    const result = (price / rate).toFixed(2);
    return `
      <tr>
        <td>Fila ${row}</td>
        <td>Q. ${price.toLocaleString()}</td>
        <td>=A${row}/<span style="color:var(--yellow)">$E$1</span></td>
        <td>$ ${result}</td>
      </tr>
    `;
  }).join('');
}

const cambioInput = document.getElementById('tipoCambio');
if (cambioInput) {
  cambioInput.addEventListener('input', buildSimTable);
  buildSimTable();
}

// ---- TOGGLE TIPS DE FUNCIONES ----
function toggleTip(id) {
  const tip = document.getElementById(id);
  const btn = tip.previousElementSibling;
  if (!tip) return;

  const isOpen = tip.classList.contains('open');
  tip.classList.toggle('open', !isOpen);
  btn.textContent = isOpen ? 'VER TIP ▼' : 'OCULTAR TIP ▲';
}

// ---- QUIZ INTERACTIVO ----
const correctMessages = [
  '✅ ¡Correcto! MAX() encuentra el valor más alto del rango.',
  '✅ ¡Exacto! SUMA() suma todos los valores del rango seleccionado.',
  '✅ ¡Muy bien! CONTARA() cuenta celdas con cualquier contenido, incluyendo texto.'
];

const wrongMessages = [
  '❌ No es esa. Piensa: ¿cuál función encuentra valores extremos?',
  '❌ Casi. ¿Cuál función te da la suma total de un rango?',
  '❌ No. Recuerda: CONTAR solo cuenta números. ¿Cuál cuenta texto?'
];

function answerQ(qNum, result) {
  const fbEl = document.getElementById(`fb${qNum}`);
  const opts = document.querySelectorAll(`#q${qNum} .qbtn`);

  // Disable all buttons for this question
  opts.forEach(btn => {
    btn.disabled = true;
    btn.style.opacity = '0.6';
    btn.style.cursor = 'default';
  });

  // Highlight clicked button
  event.target.classList.add(result === 'correct' ? 'correct-ans' : 'wrong-ans');

  fbEl.textContent = result === 'correct'
    ? correctMessages[qNum - 1]
    : wrongMessages[qNum - 1];

  fbEl.className = `quiz-fb ${result === 'correct' ? 'correct' : 'wrong'}`;
}

// ---- NAV FLOTANTE — ACTIVE STATE ----
const sections = ['seccion1', 'seccion2', 'seccion3', 'tarea'];
const dots     = document.querySelectorAll('.nav-dot');

function updateNav() {
  const scrollY = window.scrollY + window.innerHeight * 0.4;

  sections.forEach((id, i) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top    = el.offsetTop;
    const bottom = top + el.offsetHeight;
    if (scrollY >= top && scrollY < bottom) {
      dots.forEach(d => d.classList.remove('active'));
      if (dots[i]) dots[i].classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

// ---- SCROLL REVEAL ----
function addRevealClasses() {
  const targets = [
    '.compare-card',
    '.syntax-box',
    '.analogy-box',
    '.func-card',
    '.quiz-box',
    '.ref-col',
    '.ref-types',
    '.shortcut-box',
    '.simulator-box',
    '.mision-card',
    '.tarea-setup',
    '.entrega-info'
  ];

  targets.forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${i * 0.08}s`;
    });
  });
}

function checkReveal() {
  document.querySelectorAll('.reveal').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      el.classList.add('visible');
    }
  });
}

addRevealClasses();
window.addEventListener('scroll', checkReveal, { passive: true });
checkReveal();

// ---- TYPING EFFECT EN HERO DECO ----
const decoSpans = document.querySelectorAll('.deco-code span');
decoSpans.forEach((span, i) => {
  span.style.opacity = '0';
  span.style.transition = 'opacity 0.5s ease';
  setTimeout(() => {
    span.style.opacity = '1';
  }, 800 + i * 300);
});

// ---- HIGHLIGHT ACTIVE NAV ON CLICK ----
dots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    dots.forEach(d => d.classList.remove('active'));
    dot.classList.add('active');
  });
});

// ---- TABLA EXCEL — HOVER HIGHLIGHT ----
const excelRows = document.querySelectorAll('.excel-table tbody tr:not(.row-header)');
excelRows.forEach(row => {
  row.style.transition = 'background 0.2s ease';
  row.addEventListener('mouseenter', () => {
    row.style.background = 'rgba(0,255,136,0.05)';
  });
  row.addEventListener('mouseleave', () => {
    row.style.background = '';
  });
});

// ---- F4 KEY EASTER EGG ----
document.addEventListener('keydown', (e) => {
  if (e.key === 'F4') {
    e.preventDefault();
    const key = document.querySelector('.key');
    if (key) {
      key.style.transform = 'translateY(3px)';
      key.style.borderBottomWidth = '1px';
      key.style.boxShadow = '0 0 40px rgba(0,212,255,0.5)';
      setTimeout(() => {
        key.style.transform = '';
        key.style.borderBottomWidth = '';
        key.style.boxShadow = '';
      }, 200);
    }
    // Show brief toast
    showToast('¡F4 presionado! Así fijarías la celda en Excel 😄');
  }
});

function showToast(msg) {
  const existing = document.getElementById('toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id = 'toast';
  toast.textContent = msg;
  Object.assign(toast.style, {
    position: 'fixed',
    bottom: '2rem',
    left: '50%',
    transform: 'translateX(-50%) translateY(20px)',
    background: '#1a2240',
    border: '1px solid var(--cyan, #00d4ff)',
    color: '#e2eaf8',
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: '0.85rem',
    padding: '0.75rem 1.5rem',
    borderRadius: '50px',
    zIndex: '9999',
    opacity: '0',
    transition: 'all 0.4s ease',
    whiteSpace: 'nowrap',
    boxShadow: '0 0 20px rgba(0,212,255,0.2)'
  });

  document.body.appendChild(toast);
  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
  });

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}
