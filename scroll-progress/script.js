const progressBar = document.getElementById('progressBar');
const backToTop = document.getElementById('backToTop');

// Scroll listener (throttled con requestAnimationFrame)
let ticking = false;

window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      updateProgress();
      ticking = false;
    });
    ticking = true;
  }
});

function updateProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = (scrollTop / docHeight) * 100;

  // Barra de progreso
  progressBar.style.width = `${scrollPercent}%`;

  // Botón "volver arriba" (aparece después de 300px)
  if (scrollTop > 300) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
}

// Click → scroll suave al top
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});   
