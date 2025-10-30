const btn = document.getElementById('openBtn');
const letter = document.getElementById('letter');
const heartsContainer = document.getElementById('hearts');

btn.addEventListener('click', () => {
  // Mostrar la carta
  letter.classList.add('show');
  btn.style.display = 'none';

  // Generar corazones flotantes
  for (let i = 0; i < 20; i++) {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = 4 + Math.random() * 4 + 's';
    heart.style.fontSize = 15 + Math.random() * 25 + 'px';
    heartsContainer.appendChild(heart);

    // Eliminar corazones después de que terminen
    setTimeout(() => heart.remove(), 7000);
  }
});
