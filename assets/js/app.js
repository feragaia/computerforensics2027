/**
 * Motor Interactivo Seguro - Portal Académico de Informática Forense (E-IFOR-3)
 * Cumple con políticas estrictas de Content Security Policy (sin eval, sin inline handlers)
 * y manipulaciones seguras del DOM mediante textContent.
 */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  initMobileSidebar();
  initSlideDeck();
  initQuizEngine();
});

/**
 * Control de navegación lateral en dispositivos móviles
 */
function initMobileSidebar() {
  const toggleBtn = document.getElementById('menuToggle');
  const sidebar = document.getElementById('sidebar');
  if (!toggleBtn || !sidebar) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = sidebar.classList.toggle('open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
  });

  // Cerrar sidebar al hacer clic fuera en pantallas pequeñas
  document.addEventListener('click', (event) => {
    if (window.innerWidth <= 860 && sidebar.classList.contains('open')) {
      if (!sidebar.contains(event.target) && !toggleBtn.contains(event.target)) {
        sidebar.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
      }
    }
  });
}

/**
 * Visor de Diapositivas por Unidad
 */
function initSlideDeck() {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const prevBtn = document.getElementById('prevSlide');
  const nextBtn = document.getElementById('nextSlide');
  const counterEl = document.getElementById('slideCounter');
  const progressFill = document.getElementById('slideProgress');

  if (!slides.length || !prevBtn || !nextBtn || !counterEl) return;

  let currentIndex = 0;

  function renderSlide(index) {
    if (index < 0 || index >= slides.length) return;
    currentIndex = index;

    slides.forEach((slide, idx) => {
      slide.classList.toggle('active', idx === currentIndex);
      slide.setAttribute('aria-hidden', String(idx !== currentIndex));
    });

    counterEl.textContent = `Diapositiva ${currentIndex + 1} / ${slides.length}`;
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === slides.length - 1;

    if (progressFill) {
      const pct = ((currentIndex + 1) / slides.length) * 100;
      progressFill.style.width = `${pct}%`;
    }
  }

  prevBtn.addEventListener('click', () => renderSlide(currentIndex - 1));
  nextBtn.addEventListener('click', () => renderSlide(currentIndex + 1));

  // Navegación con teclado (Flechas Izquierda/Derecha cuando no se escribe en inputs)
  document.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    if (e.key === 'ArrowRight') renderSlide(currentIndex + 1);
    if (e.key === 'ArrowLeft') renderSlide(currentIndex - 1);
  });

  renderSlide(0);
}

/**
 * Motor de Autoevaluación / Examen Diagnóstico (DOM seguro sin innerHTML)
 */
function initQuizEngine() {
  const quizForm = document.getElementById('unitQuizForm');
  const resultBox = document.getElementById('quizResult');
  if (!quizForm || !resultBox) return;

  quizForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const questions = Array.from(quizForm.querySelectorAll('.quiz-item'));
    let score = 0;

    questions.forEach((qEl, idx) => {
      const expected = qEl.dataset.answer;
      const selected = quizForm.querySelector(`input[name="q${idx + 1}"]:checked`);
      qEl.style.borderColor = 'var(--border-color)';

      if (selected && selected.value === expected) {
        score++;
        qEl.style.borderColor = 'var(--accent-emerald)';
      } else {
        qEl.style.borderColor = 'var(--accent-rose)';
      }
    });

    const total = questions.length;
    const percentage = Math.round((score / total) * 100);
    resultBox.className = 'quiz-result ' + (percentage >= 70 ? 'pass' : 'fail');
    resultBox.textContent = `Resultado: ${score}/${total} aciertos (${percentage}%). ` +
      (percentage >= 70
        ? 'Competencia aprobada conforme a criterios de evaluación DGUTyP.'
        : 'Revisa las diapositivas de la unidad y vuelve a intentarlo.');
  });
}
