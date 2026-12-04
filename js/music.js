(function () {
  const config = window.WEDDING?.music || {};
  const labels = window.WEDDING?.labels || {};
  const audio = document.getElementById('weddingAudio');
  const button = document.getElementById('musicButton');
  if (!audio || !config.source) return;
  const volume = Number(config.volume);
  audio.volume = Number.isFinite(volume) ? Math.min(1, Math.max(0, volume)) : 0.4;
  audio.loop = config.loop !== false;
  if (button) button.hidden = false;

  function updateButton() {
    if (!button || button.disabled) return;
    const playing = !audio.paused && !audio.ended && !audio.error;
    button.classList.toggle('is-paused', !playing);
    button.setAttribute('aria-label', playing
      ? labels.musicPause || 'Pausar música'
      : labels.musicPlay || 'Reproducir música');
  }

  function play() {
    if (!audio.paused || button?.disabled) return;
    audio.play()?.catch(updateButton);
  }

  function toggle() {
    if (audio.paused) play();
    else audio.pause();
  }

  ['play', 'pause', 'ended'].forEach((event) => audio.addEventListener(event, updateButton));
  audio.addEventListener('error', () => {
    if (!button) return;
    button.disabled = true;
    button.classList.add('is-paused');
    button.setAttribute('aria-label', 'Música no disponible');
    button.title = 'No se pudo cargar el archivo de música.';
  }, true);
  button?.addEventListener('click', toggle);
  updateButton();
  window.WeddingMusic = { play, toggle };
})();
