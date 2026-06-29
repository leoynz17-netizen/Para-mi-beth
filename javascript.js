function updateProgressBar(progressValue) {
  const progressFill = document.getElementById('progressFill');
  progressFill.style.height = progressValue + '%';
}

function simulateProgress() {
  let progress = 0;
  const interval = setInterval(() => {
    if (progress >= 100) {
      clearInterval(interval);
      window.location.href = "./pagina1.html";
    } else {
      progress++;
      updateProgressBar(progress);
    }
  }, 75);
}

simulateProgress();
