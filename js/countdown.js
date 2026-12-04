(function () {
  const date = new Date(window.WEDDING?.date?.iso || Number.NaN).getTime();
  const section = document.querySelector('.countdown-section');
  const heading = section?.querySelector('h2');
  const message = section?.querySelector('p');
  const countdown = document.getElementById('countdown');
  if (!countdown || section?.hidden) return;
  if (!Number.isFinite(date)) {
    if (message && window.WEDDING) message.textContent = 'La fecha del evento aún no está configurada.';
    return;
  }

  const units = [86400, 3600, 60, 1];
  const fields = ['days', 'hours', 'minutes', 'seconds'].map((id) => {
    const field = document.getElementById(id);
    if (!field) return null;
    const digit = document.createElement('span');
    digit.className = 'countdown-digit';
    field.replaceChildren(digit);
    return digit;
  });
  if (fields.some((field) => !field)) return;
  let interval;

  function update() {
    const remaining = date - Date.now();
    if (remaining <= 0) {
      countdown.hidden = true;
      if (heading) heading.textContent = 'El evento ya se celebró';
      if (message) message.textContent = 'Gracias por formar parte de este recuerdo.';
      window.clearInterval(interval);
      return;
    }

    let seconds = Math.floor(remaining / 1000);
    fields.forEach((digit, index) => {
      const value = String(Math.floor(seconds / units[index])).padStart(2, '0');
      seconds %= units[index];
      if (digit.textContent === value) return;
      digit.textContent = value;
      if (section.classList.contains('is-on-screen') && !document.hidden) {
        digit.dataset.tick = digit.dataset.tick === 'a' ? 'b' : 'a';
      } else {
        delete digit.dataset.tick;
      }
    });
    countdown.hidden = false;
  }

  interval = window.setInterval(update, 1000);
  update();
})();
