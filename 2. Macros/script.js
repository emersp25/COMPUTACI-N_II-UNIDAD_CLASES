// =============================================
// STATE
// =============================================
const sections = document.querySelectorAll('.content-section');
const total = sections.length;
let current = 0;

// =============================================
// DOT NAV BUILD
// =============================================
const dotNav = document.getElementById('dotNav');
sections.forEach((_, i) => {
  const btn = document.createElement('button');
  btn.className = 'dot' + (i === 0 ? ' active' : '');
  btn.title = `Sección ${i + 1}`;
  btn.addEventListener('click', () => goTo(i));
  dotNav.appendChild(btn);
});

// =============================================
// NAVIGATION
// =============================================
function navigate(dir) {
  const next = current + dir;
  if (next < 0 || next >= total) return;
  goTo(next);
}

function goTo(index) {
  current = index;

  // Scroll section into view
  sections[index].scrollIntoView({ behavior: 'smooth', block: 'start' });

  updateUI();
}

function updateUI() {
  // Dots
  document.querySelectorAll('.dot-nav .dot').forEach((d, i) => {
    d.classList.toggle('active', i === current);
  });

  // Buttons
  document.getElementById('prevBtn').disabled = current === 0;
  document.getElementById('nextBtn').disabled = current === total - 1;

  // Counter
  document.getElementById('navCounter').textContent = `${current + 1} / ${total}`;

  // Progress bar
  const pct = ((current) / (total - 1)) * 100;
  document.getElementById('progressFill').style.width = pct + '%';
}

// =============================================
// SCROLL OBSERVER — sections
// =============================================
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');

      // Update current index from scroll
      const idx = Array.from(sections).indexOf(entry.target);
      if (idx !== -1 && idx !== current) {
        current = idx;
        updateUI();
      }
    }
  });
}, { threshold: 0.25 });

sections.forEach(s => sectionObserver.observe(s));

// =============================================
// SCROLL OBSERVER — reveal elements
// =============================================
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// =============================================
// INTERACTIVE: REFERENCIAS QUESTION
// =============================================
function answerRef(btn, isCorrect) {
  const allBtns = document.querySelectorAll('#refQuestion .q-btn');
  const feedback = document.getElementById('refFeedback');

  allBtns.forEach(b => {
    b.disabled = true;
    if (b.dataset.correct === 'true') {
      b.classList.add('correct');
    } else {
      b.classList.add('wrong');
    }
  });

  if (isCorrect) {
    feedback.style.color = 'var(--green)';
    feedback.textContent = '✅ ¡Correcto! Las referencias absolutas siempre vuelven a la misma celda, sin importar el contexto.';
  } else {
    feedback.style.color = 'var(--red)';
    feedback.textContent = '❌ No exactamente. Recuerda: la macro grabada con referencia absoluta siempre apunta a la misma celda.';
  }
}

// =============================================
// INTERACTIVE: TOGGLE ANSWERS (Reflexión)
// =============================================
function toggleAnswer(btn) {
  const card = btn.closest('.reflection-card');
  const answer = card.querySelector('.r-answer');
  const isOpen = answer.classList.contains('open');

  answer.classList.toggle('open', !isOpen);
  btn.classList.toggle('open', !isOpen);
  btn.textContent = isOpen ? 'Ver respuesta ▾' : 'Ocultar ▴';
}

// =============================================
// KEYBOARD NAVIGATION
// =============================================
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') navigate(1);
  if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   navigate(-1);
});

// =============================================
// INIT
// =============================================
updateUI();
